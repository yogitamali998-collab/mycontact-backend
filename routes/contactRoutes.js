const express = require("express");
const router = express.Router();
const {getcontactbyId,
  getcontact,
  createcontact,
  updatecontact,
  deletecontact} = require("../controllers/contactController.js");
const {validateToken} = require("../middleware/validateTokenHandler");
router.route("/").get(validateToken, getcontact).post(validateToken, createcontact);

router.route("/:id").put(validateToken, updatecontact).delete(validateToken, deletecontact).get(validateToken, getcontactbyId);

module.exports = router;