const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());


// ROUTES

app.use("/api/auth", authRoutes);

app.use("/api/products", productRoutes);


// TEST ROUTE

app.get("/", (req, res) => {
  res.send("API Running...");
});


// DATABASE CONNECTION

mongoose.connect(process.env.MONGO_URI)

.then(() => {

  console.log("MongoDB Connected");

  app.listen(process.env.PORT, () => {

    console.log(
      `Server running on ${process.env.PORT}`
    );

  });

})

.catch((error) => {

  console.log(error);

});