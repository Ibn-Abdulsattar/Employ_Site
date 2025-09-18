import {
  Typography,
  Grid,
  TextField,
  MenuItem,
  InputLabel,
  Select,
  FormControl,
} from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers";

export default function Job({ setFormData, formData, submitted }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <>
      {/* 2. Job Details */}
      <Typography variant="h6" sx={{ mt: 3, mb: 1, fontWeight: 600 }}>
        2. Job Details
      </Typography>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 4 }}>
          <TextField
            label="Employee ID"
            name="employeeId"
            fullWidth
            value={formData.employeeId}
            onChange={handleChange}
            required
            className={
              submitted && !formData.employeeId ? "is-invalid" : "is-valid"
            }
          />
          {!formData.employeeId && (
            <div className="invalid-feedback">Employee ID is required.</div>
          )}
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <TextField
            label="Department"
            name="department"
            fullWidth
            value={formData.department}
            onChange={handleChange}
            required
            className={
              submitted && !formData.department ? "is-invalid" : "is-valid"
            }
          />
          {!formData.department && (
            <div className="invalid-feedback">Department is required.</div>
          )}
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <TextField
            label="Designation"
            name="designation"
            fullWidth
            value={formData.designation}
            onChange={handleChange}
            required
            className={
              submitted && !formData.designation ? "is-invalid" : "is-valid"
            }
          />
          {!formData.designation && (
            <div className="invalid-feedback">Designation is required.</div>
          )}
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <DatePicker
            label="Date of Joining"
            value={formData.joiningDate}
            onChange={(newValue) =>
              setFormData((prev) => ({
                ...prev,
                joiningDate: newValue,
              }))
            }
            slotProps={{
              textField: {
                fullWidth: true,
                required: true,
                className:
                  submitted && !formData.joiningDate
                    ? "is-invalid"
                    : "is-valid",
              },
            }}
          />
          {!formData.joiningDate && (
            <div className="invalid-feedback">Date of joining is required.</div>
          )}
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <FormControl fullWidth required>
            <InputLabel>Employment Type</InputLabel>
            <Select
              name="employmentType"
              value={formData.employmentType}
              onChange={handleChange}
              label="Employment Type"
              className={
                submitted && !formData.employmentType
                  ? "is-invalid"
                  : "is-valid"
              }
            >
              <MenuItem value="Full-time">Full-time</MenuItem>
              <MenuItem value="Part-time">Part-time</MenuItem>
            </Select>
          </FormControl>
          {!formData.employmentType && (
            <div className="invalid-feedback">Employment type is required.</div>
          )}
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <TextField
            label="Salary / Pay Scale"
            name="salary"
            fullWidth
            value={formData.salary}
            onChange={handleChange}
            required
            className={
              submitted && !formData.salary ? "is-invalid" : "is-valid"
            }
          />
          {!formData.salary && (
            <div className="invalid-feedback">Salary is required.</div>
          )}
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <TextField
            label="Work Location / Branch"
            name="branch"
            fullWidth
            value={formData.branch}
            onChange={handleChange}
            required
            className={
              submitted && !formData.branch ? "is-invalid" : "is-valid"
            }
          />
          {!formData.branch && (
            <div className="invalid-feedback">
              Work location / branch is required.
            </div>
          )}
        </Grid>
      </Grid>
    </>
  );
}
