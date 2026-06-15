import dotenv from "dotenv";

dotenv.config({
  path: "./.env",
});

import connectDB from "./db/index.js";
import { app } from "./app.js"; // ✅ Import the configured app ; if you not do like this you whave to write all the routes inside .then below in connectDB function then post or get request will work
// import express from "express";  // don't use in both file app.js and index.js this statement, this creates two different Express apps. 
// const app = express();

connectDB()
  .then(() => {
    app.listen(process.env.PORT || 8000, () => {
      console.log(`Server is running at port : ${process.env.PORT}`);
    });
  })
  .catch((error) => {
    console.log(`MongoDB connection failed due to ERROR- ${error}`);
  });

// OR
// const app = express()

// (async () => {
//     try {
//        await mongoose.connect(`${process.env.MONGODB_URL}/${DB_Name}`)
//        app.on("error",(error)=>{
//         console.log("ERROR:", error);
//         throw error
//        })

//        app.listen(process.env.PORT,()=>{
//         console.log(`app is listening on port ${process.env.PORT}`)
//        })
//     } catch (error) {
//         console.error("Error",error)
//         throw error
//     }
// })()
