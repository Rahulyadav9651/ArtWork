import toast from "react-hot-toast";
import { apiConnector } from "../apiconnector";
import { commentEndPoints } from "../apis"
//import {toast} from "react-hot-toast"
const  {DELETECOMMENT_API, UPDATECOMMENT_API,GETCOMMENT_API, ADDCOMMENT_API} =commentEndPoints;




// export function addComment(id, text, token) {


//   return async () => {
//     try {

//       //console.log("trfwdes", comment)
//       const response = await apiConnector(
//         "POST",
//         `${ADDCOMMENT_API}/${id}`,
//         { text },
//         {
//           Authorization: `Bearer ${token}`,
//         }
//       );

//       if (!response.data.success) {
//         throw new Error(response.data.message);
//       }

//       toast.success("Comment added successfully");

//       return response.data;

//     } catch (error) {
//       console.error(
//         "ADD COMMENT ERROR:",
//         error.response?.data || error
//       );

//       toast.error(
//         error.response?.data?.message ||
//         error.message ||
//         "Unable to add comment"
//       );

//       return null;
//     }
//   };
// }
export function addComment(id, text, token) {
  

  return async () => {
    try {
      

      const response = await apiConnector(
        "POST",
        `${ADDCOMMENT_API}/${id}`,
        { text },
        {
          Authorization: `Bearer ${token}`,
        }
      );

      

      if (!response.data.success) {
        console.error("DEBUG: API returned success = false");
        throw new Error(response.data.message);
      }

      

      toast.success("Comment added successfully");

      return response.data;

    } catch (error) {
      console.error("DEBUG: ADD COMMENT ERROR:", error);
      console.error("DEBUG: Error Response:", error.response);
      

      toast.error(
        error.response?.data?.message ||
        error.message ||
        "Unable to add comment"
      );

      return null;
    }
  };
}




export function fetchComment(id) {
  console.log("DEBUG: fetchComment function called");
  console.log("DEBUG: Artwork ID:", id);

  return async (dispatch) => {
    try {
     // console.log("DEBUG: Sending FETCH COMMENT API request...");
      console.log("DEBUG: API URL:", `${GETCOMMENT_API}/${id}`);

      const response = await apiConnector(
        "GET",
        `${GETCOMMENT_API}/${id}`
      );

      console.log("DEBUG: FETCH COMMENT API RESPONSE:", response);
      //console.log("DEBUG: Response Data:", response.data);
     // console.log("DEBUG: Response Status:", response.status);

      if (!response.data.success) {
        //console.error("DEBUG: API returned success = false");
        throw new Error(
          response.data.message || "Failed to fetch comments"
        );
      }

      //console.log("DEBUG: Comments fetched successfully");
     // console.log("DEBUG: Comments Data:", response.data.data);

      return response.data.data;

    } catch (error) {
      console.error("========== FETCH COMMENT ERROR ==========");
      console.error("Error:", error);
      // console.error("Error Message:", error.message);
      // console.error("Error Response:", error.response);
      // console.error("Error Data:", error.response?.data);
      // console.error("HTTP Status:", error.response?.status);
      // console.error("==========================================");

      toast.error(
        error.response?.data?.message ||
        error.message ||
        "Unable to fetch comments"
      );

      return null;
    }
  };
}


export function editComment(commentId, text, token) {

  return async (dispatch) => {
    try {
      const response = await apiConnector(
        "PATCH",
        `${UPDATECOMMENT_API}/${commentId}`,
        { text },
        {
          Authorization: `Bearer ${token}`,
        }
      );

      console.log("COMMENT UPDATE RESPONSE:", response.data);
toast.success("updated successfully")
      if (!response.data.success) {
        throw new Error(
          response.data.message || "Failed to update comment"
        );
      }

      return response.data.comment;
    } catch (error) {
      console.error("EDIT COMMENT ERROR:", error.response?.data || error);

      toast.error(
        error.response?.data?.message ||
          error.message ||
          "Unable to update comment"
      );

      return null;
    }
  };
}


// export function deleteComment(commentId, token) {


//   return async (dispatch) => {
//     try {

//       // console.log("id", id);
//       // console.log("token", token)
//       const response = await apiConnector(
//         "DELETE",
//         `${DELETECOMMENT_API}/${commentId}`,
//         null,
//         {
//           Authorization: `Bearer ${token}`,
//         }
//       );

//       if (!response.data.success) {
//         throw new Error(
//           response.data.message || "Failed to delete comment"
//         );
//       }

//       toast.success("Comment deleted successfully");

//       return response.data;
//     } catch (error) {
//       console.error(
//         "DELETE COMMENT ERROR:",
//         error.response?.data || error
//       );

//       toast.error(
//         error.response?.data?.message ||
//           error.message ||
//           "Unable to delete comment"
//       );

//       return null;
//     }
//   };
// }



export function deleteComment(commentId, token) {
  return async (dispatch) => {
    try {
      
      

      const response = await apiConnector(
        "DELETE",
        `${DELETECOMMENT_API}/${commentId}`,
        null,
        {
          Authorization: `Bearer ${token}`,
        }
      );

     

      console.log("DELETE COMMENT RESPONSE:", response.data);

      if (!response.data.success) {
        throw new Error(
          response.data.message || "Failed to delete comment"
        );
      }

      toast.success("Comment deleted successfully");
      return response.data;
    } catch (error) {
  
  

  toast.error(
    error.response?.data?.message || error.message || "Delete failed"
  );

  return null;
}
  };
}