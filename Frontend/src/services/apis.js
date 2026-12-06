const BASE_URL= import.meta.env.VITE_BASE_URL


export const endPoints={
    SEND_OTP_API:BASE_URL+"/sendotp",
    SIGNUP_API:BASE_URL+"/signup",
    LOGIN_API:BASE_URL+"/login",
    CHANGE_PASSWORD:BASE_URL+"/changepassword",
    RESET_TOKEN_API:BASE_URL+"/reset-password-token",
    RESETPASSWORD_API:BASE_URL+"/reset-password",
    EDITP_PROFILE:BASE_URL+"/edit-profile",
    DELETE_USER:BASE_URL+"/delete-account"

}


export const artWorkendPoints={
CREATE_ART:BASE_URL+"/create",
LATEST_ART:BASE_URL+"/latest",
CATEGORY_ART:BASE_URL+"/category",
EDIT_ART:BASE_URL+"/artwork",
GETMY_ART:BASE_URL+"/my-artworks",
DELETE_ART:BASE_URL+"/delete-art",
GETARTBYID:BASE_URL+"/get-art",
GETARTBYARTIST:BASE_URL+"/get-artist",

}

export const commentEndPoints={
    ADDCOMMENT_API:BASE_URL+"/add",
    GETCOMMENT_API:BASE_URL+"/comments",
    UPDATECOMMENT_API:BASE_URL+"/update",
    DELETECOMMENT_API:BASE_URL+"/delete"
}

// export const LikeEndPoints={
// TOOGLE_API:BASE_URL+"/like",
// LIKECOUNT_API:BASE_URL+"/likes"

// }

export const LikeEndPoints = {
  TOOGLE_API: `${BASE_URL}/like`,
  LIKECOUNT_API: `${BASE_URL}/likes`,
}