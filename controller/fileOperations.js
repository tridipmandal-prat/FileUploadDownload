import fileuploadHandler from '../lib/multersetting.js'
import fs from 'fs';
import { FileDest } from '../middleware/folserExists.js';
import path from 'path'


export const fileUpload = (req, res)=>{ //post
   try{
      fileuploadHandler.single('file')(req,res,(err)=>{
         if(err) res.status(400).json({message: "file upload error in file upload functionn "+err.message})
          return res.status(200).json({message:"file uploaded "})
      })
   }
   catch(err){
      console.log(err)
      return res.status(400).json({message:"file upload not done "})
   }
}


export const fileDownload = (req, res)=>{  //get 
  try{
   const filename = req.params.name;
   const filepath = path.join(FileDest,filename);
    res.download(filepath,(err)=>{
      if(err){
      if(err.code==='ENOENT') return res.status(404).json({message:"File not found "});
      return res.status(402).json({message:"file is provided for downaload"});
      } 
    })
    console.log("file downloaded ")
   }
   catch(err){
    console.log(err)
    return res.status(400).json({message:"Error in file download"})
   }
}