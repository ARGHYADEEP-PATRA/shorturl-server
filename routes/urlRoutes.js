import express from "express";
import { createShortUrl, openShortUrl } from "../controller/urlController.js";

const router=express.Router();

router.post("/shorturl/create",createShortUrl)
router.get("/shorturl/open/:shortId",openShortUrl);


export {router}