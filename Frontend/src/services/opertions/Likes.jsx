

import { setLoading } from "../../Slices/slice/Auth";
import { apiConnector } from "../apiconnector";
import { LikeEndPoints } from "../apis";
import toast from "react-hot-toast";
const  {TOOGLE_API,LIKECOUNT_API} =LikeEndPoints

export function setLike({ id,token }) {
  return async () => {
    try {

        console.log("IDD", id)
      const response = await apiConnector(
        "POST",
        `${LikeEndPoints.TOOGLE_API}/${id}`,null,
        {
          Authorization: `Bearer ${token}`,
        }
      );

    //  console.log("SET LIKE API RESPONSE:", response);

      if (!response.data.success) {
        throw new Error(response.data.message || "Unable to like artwork");
      }

      toast.success(response.data.message || "Like updated successfully");

      return response.data;
    } catch (error) {
      console.error(
        "SET LIKE ERROR:",
        error.response?.data || error
      );

      // toast.error(
      //   error.response?.data?.message ||
      //   error.message ||
      //   "Something went wrong"
      // );

      return null;
    }
  };
}


// export function likeCount({ id, token }) {
//   return async (dispatch) => {
//     try {
//       const response = await apiConnector(
//         "GET",
//         `${LikeEndPoints.LIKECOUNT_API}/${id}`,
//         null,
//         {
//           Authorization: `Bearer ${token}`,
//         }
//       );

//       if (!response.data.success) {
//         throw new Error(response.data.message);
//       }

//       return response.data;

//     } catch (error) {
//       console.error("Like count Error", error);

//       // toast.error(
//       //   error.response?.data?.message ||
//       //   error.message ||
//       //   "Something went wrong"
//       // );

//       return null;
//     }
//   };
// }




export function likeCount({ id, token }) {
  return async () => {
    try {
      const response = await apiConnector(
        "GET",
        `${LikeEndPoints.LIKECOUNT_API}/${id}`,
        null,
        token
          ? { Authorization: `Bearer ${token}` }
          : {}
      );

      if (!response.data.success) {
        throw new Error(response.data.message);
      }

      return response.data;

    } catch (error) {
      console.error(
        "LIKE COUNT ERROR:",
        error.response?.data || error
      );

      return null;
    }
  };
}