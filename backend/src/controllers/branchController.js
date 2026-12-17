const {
  getAllBranches,
  createBranch,
  updateBranch,
  deleteBranch,
} = require('../models/branchModel');

const listBranches = async (req, res) => {
  try {
    const branches = await getAllBranches();
    return res.status(200).json({
      success: true,
      data: branches,
    });
  } catch (err) {
    console.error('Error fetching branches:', err);
    return res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
};

const addBranch = async (req, res) => {
  const { name, city, address } = req.body;

  if (!name?.trim() || !city?.trim()) {
    return res.status(400).json({
      success: false,
      message: 'Branch name and city are required',
    });
  }

  try {
    const branch = await createBranch({
      name: name.trim(),
      city: city.trim(),
      address: address ? address.trim() : null,
    });

    return res.status(201).json({
      success: true,
      message: 'Branch created successfully',
      data: branch,
    });
  } catch (err) {
    console.error('Error creating branch:', err);

    if (err.code === '23505') {
      return res.status(409).json({
        success: false,
        message: 'A branch with these details already exists',
      });
    }

    return res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
};

const editBranch = async (req, res) => {
  const { id } = req.params;
  const { name, city, address } = req.body;

  if (!name?.trim() || !city?.trim()) {
    return res.status(400).json({
      success: false,
      message: 'Branch name and city are required',
    });
  }

  try {
    const branch = await updateBranch(id, {
      name: name.trim(),
      city: city.trim(),
      address: address ? address.trim() : null,
    });

    if (!branch) {
      return res.status(404).json({
        success: false,
        message: 'Branch not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Branch updated successfully',
      data: branch,
    });
  } catch (err) {
    console.error('Error updating branch:', err);
    return res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
};

const removeBranch = async (req, res) => {
  const { id } = req.params;

  try {
    const deleted = await deleteBranch(id);
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Branch not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Branch deleted successfully',
    });
  } catch (err) {
    console.error('Error deleting branch:', err);
    if (err.code === '23503') {
      return res.status(409).json({
        success: false,
        message: 'Cannot delete branch because users are assigned to it',
      });
    }
    return res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
};

module.exports = { listBranches, addBranch, editBranch, removeBranch };
