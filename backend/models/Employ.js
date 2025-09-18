import mongoose from "mongoose";
const { Schema } = mongoose;

const employSchema = new Schema(
  {
    // 1. Personal Information
    fullName: { type: String, required: true, trim: true },
    fatherName: { type: String, required: true, trim: true },
    dob: { type: Date, required: true },
    gender: { type: String, enum: ["Male", "Female", "Other"], required: true },
    cnic: { type: String, required: true, unique: true },
    contact: { type: String, required: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      index: true,
    },
    permanentAddress: { type: String, required: true },
    currentAddress: { type: String, required: true },

    // 2. Job Details
    employeeId: { type: String, required: true, unique: true },
    department: { type: String, required: true },
    designation: { type: String, required: true },
    joiningDate: { type: Date, required: true },
    employmentType: {
      type: String,
      enum: ["Full-time", "Part-time", "Contract"],
      required: true,
    },
    salary: { type: String, required: true },
    branch: { type: String, required: true },

    // 3. Emergency Contact
    emergencyName: { type: String, required: true },
    emergencyRelation: { type: String, required: true },
    emergencyPhone: { type: String, required: true },

    // 4. Documents Upload (store file paths or cloud URLs)
    cnicCopy: { type: String, required: true },
    educationDocs: [{ type: String, required: true }],
    experienceDocs: [{ type: String, required: true }],
    photo: { type: String, required: true },
  },
  { timestamps: true }
);

employSchema.index({ createdAt: -1 });
employSchema.index({ updatedAt: -1 });

const Employ = mongoose.model("Employ", employSchema);

export default Employ;
