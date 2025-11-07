// import axios from "../utils/axios";
// import { BASE_URL } from "../config";

// export const user = async () => {
//   const token = localStorage.getItem("token");
//   console.log(token, "token");

//   try {
//     const response = await axios.post(
//       `${BASE_URL}/user`,
//       {},
//       {
//         headers: {
//           authorization: `Bearer ${token}`,
//         },
//       }
//     );

//     console.log(response);
//     return response.data.data;
//   } catch (error) {
//     console.error("Product fetch error:", error);
//     throw error;
//   }
// };


// export const userUpdate = async () => {
//   try {
//     const response = await axios.post(`${BASE_URL}/userUpdate`);
//     console.log(response);
//     return response.data.data;
//   } catch (error) {
//     console.error("Product fetch error:", error);
//     throw error;
//   }
// };



// import axios from "../utils/axios";
// import { BASE_URL } from "../config";

// export const user = async () => {
//   const token = localStorage.getItem("token");
//   try {
//     const response = await axios.post(
//       `${BASE_URL}/user`,
//       {},
//       {
//         headers: {
//           authorization: `Bearer ${token}`,
//         },
//       }
//     );
//     return response.data.data;
//   } catch (error) {
//     throw error;
//   }
// };

// export const userUpdate = async (body) => {
//   const token = localStorage.getItem("token");
//   try {
//     const response = await axios.post(
//       `${BASE_URL}/updateUser`,
//       body,
//       {
//         headers: {
//           authorization: `Bearer ${token}`,
//         },
//       }
//     );
//     return response.data;
//   } catch (error) {
//     throw error;
//   }
// };


import axios from "../utils/axios";
import { BASE_URL } from "../config";

// ✅ Get Logged-in User Info
export const user = async () => {
  const token = localStorage.getItem("token");
  try {
    const response = await axios.post(
      `${BASE_URL}/user`,
      {}, // ✅ Always pass empty object if backend expects POST with body
      {
        headers: {
          authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data.data;
  } catch (error) {
    throw error;
  }
};

// ✅ Update Password API (oldPassword, newPassword, email, phone passed from frontend)
export const userUpdate = async (body) => {
  const token = localStorage.getItem("token");
  try {
    const response = await axios.post(
      `${BASE_URL}/updateUser`,
      body,
      {
        headers: {
          authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};
