import {nanoid} from 'nanoid'
import { urlModel } from "../model/urlModel.js";


export const createShortUrl=async (req,res)=>{
   
    const {url}=req.body;
    const shortUrl=nanoid(8);
    const existing=await urlModel.findOne({redirectUrl:url});
    if(existing)
    {
        res.
        status(201)
        .json({
            success:true,
            newShortUrl:existing
        })

    }
    const newShortUrl=await urlModel.create({
        shortId:shortUrl,
        redirectUrl:url
    })

    res
    .status(201)
    .json(
        {
            success:true,
            newShortUrl
        })
   
}


export const openShortUrl=async (req,res)=>{
    try{
        const shortId=req.params.shortId
        if(!shortId)
        {
            return res.status(404)
            .json({
                success:false,
                message:"shortId not found"
            })
        }
        const entry=await urlModel.findOneAndUpdate({
            shortId:shortId
        },{
            $push:{
                visitHistory:{
                    timestamp:Date.now()
                }
            }
        })
        if(!entry)
        {
           return  res.status(404)
            .json({
                success:false,
                message:"url not found"
            })
        }

        return res.redirect(`https://${entry.redirectUrl}`);


    }catch(err)
    {
        return res.status(500)
        .json({
            error:err.message
        })
    }
}


