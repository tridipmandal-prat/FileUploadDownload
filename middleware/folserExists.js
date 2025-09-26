import fs from 'fs'

import { fileURLToPath } from 'url';
import path,{ dirname } from 'path';
const __filename = fileURLToPath(import.meta.url);
// console.log(__filename)
const __dirname = dirname(__filename); 

export const FileDest = path.join(__dirname,'../upload');

export const folderExistsOrNot = async (req,res, next)=>{
 try{
   if(fs.existsSync(FileDest)){
      next();
      return;
   }
   fs.mkdirSync(FileDest);
      next();
   }catch(err){
      console.log("Folder creation error ",err)
      return res.status(402).json({message:"folder cration error "});
   }
}