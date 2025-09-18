import express from "express";
import wrapAsync from "../utils/wrapAsync.js";
import { allEmploy, employDetail, newEmploy } from "../controllers/Employ.js";
import upload from "../middleware/multer.js"; // <-- import middleware
const router = express.Router();

router.post(
  "/newEmploy",
  upload.fields([
    { name: "photo", maxCount: 1 },
    { name: "cnicCopy", maxCount: 1 },
    { name: "educationDocs", maxCount: 5 },
    { name: "experienceDocs", maxCount: 5 },
  ]),
  wrapAsync(newEmploy)
);
router.get("/allEmploy", wrapAsync(allEmploy));
router.get("/employDetail/:id", wrapAsync(employDetail));

export default router;
