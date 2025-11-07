import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useRef,
} from "react";
import { addToCartAPI, getCartItems, deleteCart } from "../api/cartAPI";
import { toast } from "react-toastify";
import { updateCartQuantityAPI } from "../api/cartAPI";

const CartContext = createContext();
export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const deleteToastShown = useRef(false);
  const addToastShown = useRef(false);

  const fetchCart = useCallback(async () => {
    const token = localStorage.getItem("token");

    if (token) {
      try {
        const data = await getCartItems();
        if (Array.isArray(data?.cartDetails)) {
          const updatedData = data.cartDetails.map((item) => {
            let parsedPrice = 0;
            try {
              let priceArray = [];

              // Parse price if it's a string
              if (typeof item.price === "string") {
                priceArray = JSON.parse(item.price);
              } else if (Array.isArray(item.price)) {
                priceArray = item.price;
              }

              let matched;

              // Match size if available
              if (item.size) {
                matched = priceArray.find((p) => p.attribute === item.size);
              } else {
                matched =
                  priceArray.find(
                    (p) =>
                      !p.attribute || p.attribute.toLowerCase() === "default"
                  ) || priceArray[0];
              }

              if (matched?.finalAmount) {
                parsedPrice = Number(matched.finalAmount);
              }
            } catch (error) {
              console.error("Error parsing price:", error, item);
              parsedPrice = 0;
            }

            return {
              ...item,
              final_rate: parsedPrice,
            };
          });
          // console.log(updatedData, "updatedData");

          setCartItems(updatedData);
        } else {
          setCartItems([]);
        }
      } catch (error) {
        console.error("Failed to fetch cart:", error);
        setCartItems([]);
      }
    } else {
      const guestCart = JSON.parse(localStorage.getItem("guestCart")) || [];
      const updatedGuestCart = guestCart.map((item) => {
        let parsedPrice = 0;
        try {
          parsedPrice = Number(item.final_rate || 0);

          if (!parsedPrice) {
            const priceArray = JSON.parse(item.price || "[]");

            const match = item.size
              ? priceArray.find((p) => p.attribute === item.size)
              : priceArray.find(
                  (p) => !p.attribute || p.attribute.toLowerCase() === "default"
                ) || priceArray[0];

            parsedPrice =
              match?.finalAmount || match?.finalRate || match?.price || 0;
          }
        } catch (err) {
          console.error("Guest price parsing failed:", err);
        }

        return {
          ...item,
          final_rate: parsedPrice,
          quantity: Number(item.quantity || 1),
        };
      });

      setCartItems([...updatedGuestCart]);
    }
  }, []);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const addToCart = async (product, quantity = 1, size = "") => {
    const token = localStorage.getItem("token");

    if (token) {
      const matchedItem = cartItems.find(
        (item) => item.product_id === product.product_id && item.size === size
      );
      const existingQty = matchedItem?.quantity || 0;

      if (existingQty >= 5) {
        toast.warn(
          `You can only order up to 5 units of "${product.product_name}".`,
          {
            position: "bottom-right",
            autoClose: 2000,
          }
        );
        return { status: "limit_reached" };
      }

      try {
        const cartData = [
          {
            product_id: product.product_id,
            quantity,
            size,
            image: product.image,
            product_name: product.product_name,
            price: product.price,
            final_rate: product.final_rate || product.price,
          },
        ];

        const result = await addToCartAPI(cartData);
        if (result?.status) {
          await fetchCart();

          if (!addToastShown.current) {
            addToastShown.current = true;
            toast.success("Product added to cart!", {
              position: "bottom-right",
              autoClose: 3000,
            });
            setTimeout(() => (addToastShown.current = false), 1000);
          }

          return { status: "added", type: "user" };
        }
      } catch (err) {
        console.error("Add to cart failed (user):", err);
      }
      return { status: "error" };
    }

    // GUEST
    const guestCart = JSON.parse(localStorage.getItem("guestCart")) || [];
    const existing = guestCart.find(
      (item) => item.product_id === product.product_id && item.size === size
    );
    const existingQty = existing?.quantity || 0;

    if (existingQty >= 5) {
      toast.warn(
        `You can only order up to 5 units of "${product.product_name}".`,
        {
          position: "bottom-right",
          autoClose: 2000,
        }
      );
      return { status: "limit_reached" };
    }

    if (existing) {
      existing.quantity = Number(existing.quantity) + Number(quantity);
    } else {
      let finalRate = 0;
      try {
        const rateArray =
          typeof product.final_rate === "string"
            ? JSON.parse(product.final_rate)
            : Array.isArray(product.final_rate)
            ? product.final_rate
            : [];

        const matched = size
          ? rateArray.find((p) => p.attribute === size)
          : rateArray.find(
              (p) => !p.attribute || p.attribute.toLowerCase() === "default"
            ) || rateArray[0];

        finalRate = Number(
          matched?.finalAmount || matched?.finalRate || matched?.price || 0
        );
      } catch (e) {
        console.error("Failed to parse guest final_rate:", e);
      }

      guestCart.push({
        ...product,
        quantity: Number(quantity),
        size,
        price: product.price,
        final_rate: finalRate, // ✅ correct usable number
      });
    }

    localStorage.setItem("guestCart", JSON.stringify(guestCart));
    fetchCart();

    if (!addToastShown.current) {
      addToastShown.current = true;
      toast.success("Product added to cart!", {
        position: "bottom-right",
        autoClose: 3000,
      });
      setTimeout(() => (addToastShown.current = false), 1000);
    }

    return { status: "added", type: "guest" };
  };

  const syncGuestCart = async () => {
    const token = localStorage.getItem("token");
    const guestCart = JSON.parse(localStorage.getItem("guestCart")) || [];

    if (!token || guestCart.length === 0) return;

    try {
      const response = await addToCartAPI(guestCart);
      if (response?.status) {
        localStorage.removeItem("guestCart");
        await fetchCart();
      }
    } catch (err) {
      console.error("Sync guest cart failed:", err);
    }
  };

  const handleDelete = async (product_id, cart_id, size) => {
    const token = localStorage.getItem("token");

    if (token) {
      try {
        const res = await deleteCart(product_id, cart_id);
        if (res) {
          await fetchCart();

          if (!deleteToastShown.current) {
            deleteToastShown.current = true;
            toast.success("Item removed from cart", {
              position: "bottom-right",
              autoClose: 3000,
            });
            setTimeout(() => (deleteToastShown.current = false), 1000);
          }
        } else {
          toast.error("Failed to delete item", {
            position: "bottom-right",
          });
        }
      } catch (err) {
        console.error("❌ Delete failed:", err);
      }
    } else {
      try {
        const guestCart = JSON.parse(localStorage.getItem("guestCart") || "[]");

        const updatedCart = guestCart.filter(
          (item) => !(item.product_id === product_id && item.size === size)
        );

        const updatedWithParsedPrices = updatedCart.map((item) => {
          let parsedPrice = 0;
          try {
            const finalArray = JSON.parse(item.final_rate || "[]");
            const finalMatch = finalArray.find(
              (p) => p.attribute === item.size
            );
            const finalPrice = finalMatch ? Number(finalMatch.finalRate) : null;

            if (finalPrice) {
              parsedPrice = finalPrice;
            } else {
              const priceArray = JSON.parse(item.price || "[]");
              const match = priceArray.find((p) => p.attribute === item.size);
              parsedPrice = match ? Number(match.price) : 0;
            }
          } catch (err) {
            console.error("❌ Guest price parsing failed (delete):", err);
          }

          return {
            ...item,
            price: parsedPrice,
            quantity: Number(item.quantity || 1),
          };
        });

        localStorage.setItem("guestCart", JSON.stringify(updatedCart));
        setCartItems([...updatedWithParsedPrices]);

        if (!deleteToastShown.current) {
          deleteToastShown.current = true;
          toast.success("Item removed from cart", {
            position: "bottom-right",
            autoClose: 3000,
          });
          setTimeout(() => (deleteToastShown.current = false), 1000);
        }
      } catch (err) {
        console.error("❌ Guest cart delete error:", err);
        toast.error("Error while removing item");
      }
    }
  };

  const increaseQuantity = async (item) => {
    const normalizedSize =
      item.size && item.size.trim() !== "" ? item.size : "";
    const token = localStorage.getItem("token");

    if (!item.product_id || typeof item.quantity !== "number") {
      toast.error("Invalid cart item.");
      return;
    }

    if (item.quantity >= 5) {
      toast.warning("Maximum 5 items allowed.");
      return;
    }

    if (!token) {
      // Guest user - update localStorage
      const guestCart = JSON.parse(localStorage.getItem("guestCart") || "[]");
      const updatedCart = guestCart.map((cartItem) => {
        if (
          cartItem.product_id === item.product_id &&
          (cartItem.size || "") === normalizedSize
        ) {
          return {
            ...cartItem,
            quantity: Math.min(cartItem.quantity + 1, 5),
          };
        }
        return cartItem;
      });
      localStorage.setItem("guestCart", JSON.stringify(updatedCart));
      fetchCart();
      return;
    }

    // Logged-in user
    const res = await updateCartQuantityAPI({
      product_id: item.product_id,
      size: normalizedSize,
      change: 1,
    });

    if (res.status) {
      fetchCart();
    } else {
      toast.error(res.message || "Failed to increase quantity");
    }
  };

  const decreaseQuantity = async (item) => {
    const normalizedSize =
      item.size && item.size.trim() !== "" ? item.size : "";
    const token = localStorage.getItem("token");

    if (!item.product_id || typeof item.quantity !== "number") {
      toast.error("Invalid cart item.");
      return;
    }

    if (item.quantity <= 1) return;

    if (!token) {
      // Guest user - update localStorage
      const guestCart = JSON.parse(localStorage.getItem("guestCart") || "[]");
      const updatedCart = guestCart.map((cartItem) => {
        if (
          cartItem.product_id === item.product_id &&
          (cartItem.size || "") === normalizedSize
        ) {
          return {
            ...cartItem,
            quantity: Math.max(cartItem.quantity - 1, 1),
          };
        }
        return cartItem;
      });
      localStorage.setItem("guestCart", JSON.stringify(updatedCart));
      fetchCart();
      return;
    }

    // Logged-in user
    const res = await updateCartQuantityAPI({
      product_id: item.product_id,
      size: normalizedSize,
      change: -1,
    });

    if (res.status) {
      fetchCart();
    } else {
      toast.error(res.message || "Failed to decrease quantity");
    }
  };

  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem("guestCart");
  };

  const subtotal = cartItems.reduce(
    (sum, item) =>
      sum + Number(item.final_rate || 0) * Number(item.quantity || 1),
    0
  );

  const shipping = cartItems.length > 0 ? 10 : 0;
  const total = subtotal + shipping;

  return (
    <CartContext.Provider
      value={{
        cartItems,
        setCartItems,
        addToCart,
        fetchCart,
        syncGuestCart,
        handleDelete,
        increaseQuantity,
        decreaseQuantity,
        subtotal,
        shipping,
        total,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
