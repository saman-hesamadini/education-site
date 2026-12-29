import mongoose from "mongoose";

const connectDB = async () => {
  try {
    if (mongoose.connections[0].readyState) return;
    else {
      await mongoose.connect(process.env.MONGO_URI);
      console.log("connect to DB successfuly :))");
    }
  } catch (error) {
    console.log("connect to DB failed  :(", error.message);
  }
};

export default connectDB;
