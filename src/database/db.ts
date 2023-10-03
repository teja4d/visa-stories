// config/db.ts

import mongoose, { ConnectOptions } from 'mongoose';
const dbULR = "mongodb+srv://visaadmin:4s0zCA4Mlv5rr16f@visa-mumbai.dyrwuc1.mongodb.net/interviews?retryWrites=true&w=majority"
const connectDB = async () => {
  try {
    await mongoose.connect(dbULR, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      //useCreateIndex: true,
   //   createIndexes: true, 
    } as ConnectOptions);
    console.log("Database connected succesfully !")
  } catch (error) {
   // throw new Error("Error in connecting database");
   console.log("db failed",error)
  }
};

export default connectDB;
