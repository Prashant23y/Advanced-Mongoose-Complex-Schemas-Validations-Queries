const express = require("express");
const User = require("../models/user.model");
const router = express.Router();

// Create a new user
router.post("/users", async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.status(201).json({ message: "User created successfully", user });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Add a new address for a specific user
router.post("/users/:userId/address", async (req, res) => {
  const { userId } = req.params;
  try {
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.addresses.push(req.body);
    await user.save();
    res.status(201).json({ message: "Address added successfully", user });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get user summary
router.get("/users/summary", async (req, res) => {
  try {
    const users = await User.find();
    const totalUsers = users.length;
    const totalAddresses = users.reduce(
      (sum, user) => sum + user.addresses.length,
      0
    );
    const userList = users.map((u) => ({
      name: u.name,
      numberOfAddresses: u.addresses.length,
    }));

    res.status(200).json({ totalUsers, totalAddresses, userList });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get user details with addresses
router.get("/users/:userId", async (req, res) => {
  const { userId } = req.params;
  try {
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.status(200).json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// BONUS: Delete a specific address
router.delete("/users/:userId/address/:addressId", async (req, res) => {
  const { userId, addressId } = req.params;
  try {
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.addresses.id(addressId).deleteOne();
    await user.save();
    res.status(200).json({ message: "Address deleted successfully", user });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
