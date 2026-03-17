const ApiError = require("../utils/ApiError");

exports.getProduct = (req, res, next) => {

  const product = null;

  if (!product) {

    return next(
      new ApiError(404, "Product not found")
    );

  }

  res.json(product);
};

exports.createProduct = (req, res, next) => {

  const { name, price } = req.body;

  if (!name || !price) {

    return next(
      new ApiError(400, "Product name and price required")
    );

  }

  const product = {
    id: 1,
    name,
    price
  };

  res.status(201).json({
    success: true,
    data: product
  });

};