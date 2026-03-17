const ApiError = require("../utils/ApiError");


// ADD TO CART
exports.addToCart = (req, res, next) => {

  const { productId, quantity } = req.body;

  if (!productId || !quantity) {

    return next(
      new ApiError(400, "ProductId and quantity required")
    );

  }

  const cartItem = {
    productId,
    quantity
  };

  res.status(201).json({
    success: true,
    data: cartItem
  });

};



// GET CART
exports.getCart = (req, res, next) => {

  const cart = [];

  if (!cart.length) {

    return next(
      new ApiError(404, "Cart is empty")
    );

  }

  res.json(cart);

};