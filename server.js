const express = require("express");
const app = express();


// import routes
const userRoutes = require("./routes/userRoutes");
const productRoutes = require("./routes/productRoutes");
const cartRoutes = require("./routes/cartRoutes");


// import error middleware
const errorHandler = require("./middleware/errorMiddleware");

app.use(express.json());


// routes
app.use("/users", userRoutes);

app.use("/products", productRoutes);

app.use("/cart", cartRoutes);

// error middleware must be LAST
app.use(errorHandler);


app.listen(3000, () => {
  console.log("Server running on port 3000");
});