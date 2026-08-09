import { configDotenv } from "dotenv";

import mongoose from "mongoose";
import { DB_NAME } from "./constants.js";
import connectDB from "./db/dbConnection.js";

configDotenv({
    path:"./.env"
});

connectDB();








//####################################################################################################################
// this is one approach whereas writing db connection function somewhere else and writing few code in this file is 
// another approach of db connection
//####################################################################################################################
// import express from "express";

// const app = express();

// (async () => {
//   try {
//     await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`);
//     app.on("error", (error) => {
//       console.log("ERROR:", error);
//       throw error;
//     });

//     app.listen(process.env.PORT,()=>{
//         console.log(`app is listening on port ${process.env.PORT}`)
//     })
//   } catch (error) {
//     console.eroor("ERROR:", error);
//     throw erk;
//   }
// })();
