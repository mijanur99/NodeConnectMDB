import mongoose from 'mongoose';
import { DB_URL } from './serverConfig.js';
export default async function connectDB() {
    try{
        await mongoose.connect(DB_URL )
        console.log("connected to Db");
    }
    catch(error){
        console.log("Something went wrong here")
        console.log(error)
    }
    

    }