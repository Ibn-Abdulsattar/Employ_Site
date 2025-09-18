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

export default function Personal({ setFormData, formData, submitted }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <>
      <Typography variant="h6" sx={{ mt: 2, mb: 1, fontWeight: 600 }}>
        1. Personal Information
      </Typography>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 6 }}>
          <TextField
            label="Full Name"
            name="fullName"
            fullWidth
            value={formData.fullName}
            onChange={handleChange}
            required
            className={
              submitted && !formData.fullName ? "is-invalid" : "is-valid"
            }
          />
          {!formData.fullName && (
            <div className="invalid-feedback">Full name is required.</div>
          )}
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <TextField
            label="Father’s Name"
            name="fatherName"
            fullWidth
            value={formData.fatherName}
            onChange={handleChange}
            required
            className={
              submitted && !formData.fatherName ? "is-invalid" : "is-valid"
            }
          />
          {!formData.fatherName && (
            <div className="invalid-feedback">Father’s name is required.</div>
          )}
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <DatePicker
            label="Date of Birth"
            value={formData.dob}
            onChange={(newValue) =>
              setFormData((prev) => ({ ...prev, dob: newValue }))
            }
            slotProps={{ textField: { fullWidth: true } }}
            required
            className={submitted && !formData.dob ? "is-invalid" : "is-valid"}
          />
          {!formData.dob && (
            <div className="invalid-feedback">Date of birth is required.</div>
          )}
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <FormControl fullWidth>
            <InputLabel>Gender</InputLabel>
            <Select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              label="Gender"
              required
              className={
                submitted && !formData.gender ? "is-invalid" : "is-valid"
              }
            >
              <MenuItem value="Male">Male</MenuItem>
              <MenuItem value="Female">Female</MenuItem>
              <MenuItem value="Other">Other</MenuItem>
            </Select>
          </FormControl>
          {!formData.gender && (
            <div className="invalid-feedback">Please select gender.</div>
          )}
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <TextField
            label="CNIC"
            name="cnic"
            fullWidth
            value={formData.cnic}
            onChange={handleChange}
            required
            className={submitted && !formData.cnic ? "is-invalid" : "is-valid"}
          />
          {!formData.cnic && (
            <div className="invalid-feedback">CNIC is required.</div>
          )}
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <TextField
            label="Contact Number"
            name="contact"
            fullWidth
            value={formData.contact}
            onChange={handleChange}
            required
            className={
              submitted && !formData.contact ? "is-invalid" : "is-valid"
            }
          />
          {!formData.contact && (
            <div className="invalid-feedback">Contact number is required.</div>
          )}
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <TextField
            label="Email Address"
            name="email"
            type="email"
            fullWidth
            value={formData.email}
            onChange={handleChange}
            required
            className={submitted && !formData.email ? "is-invalid" : "is-valid"}
          />
          {!formData.email && (
            <div className="invalid-feedback">Email is required.</div>
          )}
        </Grid>

        <Grid size={{ xs: 12 }}>
          <TextField
            label="Permanent Address"
            name="permanentAddress"
            fullWidth
            multiline
            rows={2}
            value={formData.permanentAddress}
            onChange={handleChange}
            required
            className={
              submitted && !formData.permanentAddress
                ? "is-invalid"
                : "is-valid"
            }
          />
          {!formData.permanentAddress && (
            <div className="invalid-feedback">
              Permanent address is required.
            </div>
          )}
        </Grid>

        <Grid size={{ xs: 12 }}>
          <TextField
            label="Current Address"
            name="currentAddress"
            fullWidth
            multiline
            rows={2}
            value={formData.currentAddress}
            onChange={handleChange}
            required
            className={
              submitted && !formData.currentAddress ? "is-invalid" : "is-valid"
            }
          />
          {!formData.currentAddress && (
            <div className="invalid-feedback">Current address is required.</div>
          )}
        </Grid>
      </Grid>
    </>
  );
}
