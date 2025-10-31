const bcrypt = require("bcrypt");

// 🔹 Hash password
exports.hashPassword = async (password) => {
  const saltRounds = 10; // standard security level
  const hashedPassword = await bcrypt.hash(password, saltRounds);
  return hashedPassword;
};

// 🔹 Compare password
exports.comparePassword = async (password, hashedPassword) => {
  const isMatch = await bcrypt.compare(password, hashedPassword);
  return isMatch;
};
