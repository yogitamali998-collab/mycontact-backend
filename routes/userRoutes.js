const express = require("express");
const { registerUser, loginUser, getCurrentUser } = require("../controllers/userController.js");
const router = express.Router();
const {validateToken}  = require("../middleware/validateTokenHandler");

 router.post("/register", registerUser);

  router.post("/login", loginUser);

  router.get("/current", validateToken, getCurrentUser);

  module.exports = router;