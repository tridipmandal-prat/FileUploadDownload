import express from 'express'
import fileuploadHandler from '../lib/multersetting.js'
const route = express.Router();
import {fileUpload, fileDownload} from '../controller/fileOperations.js'
route.get('/download/:name',fileDownload)
route.post('/upload',fileUpload)
// route.post('/upload', fileuploadHandler.single('file') ,fileUpload)
export default route;