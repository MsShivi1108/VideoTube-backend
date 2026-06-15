import mongoose from "mongoose";
import { DB_NAME } from "../constant.js";
import dotenv from "dotenv";
dotenv.config({ path: "./.env" });

const connectDB = async () => {
  try {
    const connectionInstances = await mongoose.connect(
      `${process.env.MONGODB_URI}/${DB_NAME}`
    );
    console.log(
      `MongoDB connected !! DB Host : ${connectionInstances.connection.host}`
    );
  } catch (error) {
    console.log(`Error ${error}`);
    process.exit(1);
    // throw error;
  }
};

//we are going to use this kind of try catch and wrapper many times so that for utility
// we can make a sepaerate function for this in utilis folder

export default connectDB; // this is the way of export only one thing from this whole file during impport we can give any name like import banana from "./filename.yf"
