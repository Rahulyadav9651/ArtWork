import express from "express";

const routerArt= express.Router();


import { createArtWork,getLatestArt, getArtworksByCategory, editArtWork, getMyArtworks,deleteArtwork, getArtId ,getArybyArtist, fetchAllCategory, getMostLikedArtworks, getOldArt} from "../controllers/artWork.js";
import { auth } from "../middlewere.js/auth.js";


routerArt.post('/create',auth,createArtWork)

// routerArt.post(
//   "/create",

//   upload.single("image"),
//   createArtWork
// );

routerArt.get('/latest',getLatestArt);
routerArt.get('/category',getArtworksByCategory);
routerArt.patch('/artwork/:artworkId',auth,editArtWork);
routerArt.get('/my-artworks',auth,getMyArtworks);
routerArt.delete('/delete-art',auth,deleteArtwork);
routerArt.get('/get-art/:id', getArtId);
routerArt.get('/get-artist/:id', getArybyArtist)
routerArt.get("/fetchAllCategory", fetchAllCategory);
routerArt.get('/artwork/most-liked', getMostLikedArtworks);
routerArt.get('/artwork/oldest', getOldArt);

export default routerArt;