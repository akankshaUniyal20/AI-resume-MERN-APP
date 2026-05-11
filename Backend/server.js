require("dotenv").config();
const app = require("./src/app");
const connectToDB = require("./src/config/database");

connectToDB();

module.exports = app;

// app.listen(3000, () => {
//   console.log("Server is running on port 3000");
// });
// do not use app.listen() in version control
module.exports = app;
