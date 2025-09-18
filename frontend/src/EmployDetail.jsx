import {
  Box,
  Card,
  CardContent,
  CardHeader,
  Divider,
  Grid,
  Typography,
  Avatar,
  Chip,
} from "@mui/material";
import { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

export default function EmployDetail() {
  const [data, setData] = useState({});
  const { id } = useParams();
  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const res = await axios.get(
          `http://localhost:8080/employ/employDetail/${id}`
        );
        setData(res.data.data);
        console.log(data);
      } catch (err) {
        console.error("Error fetching employees:", err);
      }
    };

    fetchEmployees();
  }, []);

  return (
    <Box sx={{ mx: "auto", p: 3 }}>
      <Card elevation={6} sx={{ borderRadius: 3 }}>
        <CardHeader
          title="Employee Profile"
          subheader="Employee complete registration details"
          sx={{
            textAlign: "center",
            background: "linear-gradient(135deg, #1976d2, #42a5f5)",
            color: "white",
          }}
        />
        <CardContent>
          {/* 1. Personal Information */}
          <Grid size={{ xs: 12, md: 3 }} sx={{ textAlign: "center" }}>
            <Avatar
              // src={data.photo ? URL.createObjectURL(data.photo) : ""}
              src={data.photo ? `http://localhost:8080/${data.photo}` : ""}
              alt="Employee Photo"
              sx={{ width: 80, height: 80, mx: "auto" }}
            />
            <Typography variant="body2" sx={{ mt: 1 }}>
              Recent Photograph
            </Typography>
          </Grid>
          <Typography variant="h6" sx={{ mb: 1, fontWeight: 600 }}>
            Personal Information
          </Typography>
          <Divider sx={{ mb: 2 }} />
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography variant="body2" color="text.secondary">
                Full Name
              </Typography>
              <Typography variant="subtitle1">{data.fullName}</Typography>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography variant="body2" color="text.secondary">
                Father’s Name
              </Typography>
              <Typography variant="subtitle1">{data.fatherName}</Typography>
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <Typography variant="body2" color="text.secondary">
                Date of Birth
              </Typography>
              <Typography variant="subtitle1">
                {data.dob ? new Date(data.dob).toLocaleDateString() : "-"}
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <Typography variant="body2" color="text.secondary">
                Gender
              </Typography>
              <Chip
                label={data.gender || "N/A"}
                color="primary"
                variant="outlined"
              />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <Typography variant="body2" color="text.secondary">
                CNIC
              </Typography>
              <Typography variant="subtitle1">{data.cnic}</Typography>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography variant="body2" color="text.secondary">
                Contact Number
              </Typography>
              <Typography variant="subtitle1">{data.contact}</Typography>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography variant="body2" color="text.secondary">
                Email Address
              </Typography>
              <Typography variant="subtitle1">{data.email}</Typography>
            </Grid>
            <Grid size={{ xs: 12 }}>
              <Typography variant="body2" color="text.secondary">
                Permanent Address
              </Typography>
              <Typography variant="subtitle1">
                {data.permanentAddress}
              </Typography>
            </Grid>
            <Grid size={{ xs: 12 }}>
              <Typography variant="body2" color="text.secondary">
                Current Address
              </Typography>
              <Typography variant="subtitle1">{data.currentAddress}</Typography>
            </Grid>
          </Grid>

          {/* 2. Job Details */}
          <Typography variant="h6" sx={{ mt: 4, mb: 1, fontWeight: 600 }}>
            Job Details
          </Typography>
          <Divider sx={{ mb: 2 }} />
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, md: 4 }}>
              <Typography variant="body2" color="text.secondary">
                Employee ID
              </Typography>
              <Typography variant="subtitle1">{data.employeeId}</Typography>
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <Typography variant="body2" color="text.secondary">
                Department
              </Typography>
              <Typography variant="subtitle1">{data.department}</Typography>
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <Typography variant="body2" color="text.secondary">
                Designation
              </Typography>
              <Typography variant="subtitle1">{data.designation}</Typography>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography variant="body2" color="text.secondary">
                Date of Joining
              </Typography>
              <Typography variant="subtitle1">
                {data.joiningDate
                  ? new Date(data.joiningDate).toLocaleDateString()
                  : "-"}
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography variant="body2" color="text.secondary">
                Employment Type
              </Typography>
              <Chip
                label={data.employmentType || "N/A"}
                color="success"
                variant="outlined"
              />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography variant="body2" color="text.secondary">
                Salary / Pay Scale
              </Typography>
              <Typography variant="subtitle1">{data.salary}</Typography>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography variant="body2" color="text.secondary">
                Work Location / Branch
              </Typography>
              <Typography variant="subtitle1">{data.branch}</Typography>
            </Grid>
          </Grid>

          {/* 3. Emergency Contact */}
          <Typography variant="h6" sx={{ mt: 4, mb: 1, fontWeight: 600 }}>
            Emergency Contact
          </Typography>
          <Divider sx={{ mb: 2 }} />
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, md: 4 }}>
              <Typography variant="body2" color="text.secondary">
                Name
              </Typography>
              <Typography variant="subtitle1">{data.emergencyName}</Typography>
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <Typography variant="body2" color="text.secondary">
                Relation
              </Typography>
              <Typography variant="subtitle1">
                {data.emergencyRelation}
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <Typography variant="body2" color="text.secondary">
                Phone Number
              </Typography>
              <Typography variant="subtitle1">{data.emergencyPhone}</Typography>
            </Grid>
          </Grid>

          {/* 4. Documents */}
          <Typography variant="h6" sx={{ mt: 4, mb: 1, fontWeight: 600 }}>
            Documents
          </Typography>
          <Divider sx={{ mb: 2 }} />
          <Grid container spacing={2} alignItems="center">
            <Grid size={{ xs: 12, md: 3 }}>
              <Typography variant="body2" color="text.secondary">
                CNIC Copy
              </Typography>
              <Typography variant="subtitle2">
                {data.cnicCopy ? (
                  <a
                    href={`http://localhost:8080/${data.cnicCopy}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View CNIC Copy
                  </a>
                ) : (
                  "Not uploaded"
                )}
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
              <Typography variant="body2" color="text.secondary">
                Educational Certificates
              </Typography>
              <Typography variant="subtitle2">
                {data.educationDocs && data.educationDocs.length > 0
                  ? data.educationDocs.map((doc, i) => (
                      <div key={i}>
                        <a
                          href={`http://localhost:8080/${doc}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          View Education Doc {i + 1}
                        </a>
                      </div>
                    ))
                  : "Not uploaded"}
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, md: 3 }}>
              <Typography variant="body2" color="text.secondary">
                Experience Certificates
              </Typography>
              <Typography variant="subtitle2">
                {data.experienceDocs && data.experienceDocs.length > 0
                  ? data.experienceDocs.map((doc, i) => (
                      <div key={i}>
                        <a
                          href={`http://localhost:8080/${doc}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          View Experience Doc {i + 1}
                        </a>
                      </div>
                    ))
                  : "Not uploaded"}
              </Typography>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Box>
  );
}
