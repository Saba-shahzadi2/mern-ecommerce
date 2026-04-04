import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("MongoBd connected successsfullly");
  } catch (error) {
    console.error(`Error:${error.message}`);
  }
};
export default connectDB;
