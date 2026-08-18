const asyncHandler = require("express-async-handler");
const User = require("../models/userModel.js");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
//@desc Register a new user
//@route POST /api/users/register
//access Public
const registerUser = asyncHandler(async (req, res) => {
  const { username, email, password } = req.body;
 if (!username || !email || !password) {
    res.status(400);
    throw new Error("All fields are mandatory");
  }
  
const useravailable = await User.findOne({ email });
if (useravailable) {
    res.status(401);
    throw new Error("User already exists");
  }
  
  //hash password
  const hashedPassword = await bcrypt.hash(password, 10);
  console.log(`Hashed password: ${hashedPassword}`);

  const user = await User.create({
    username,
    email,
    password: hashedPassword
  });
  console.log(`User created: ${user}`);
  if (user) {
    res.status(201).json({ _id: user.id, email: user.email });
  }
  else {
    res.status(400);
    throw new Error("User data is not valid");
  }
});

//@desc Login a user
//@route POST /api/users/login
//access Public
const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400);
    throw new Error("All fields are mandatory");
  }

  const user = await User.findOne({ email });
  if (user && (await bcrypt.compare(password, user.password))) {
    const accesstoken = jwt.sign(
    {
        user:{ 
            username: user.username,
            id: user._id, 
            email: user.email },
        },
        process.env.ACCESS_TOKEN_SECRET,
        { expiresIn: "15m" }
    );
    res.status(200).json({ token: accesstoken });
  } else {
    res.status(401);
    throw new Error("Invalid email or password");
  }
});

const getCurrentUser = asyncHandler(async (req, res) => {
  res.json({ message: "current user information" });
});

module.exports = {
  registerUser,
  loginUser,
  getCurrentUser
};