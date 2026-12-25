// import mongoose from "mongoose";
import dotenv from "dotenv";
// import {DB_NAME} from "./constants"
import connectDB from "./db/index.js"

dotenv.config({
    path: "./env"
})
 // returning promise as async function is used by us while connecting to database
connectDB()
.then(()=>{
    app.listen(process.env.PORT || 8000 , ()=>{
        console.log(`Server started at port : ${process.env.PORT}`)
    })
}    
)
.catch((err)=>{
    console.log("DB connection error ", err)
})




// APPROACH 1 For database connection
// ( async ()=>{
//     try{
//        await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
//     }
//     catch(err){
//         console.error("Error : " , err);
//         throw err
//     }
// })()