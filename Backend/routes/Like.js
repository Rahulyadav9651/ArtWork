import express from "express";

const likeRouter= express();

import { toggleLike,getLikeCount } from "../controllers/like.js";
import { auth } from "../middlewere.js/auth.js";

likeRouter.post('/like/:id',auth,toggleLike);
likeRouter.get('/likes/:id',auth,getLikeCount);

export default likeRouter;