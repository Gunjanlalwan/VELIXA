import { createContext, useContext, useEffect, useState } from "react";
import { fetchAllProducts } from "../api/productAPI";

const ProductContext = createContext();
export const useProducts = () => useContext(ProductContext);

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);

  const getProducts = async () => {
    try {
      const data = await fetchAllProducts();
      console.log("All Products:", data);
      setProducts(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Failed to fetch all products");
    }
  };

  useEffect(() => {
    getProducts();
  }, []);



  return (
    <ProductContext.Provider value={{ products }}>
      {children}
    </ProductContext.Provider>
  );
};
