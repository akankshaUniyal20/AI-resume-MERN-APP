import mongoose from "mongoose";

const connectToDB = async (): Promise<void> => {
  try {
    console.log("process.env.MONGO_URI", process.env.MONGO_URI);

    await mongoose.connect(process.env.MONGO_URI as string);

    console.log("Connected to Database");
  } catch (err) {
    console.log(err);
    process.exit(1);
  }
};

export default connectToDB;