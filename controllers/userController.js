const User = require("../models/User");
const usersData = require("../data/users.json");

const insertUsers = async (req, res) => {
  try {
    const users = await User.insertMany(usersData);

    res.status(201).json({
      success: true,
      count: users.length,
      message: "Users inserted successfully",
      data: users,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


const getUsers = async (req, res) => {
  try {
    const filters = req.query;

    const users = await User.find(filters);

    res.status(200).json({
      success: true,
      count: users.length,
      data: users,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  insertUsers,
  getUsers,
};