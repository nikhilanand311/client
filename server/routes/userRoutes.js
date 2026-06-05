const express = require("express");
const router = express.Router();
const {
  createUser,
  getAllUsers,
  getUserByID,
  updateUser,
  deleteUser,
} = require("../controllers/userController");

router.post("/user", createUser);
router.get("/users", getAllUsers);
router.get("/user/:id", getUserByID);
router.put("/update/user/:id", updateUser);
router.delete("/user/:id", deleteUser);

module.exports = router;
