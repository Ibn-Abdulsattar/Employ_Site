import Employ from "../models/Employ.js";
import ExpressError from "../utils/expressError.js";

export const newEmploy = async (req, res, next) => {
  const {
    fullName,
    fatherName,
    dob,
    gender,
    cnic,
    contact,
    email,
    permanentAddress,
    currentAddress,
    employeeId,
    department,
    designation,
    joiningDate,
    employmentType,
    salary,
    branch,
    emergencyName,
    emergencyRelation,
    emergencyPhone,
  } = req.body;

  // Handle uploaded files
  const files = req.files;

  const normalizePath = (filePath) => filePath.replace(/\\/g, "/");

  const employ = new Employ({
    fullName,
    fatherName,
    dob,
    gender,
    cnic,
    contact,
    email,
    permanentAddress,
    currentAddress,
    employeeId,
    department,
    designation,
    joiningDate,
    employmentType,
    salary,
    branch,
    emergencyName,
    emergencyRelation,
    emergencyPhone,
    photo: files?.photo ? normalizePath(files.photo[0].path) : null,
    cnicCopy: files?.cnicCopy ? normalizePath(files.cnicCopy[0].path) : null,
    educationDocs: files?.educationDocs
      ? files.educationDocs.map((f) => normalizePath(f.path))
      : [],
    experienceDocs: files?.experienceDocs
      ? files.experienceDocs.map((f) => normalizePath(f.path))
      : [],
  });

  await employ.save();

  res.status(201).json({
    success: true,
    message: "Employee created successfully",
    data: employ,
  });
};

export const allEmploy = async (req, res, next) => {
  const employees = await Employ.find();

  res.status(200).json({
    success: true,
    count: employees.length,
    data: employees,
  });
};

export const employDetail = async (req, res, next) => {
  const { id } = req.params;
  const employ = await Employ.findById(id);

  if (!employ) {
    return next(new ExpressError("Employee not found", 404));
  }

  res.status(200).json({
    success: true,
    data: employ,
  });
};
