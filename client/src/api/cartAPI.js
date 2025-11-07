import axios from "../utils/axios";
import { BASE_URL } from "../config";

export const getCartItems = async () => {
  const token = localStorage.getItem("token");
  if (!token) return [];
  try {
    const response = await axios.post(
      `${BASE_URL}/getCartDetails`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    console.log(response, "response;;");

    return response.data;
  } catch (error) {
    console.error("Get cart failed:", error);
    return [];
  }
};

export const addToCartAPI = async (cartData) => {
  const token = localStorage.getItem("token");
  if (!token) return;

  try {
    const response = await axios.post(
      `${BASE_URL}/addToCart`,
      { cartData },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error("Add to cart failed:", error);
    return false;
  }
};

export const deleteCart = async (product_id, cart_id) => {
  const token = localStorage.getItem("token");
  if (!token) return false;

  try {
    const response = await axios.post(
      `${BASE_URL}/delete_product_from_cart`,
      { product_id, cart_id },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (response.data?.status === "success") {
      return { status: true };
    } else {
      return { status: false };
    }
  } catch (error) {
    console.error("Delete cart failed:", error.response?.data || error.message);
    return { status: false };
  }
};

export const updateCartQuantityAPI = async ({ product_id, size, change }) => {
  const token = localStorage.getItem("token");
  if (!token) return { status: false, message: "No auth token" };

  try {
    const response = await axios.post(
      `${BASE_URL}/updateCartDetails`,
      {
        product_id,
        size: size || "",           // ✅ ensure size is never undefined
        change: Number(change),     // ✅ convert change to number (not string)
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error("Update cart quantity failed:", error.response?.data || error.message);
    return {
      status: false,
      message: "Failed to update cart quantity",
    };
  }
};
