import multer from "multer";
import path from 'path';


const Diskstorage = multer.diskStorage({
    destination: (req , file ,cb)=>{
        try{
         cb(null , './upload')
        }
        catch(err){
            cb(err)
            console.log("Error during file destination setting ")
        }
    },
    filename:(req,file, cb)=>{
        try{
            const originalname = file.originalname
            const ext = path.extname(originalname);
            const filename = "image"+ Date.now() + ext;
            console.log(filename);
            cb(null , filename);
            
        }
        catch(err){
            cb(err)
            console.log("Error during file name setting ")
        }
    }

})




export default multer({storage: Diskstorage});