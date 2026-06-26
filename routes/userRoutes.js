const express = require("express");
const router = express.Router();

const { insertUsers,getUsers } = require("../controllers/userController");

router.post("/insert-users", insertUsers);
router.get("/", getUsers);

module.exports = router;