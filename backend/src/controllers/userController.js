const bcrypt = require("bcrypt");
const { findUserByUsername, createUser } = require('../models/userModel');

const createNewUser = async (req, res) => {
  const { username, branch_id, role_id, code, password } = req.body;

  if (!username?.trim() || !password || !branch_id || !role_id || !code.trim) {
    return res.status(400).json({
      success: false,
      message: "Username, password, branch_id, and role_id are required",
    });
  }

  try {
    const cleanCode = code.trim();

    const existingUser = await findUserByUsername(cleanCode);
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "User exist with this code. Please use a diffrent code",
      });
    }

    const saltRounds = 10;
    const password_hash = await bcrypt.hash(password, saltRounds);

    const newUser = await createUser({
      username: username.trim(),
      password_hash,
      branch_id,
      role_id,
      code,
    });

    return res.status(201).json({
      success: true,
      message: "User Created Successfully!",
      data: newUser,
    });
  } catch (error) {
    console.error("Error creating user:", error);

    // Handle invalid branch_id or role_id foreign key errors
    if (err.code === "23503") {
      return res.status(400).json({
        success: false,
        message: "Invalid branch_id or role_id",
      });
    }

      return res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
};

module.export = {createNewUser}