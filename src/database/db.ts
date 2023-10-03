// config/db.ts

import mongoose, { ConnectOptions } from 'mongoose';
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL || "", {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    } as ConnectOptions);
     console.log('MongoDB connected...');
  } catch (error) {
    // throw new Error("Error in connecting database");
    console.log("db failed", error)
  }
};

export default connectDB;
