require("dotenv").config();

const app = require("./src/app");

const connectDB = require("./src/config/db");



// DATABASE CONNECTION
connectDB();



// PORT
const PORT = process.env.PORT || 5000;



// SERVER START
app.listen(PORT, () => {

 console.log(
 `Server Running On Port ${PORT}`
 );

});