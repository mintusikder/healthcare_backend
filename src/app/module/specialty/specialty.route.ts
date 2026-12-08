
import { Router } from "express";
import { SpecialtyController } from "./specialty.controller";

const router = Router();

// Create Specialty
router.post("/", SpecialtyController.createSpecialty);

// Get All Specialties
router.get("/", SpecialtyController.getAllSpecialties);

// Get Specialty By Slug
router.get("/slug/:slug", SpecialtyController.getSpecialtyBySlug);

// Get Single Specialty
router.get("/:id", SpecialtyController.getSingleSpecialty);

// Update Specialty
router.patch("/:id", SpecialtyController.updateSpecialty);

// Delete Specialty
router.delete("/:id", SpecialtyController.deleteSpecialty);

export const SpecialtyRoutes = router;
