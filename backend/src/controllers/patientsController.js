const {
  getAllPatients,
  createPatients,
  updatePatients,
  deletePatients,
} = require("../models/patients");

// Get all patients
const fetchAllPatients = async (req, res) => {
  try {
    const patients = await getAllPatients();
    return res.status(200).json({
      success: true,
      count: patients.length,
      data: patients,
    });
  } catch (error) {
    console.error("Erro fetching users : ", error);
    return req.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const addPatients = async (req, res) => {
  const {
    patient_code,
    first_name,
    last_name,
    primary_phone,
    secodary_phone,
    email,
    gender,
    dob,
    address,
  } = req.body();

  if (
    !patient_code?.trim() ||
    first_name?.trim() ||
    last_name?.trim() ||
    primary?.trim() ||
    email?.trim() ||
    gender?.trim() ||
    dob?.trim() ||
    address?.trim()
  ) {
    return res.status(400).json({
      success: false,
      message: "Please provide all data",
    });
  }

  try {
    const newPatient = await createPatients({
      patient_code: String(patient_code).trim(),
      first_name: String(first_name).trim(),
      last_name: String(last_name).trim(),
      primary_phone: String(primary_phone).trim(),
      secodary_phone: secodary_phone ? String(secodary_phone).trim() : null,
      email: email ? String(email).trim().toLowerCase() : null,
      gender: String(gender).trim(),
      dob,
      address: address ? String(address).trim() : null,
    });
    return res.status(201).json({
      success: true,
      message: "Patient created successfully",
      data: newPatient,
    });
  } catch (error) {
    console.error("Erro creating Patients : ", error);

    if (error.code === "23505") {
      return res.status(409).json({
        success: false,
        message: "patients already exist",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const editPatients = async (req, res) => {
  const { id } = req.params();
  const {
    patient_code,
    first_name,
    last_name,
    primary_phone,
    secodary_phone,
    email,
    gender,
    dob,
    address,
  } = req.body();

  if (
    !patient_code?.trim() ||
    !first_name?.trim() ||
    !last_name?.trim() ||
    !primary_phone?.trim() ||
    !secodary_phone?.trim() ||
    !email?.trim() ||
    !gender?.trim() ||
    !dob?.trim() ||
    !address?.trim()
  ) {
    return res.status(400)({
      success: flase,
      message: "Please provide all requried fields",
    });
  }
  try {
    const updatedPatient = await updatePatients(id, {
      patient_code: String(patient_code).trim(),
      first_name: String(first_name).trim(),
      last_name: String(last_name).trim(),
      primary_phone: String(primary_phone).trim(),
      secodary_phone: secodary_phone ? String(secodary_phone).trim() : null,
      email: email ? String(email).trim().toLowerCase() : null,
      gender: String(gender).trim(),
      dob,
      address: address ? String(address).trim() : null,
    });
    return res.status(200).json({
      success: true,
      message: "Patient updated successfully",
      data: updatedPatient,
    });
  } catch (error) {
    console.error("Error updating patients : ", error);

    if (error.code === "23505") {
      return res.status(409).json({
        success: false,
        message: "patients already exist",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const removePatiens = async (req, res) => {
  const { id } = req.params;

  try {
    const deleted = await removePatiens(id);
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Patients not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Patients deleted successfully',
    });
  } catch (err) {
    console.error('Error deleting branch:', err);
    if (err.code === '23503') {
      return res.status(409).json({
        success: false,
        message: 'Cannot delete Patients because users are assigned to it',
      });
    }
    return res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
};

module.exports = { fetchAllPatients, addPatients, editPatients, deletePatients };
