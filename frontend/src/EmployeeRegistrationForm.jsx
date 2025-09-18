import React, { useState } from "react";
import { Box, Card, CardContent, Typography, Button } from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import Personal from "./Personal";
import Job from "./Job";
import Emergency from "./Emergency";
import Documents from "./Documents";
import Authenticate from "./Authenticate";
import axios from "axios";

const EmployeeRegistrationForm = () => {
  const [authOpen, setAuthOpen] = React.useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    fatherName: "",
    dob: null,
    gender: "",
    cnic: "",
    contact: "",
    email: "",
    permanentAddress: "",
    currentAddress: "",
    employeeId: "",
    department: "",
    designation: "",
    joiningDate: null,
    employmentType: "",
    salary: "",
    branch: "",
    emergencyName: "",
    emergencyRelation: "",
    emergencyPhone: "",
    cnicCopy: null,
    educationDocs: [],
    experienceDocs: [],
    photo: null,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true);

    try {
      const data = new FormData();

      // Append normal text fields
      Object.keys(formData).forEach((key) => {
        if (
          key !== "photo" &&
          key !== "cnicCopy" &&
          key !== "educationDocs" &&
          key !== "experienceDocs"
        ) {
          data.append(key, formData[key] ?? "");
        }
      });

      // Append files
      if (formData.photo) data.append("photo", formData.photo);
      if (formData.cnicCopy) data.append("cnicCopy", formData.cnicCopy);

      if (formData.educationDocs && formData.educationDocs.length > 0) {
        Array.from(formData.educationDocs).forEach((file) =>
          data.append("educationDocs", file)
        );
      }

      if (formData.experienceDocs && formData.experienceDocs.length > 0) {
        Array.from(formData.experienceDocs).forEach((file) =>
          data.append("experienceDocs", file)
        );
      }

      // 🚀 Send to backend
      const res = await axios.post(
        "http://localhost:8080/employ/newEmploy",
        data,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          withCredentials: true,
        }
      );

      alert("Employee Registered Successfully!");
      console.log("✅ Server Response:", res.data);
    } catch (err) {
      console.error(err);
      alert("❌ Error submitting form");
    }
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Box sx={{ mx: "auto" }}>
        <Card elevation={6} sx={{ borderRadius: 3, px: 4 }}>
          <CardContent>
            <Typography
              variant="h4"
              gutterBottom
              sx={{ textAlign: "center", fontWeight: "bold", mb: 3 }}
            >
              Employee Registration Form
            </Typography>
            <Button
              sx={{ marginLeft: "auto" }}
              onClick={() => setAuthOpen(true)}
            >
              Register
            </Button>

            <form
              className="needs-validation"
              noValidate
              onSubmit={handleSubmit}
            >
              {/* 1. Personal Information */}
              <Personal
                setFormData={setFormData}
                formData={formData}
                submitted={submitted}
              />

              {/* 2. Job Details */}
              <Job
                setFormData={setFormData}
                formData={formData}
                submitted={submitted}
              />

              {/* 3. Emergency Contact */}
              <Emergency
                setFormData={setFormData}
                formData={formData}
                submitted={submitted}
              />

              {/* 4. Documents Upload */}
              <Documents
                setFormData={setFormData}
                formData={formData}
                submitted={submitted}
              />

              {/* Submit Button */}
              <Box sx={{ textAlign: "center", mt: 4 }}>
                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  sx={{ px: 5, borderRadius: 2 }}
                >
                  Submit
                </Button>
              </Box>
            </form>
            <Authenticate open={authOpen} onClose={() => setAuthOpen(false)} />
          </CardContent>
        </Card>
      </Box>
    </LocalizationProvider>
  );
};

export default EmployeeRegistrationForm;
