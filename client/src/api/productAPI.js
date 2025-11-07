// import axios from "../utils/axios";
// import { BASE_URL } from "../config";

// // ✅ Fetch all products
// export const fetchAllProducts = async () => {
//   try {
//     const response = await axios.get(`${BASE_URL}/getallproducts`);
//     return response.data?.data || [];
//   } catch (error) {
//     console.error("Product fetch error:", error);
//     return [];
//   }
// };

// // ✅ Fetch product by ID
// export const fetchProductById = async (id) => {
//   try {
//     const response = await axios.get(`${BASE_URL}/products/${id}`);
//     return response.data;
//   } catch (error) {
//     console.error("Product fetch by ID failed:", error);
//     throw error;
//   }
// };

// // ✅ Fetch products by category + subcategory (returns only array)
// export const fetchProductsByCategoryAndSubcategory = async (category_name, subcategory_name ) => {
//   try {
//     const response = await axios.post(`${BASE_URL}/getallproductsBYCategories`, {
//       category_name,
//       subcategory_name,
//     });

//     // ✅ Return only the array of products
//     return response.data?.data || [];
//   } catch (error) {
//     console.error("Error fetching filtered products:", error);
//     return [];
//   }
// };


import axios from "../utils/axios";
import { BASE_URL } from "../config";

// ✅ Fetch all products
export const fetchAllProducts = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/getallproducts`);
    return response.data?.data || [];
  } catch (error) {
    console.error("Product fetch error:", error);
    return [];
  }
};

// ✅ Fetch product by ID
export const fetchProductById = async (id) => {
  try {
    const response = await axios.get(`${BASE_URL}/products/${id}`);
    return response.data;
  } catch (error) {
    console.error("Product fetch by ID failed:", error);
    throw error;
  }
};

// ✅ Fetch products by category + subcategory (returns only array)
export const fetchProductsByCategoryAndSubcategory = async (
  category_name,
  subcategory_name
) => {
  try {
    const response = await axios.post(
      `${BASE_URL}/getallproductsBYCategories`,
      {
        category_name,
        subcategory_name,
      }
    );

    return response.data?.data || [];
  } catch (error) {
    console.error("Error fetching filtered products:", error);
    return [];
  }
};

// ✅ Fetch all categories with subcategories (NEW)
export const getCategories = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/getCategories`);
    return response.data?.data || [];
  } catch (error) {
    console.error("Category fetch error:", error);
    return [];
  }
};


export const fetchSubcategoriesByCategoryId = async (category_id) => {
  try {
    const res = await axios.post(`${BASE_URL}/fetch_subcategories_by_category_id`, {
      category_id,
    });
    return res.data?.data || [];
  } catch (err) {
    console.error("Failed to fetch subcategories", err);
    return [];
  }
};