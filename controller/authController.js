const User = require("../model/user");
const { hashPassword, comparePassword } = require("../utils/hashpassword");
const { generateToken } = require("../utils/jsonwebtoken");

exports.register = async (req, res) => {
  try {
    const { fristname, lastname, email, password } = req.body;

    // 1️⃣ Validate all fields
    if (!fristname || !lastname || !email || !password) {
      return res.status(400).json({ message: "All fields are required." });
    }

    // 2️⃣ Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists." });
    }

    // 3️⃣ Hash password
    const hashedPassword = await hashPassword(password);

    // 4️⃣ Create user
    const user = await User.create({
      fristname,
      lastname,
      email,
      password: hashedPassword,
    });

    // 5️⃣ Send success response
    res.status(201).json({
      success: true,
      message: "User registered successfully.",
      user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1️⃣ Validate fields
    if (!email || !password) {
      return res.status(400).json({ message: "All fields are required." });
    }

    // 2️⃣ Check if user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    // 3️⃣ Compare password
    const isMatch = await comparePassword(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials." });
    }

    // 4️⃣ Generate JWT token
    const token = await generateToken(user);

    // 5️⃣ Send response
    res.status(200).json({
      success: true,
      message: "Login successful.",
      token,
      user: {
        id: user._id,
        fristname: user.fristname,
        lastname: user.lastname,
        email: user.email,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
