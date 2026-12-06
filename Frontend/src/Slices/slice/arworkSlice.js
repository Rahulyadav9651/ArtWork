import { createSlice } from "@reduxjs/toolkit"


const inititalState={
artwork:[],
selectedArtwork:null,
loading:false,
countLike:null,
data:[],
commentCount:[],
}

const artSlice= createSlice({
name:"art",
initialState:inititalState,
reducers:{
    setArtwork(state, action){
        state.artwork= action.payload
    },
    setSelectedArtwork(state, action){
        state.selectedArtwork= action.payload
    },
    setLikeCount(state,action){
       state.countLike= action.payload
    },
    setData(state, action){
        state.data= action.payload
    },
    setCommentCount(state, action){
        state.commentCount=action.payload
    },

}

})

export const {setArtwork, setSelectedArtwork, setLikeCount, setData,setCommentCount} = artSlice.actions

export default artSlice.reducer