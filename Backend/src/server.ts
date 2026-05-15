import dotenv from "dotenv";
dotenv.config();

import app from "./app";
import connectToDB from "./config/database";

const PORT = process.env.PORT || 5000;

connectToDB();

if (process.env.NODE_ENV !== "production") {
  console.log("Connected to Database");
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

export default app;
