import React, { useEffect, useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import {
  Box,
  Typography,
  Avatar,
  Chip,
  Paper,
  LinearProgress,
} from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function EmployListing() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const res = await axios.get("http://localhost:8080/employ/allEmploy");
        setEmployees(res.data.data || []);
      } catch (err) {
        console.error("Error fetching employees:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchEmployees();
  }, []);

  // 🔹 Table Columns (no sorting/filtering)
  const columns = [
    {
      field: "photo",
      headerName: "Photo",
      width: 80,
      sortable: false,
      renderCell: (params) => {
        console.log("Photo for row:", params.value);

        return params.value ? (
          <Avatar
            src={`http://localhost:8080/${params.value}`}
            alt="Employee"
            sx={{ width: 40, height: 40 }}
          />
        ) : (
          <Avatar sx={{ bgcolor: "primary.main", width: 40, height: 40 }}>
            {params.row.fullName?.charAt(0)}
          </Avatar>
        );
      },
    },
    { field: "employeeId", headerName: "ID", width: 100, sortable: false },
    {
      field: "fullName",
      headerName: "Full Name",
      flex: 1,
      minWidth: 180,
      sortable: false,
    },
    {
      field: "department",
      headerName: "Department",
      width: 160,
      sortable: false,
    },
    {
      field: "designation",
      headerName: "Designation",
      width: 160,
      sortable: false,
    },
    {
      field: "employmentType",
      headerName: "Type",
      width: 130,
      sortable: false,
      renderCell: (params) => (
        <Chip
          label={params.value || "N/A"}
          color={
            params.value === "Full-time"
              ? "success"
              : params.value === "Part-time"
              ? "info"
              : "default"
          }
          size="small"
          variant="outlined"
        />
      ),
    },
    { field: "branch", headerName: "Branch", width: 160, sortable: false },
    { field: "contact", headerName: "Contact", width: 160, sortable: false },
  ];

  return (
    <Box sx={{ p: 3, backgroundColor: "#f9f9fb", minHeight: "100vh" }}>
      <Paper
        elevation={6}
        sx={{
          borderRadius: 3,
          overflow: "hidden",
          backgroundColor: "white",
        }}
      >
        {/* Header */}
        <Box
          sx={{
            background: "linear-gradient(135deg, #1976d2, #42a5f5)",
            color: "white",
            textAlign: "center",
            py: 3,
          }}
        >
          <Typography variant="h5" sx={{ fontWeight: "bold" }}>
            Employee Directory
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.9 }}>
            List of all registered employees
          </Typography>
        </Box>

        {/* Data Table */}
        <Box sx={{ height: 600, p: 2 }}>
          <DataGrid
            rows={employees}
            columns={columns}
            getRowId={(row) => row._id} // 👈 use MongoDB _id
            onRowClick={(params) => navigate(`/employDetail/${params.row._id}`)}
            disableSelectionOnClick
            disableColumnMenu
            hideFooter
            loading={loading}
            components={{
              LoadingOverlay: LinearProgress,
            }}
            sx={{
              border: "none",
              "& .MuiDataGrid-columnHeaders": {
                backgroundColor: "#f1f5f9",
                fontWeight: "bold",
                fontSize: "0.95rem",
              },
              "& .MuiDataGrid-row:hover": {
                backgroundColor: "#f9fafb",
              },
            }}
          />
        </Box>
      </Paper>
    </Box>
  );
}
