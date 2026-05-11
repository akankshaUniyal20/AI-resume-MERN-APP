require("dotenv").config();
const app = require("./src/app");
const connectToDB = require("./src/config/database");

let isConnected = false;
app.use(async (req, res, next) => {
  if (!isConnected) {
    await connectToDB();
    isConnected = true;
  }
  next();
});

// app.listen(3000, () => {
//   console.log("Server is running on port 3000");
// });
// do not use app.listen() in version control
module.exports = app;
