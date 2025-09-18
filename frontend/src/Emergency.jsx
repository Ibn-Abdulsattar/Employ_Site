import { Typography, Grid, TextField } from "@mui/material";

export default function Emergency({ setFormData, formData, submitted }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <>
      {/* 3. Emergency Contact */}
      <Typography variant="h6" sx={{ mt: 3, mb: 1, fontWeight: 600 }}>
        3. Emergency Contact
      </Typography>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 4 }}>
          <TextField
            label="Name"
            name="emergencyName"
            fullWidth
            value={formData.emergencyName}
            onChange={handleChange}
            required
            className={
              submitted && !formData.emergencyName ? "is-invalid" : "is-valid"
            }
          />
          {!formData.emergencyName && (
            <div className="invalid-feedback">
              Emergency contact name is required.
            </div>
          )}
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <TextField
            label="Relation"
            name="emergencyRelation"
            fullWidth
            value={formData.emergencyRelation}
            onChange={handleChange}
            required
            className={
              submitted && !formData.emergencyRelation
                ? "is-invalid"
                : "is-valid"
            }
          />
          {!formData.emergencyRelation && (
            <div className="invalid-feedback">Relation is required.</div>
          )}
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <TextField
            label="Phone Number"
            name="emergencyPhone"
            fullWidth
            value={formData.emergencyPhone}
            onChange={handleChange}
            required
            className={
              submitted && !formData.emergencyPhone ? "is-invalid" : "is-valid"
            }
          />
          {!formData.emergencyPhone && (
            <div className="invalid-feedback">Phone number is required.</div>
          )}
        </Grid>
      </Grid>
    </>
  );
}
