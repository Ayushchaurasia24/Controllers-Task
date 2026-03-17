const ApiError = require("../utils/ApiError");

// GET USER
exports.getUser = (req, res, next) => {

  const user = null;

  // If user not found → send error to middleware
  if (!user) {

    // next() sends error to centralized middleware
    return next(new ApiError(404, "User not found"));

  }

  res.json(user);
};



// CREATE USER
exports.createUser = (req, res, next) => {

  const { name, email } = req.body;

  if (!name || !email) {

    return next(
      new ApiError(400, "Name and Email are required")
    );

  }

  const user = {
    id: 1,
    name,
    email
  };

  res.status(201).json({

    success: true,
    data: user

  });
};