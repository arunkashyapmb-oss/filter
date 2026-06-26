const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    id: Number,
    name: String,
    email: String,
    age: Number,

    address: {
      city: String,
      state: String,
      pincode: Number,
    },

    company: {
      name: String,
      position: String,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("User", userSchema);