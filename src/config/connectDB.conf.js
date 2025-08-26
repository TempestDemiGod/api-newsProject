import {connect} from "mongoose";
import { MONGODB_URI } from "./environments.conf.js";


const connectDB = async() => {
    try {
        await connect(MONGODB_URI)
        console.log("Database connected successfully")
    } catch (error) {
        console.error("Error connecting to the database")
    }
}

export default connectDB;
