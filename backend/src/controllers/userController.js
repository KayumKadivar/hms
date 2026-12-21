const bcrypt = require("bcrypt");
const {
  findUserByCode,
  getAllUser,
  createUser,
  getAllRoles,
  updateUser,
  deleteUser,
} = require("../models/userModel");

const getUsers = async (req, res) => {
  try {
    const users = await getAllUser({
      role: req.user.role,
      branch_id: req.user.branch_id,
    });
    return res.status(200).json({
      success: true,
      data: users,
    });
  } catch (error) {
    console.error("Error fetching users:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const createNewUser = async (req, res) => {
  const { username, branch_id, role_id, code, password } = req.body;
  
 const finalBranchId = req.user.role === 'super_admin' ? branch_id : req.user.branch_id;
  if (
    !username?.trim() ||
    !password ||
    !role_id ||
    !code?.trim() ||
    !finalBranchId 
  ) {
    return res.status(400).json({
      success: false,
      message: "Username, password, code, branch_id, and role_id are required",
    });
  }

  try {
    const cleanUsername = username.trim();
    const cleanCode = code.trim();

    const existingUser = await findUserByCode(cleanCode);
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "User already exists with this code",
      });
    }

    const saltRounds = 10;
    const password_hash = await bcrypt.hash(password, saltRounds);

    const newUser = await createUser({
      username: cleanUsername,
      password_hash,
     branch_id: finalBranchId,
      role_id,
      code: cleanCode,
    });

    return res.status(201).json({
      success: true,
      message: "User Created Successfully!",
      data: newUser,
    });
  } catch (error) {
    console.error("Error creating user:", error);

    if (error.code === "23505") {
      return res.status(409).json({
        success: false,
        message: "User already exists with this username or code",
      });
    }

    if (error.code === "23503") {
      return res.status(400).json({
        success: false,
        message: "Invalid branch_id or role_id",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const getRoles = async (req, res) => {
  try {
    const roles = await getAllRoles();
    return res.status(200).json({
      success: true,
      data: roles,
    });
  } catch (error) {
    console.error("Error fetching roles:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const editUser = async (req, res) => {
  const { id } = req.params;
  const { username, code, branch_id, role_id } = req.body;

  if (!id) {
    return res.status(400).json({
      success: false,
      message: "User ID is required",
    });
  }

  if (!username?.trim() || !code?.trim() || !branch_id || !role_id) {
    return res.status(400).json({
      success: false,
      message: "Username, code, branch_id, and role_id are required",
    });
  }

  try {
 const updatedUser = await updateUser(id, {
  username: username.trim(),
  code: code.trim(),
  branch_id,
  role_id,
});

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    return res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: updatedUser,
    });
  } catch (error) {
    console.error("Error updating user:", error);
        if (error.code === '23505') {
      return res.status(409).json({
        success: false,
        message: 'User already exists with this code',
      });
    }
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const removeUser = async (req, res) => {
  const {id} = req.params;

  if(!id){
    return res.status(400).json({
      success: false,
      message: 'User ID is required',
    });
  }

    try {
    const deletedUser = await deleteUser(id);
    if (!deletedUser) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'User deleted successfully',
    });
  } catch (error) {
    console.error('Error deleting user:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
}

module.exports = { getUsers, createNewUser, getRoles, editUser, removeUser };
