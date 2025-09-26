import express from 'express'
import {folderExistsOrNot} from './middleware/folserExists.js'
const app = express()
import route1 from './routes/routes.js'
app.use('/file',folderExistsOrNot,route1);

app.listen(3001,()=>{
    console.log("Server started ");
})