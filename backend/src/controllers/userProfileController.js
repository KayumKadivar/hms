const {
  getProfileByUserId,
  upsertUserProfile,
} = require("../models/userProfileModel");

const getUserProfile = async (req, res) => {
  const { id } = req.params;

  try {
    const profile = await getProfileByUserId(id);
    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Profile not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: profile,
    });
  } catch (error) {
    console.error("Error fetching profile :", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const saveUserProfile = async (req, res) => {
  const { id } = req.params;
  const {
    first_name,
    last_name,
    phone,
    email,
    gender,
    dob,
    address,
    specialization,
    qualification,
    experience_years,
    consultation_fee,
    joining_date,
  } = req.body;

  if (!first_name?.trim()) {
    return res.status(400).json({
      success: false,
      message: "First name is required!",
    });
  }

    try {
      const saved = await upsertUserProfile(id, {
        first_name: first_name.trim(),
        last_name: last_name?.trim() || null,
        phone: phone?.trim() || null,
        email: email?.trim() || null,
        gender: gender || null,
        dob: dob || null,
        address: address?.trim() || null,
        specialization: specialization?.trim() || null,
        qualification: qualification?.trim() || null,
        experience_years: Number(experience_years) || 0,
        consultation_fee: Number(consultation_fee) || 0,
        joining_date: joining_date || null,
      });

      return res.status(200).json({
        success: true,
        message: "Profile saved successfully!",
        data: saved,
      });
    } catch (error) {
      console.error("Error saving profile :", error);
      if (error.code === "23503") {
        return res.status(404).json({
          success: false,
          message: "User not found",
        });
      }
      return res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  
};

module.exports = { getUserProfile, saveUserProfile };