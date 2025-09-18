// Documents.jsx
// This component renders the Documents Upload section with Bootstrap-style validation.
// Each file input is required and shows invalid-feedback if not uploaded.

import { Typography, Grid, Button } from "@mui/material";

export default function Documents({ setFormData, formData, submitted }) {
  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: e.target.multiple ? files : files[0],
    }));
  };

  return (
    <>
      {/* 4. Documents Upload */}
      <Typography variant="h6" sx={{ mt: 3, mb: 1, fontWeight: 600 }}>
        4. Documents Upload
      </Typography>
      <Grid container spacing={2}>
        {/* CNIC Copy */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Button
            variant="outlined"
            component="label"
            fullWidth
            className={
              submitted && !formData?.cnicCopy ? "is-invalid" : "is-valid"
            }
          >
            Upload CNIC Copy
            <input
              type="file"
              hidden
              name="cnicCopy"
              onChange={handleFileChange}
              required
            />
          </Button>
          {!formData?.cnicCopy && (
            <div className="invalid-feedback">CNIC copy is required.</div>
          )}
        </Grid>

        {/* Educational Certificates */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Button
            variant="outlined"
            component="label"
            fullWidth
            className={
              submitted && !formData?.educationDocs ? "is-invalid" : "is-valid"
            }
          >
            Upload Educational Certificates
            <input
              type="file"
              hidden
              multiple
              name="educationDocs"
              onChange={handleFileChange}
              required
            />
          </Button>
          {!formData?.educationDocs && (
            <div className="invalid-feedback">
              Educational certificates are required.
            </div>
          )}
        </Grid>

        {/* Experience Certificates */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Button
            variant="outlined"
            component="label"
            fullWidth
            className={
              submitted && !formData?.experienceDocs ? "is-invalid" : "is-valid"
            }
          >
            Upload Experience Certificates
            <input
              type="file"
              hidden
              multiple
              name="experienceDocs"
              onChange={handleFileChange}
              required
            />
          </Button>
          {!formData?.experienceDocs && (
            <div className="invalid-feedback">
              Experience certificates are required.
            </div>
          )}
        </Grid>

        {/* Recent Photograph */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Button
            variant="outlined"
            component="label"
            fullWidth
            className={
              submitted && !formData?.photo ? "is-invalid" : "is-valid"
            }
          >
            Upload Recent Photograph
            <input
              type="file"
              hidden
              name="photo"
              onChange={handleFileChange}
              required
            />
          </Button>
          {!formData?.photo && (
            <div className="invalid-feedback">
              Recent photograph is required.
            </div>
          )}
        </Grid>
      </Grid>
    </>
  );
}
