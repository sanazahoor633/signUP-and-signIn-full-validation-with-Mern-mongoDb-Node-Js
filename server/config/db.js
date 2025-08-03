import mongoose from 'mongoose'
import env from "dotenv";
env.config();

const connection = mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log("db connected"))
  .catch(() => console.log("db does not connected"));

export default connection