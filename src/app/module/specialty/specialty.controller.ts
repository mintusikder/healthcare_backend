
import { Request, Response } from "express";
import { SpecialtyService } from "./specialty.service";

const getErrorMessage = (error: unknown, fallback: string) =>
  error instanceof Error ? error.message : fallback;

const createSpecialty = async (req: Request, res: Response) => {
  try {
    const result = await SpecialtyService.createSpecialty(req.body);

    res.status(201).json({
      success: true,
      message: "Specialty created successfully",
      data: result,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: getErrorMessage(error, "Failed to create specialty"),
    });
  }
};

// Get All Specialties
const getAllSpecialties = async (req: Request, res: Response) => {
  try {
    const searchTerm = req.query.searchTerm as string | undefined;

    const isActiveQuery = req.query.isActive;
    const isActive =
      isActiveQuery === "true"
        ? true
        : isActiveQuery === "false"
          ? false
          : undefined;

    const result = await SpecialtyService.getAllSpecialties({
      searchTerm,
      isActive,
    });

    res.status(200).json({
      success: true,
      message: "Specialties retrieved successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: getErrorMessage(error, "Failed to retrieve specialties"),
    });
  }
};

// Get Single Specialty
const getSingleSpecialty = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    const { id } = req.params;

    const result = await SpecialtyService.getSingleSpecialty(id);

    res.status(200).json({
      success: true,
      message: "Specialty retrieved successfully",
      data: result,
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: getErrorMessage(error, "Specialty not found"),
    });
  }
};

// Get Specialty By Slug
const getSpecialtyBySlug = async (
  req: Request<{ slug: string }>,
  res: Response
) => {
  try {
    const { slug } = req.params;

    const result = await SpecialtyService.getSpecialtyBySlug(slug);

    res.status(200).json({
      success: true,
      message: "Specialty retrieved successfully",
      data: result,
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: getErrorMessage(error, "Specialty not found"),
    });
  }
};

// Update Specialty
const updateSpecialty = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    const { id } = req.params;

    const result = await SpecialtyService.updateSpecialty(id, req.body);

    res.status(200).json({
      success: true,
      message: "Specialty updated successfully",
      data: result,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: getErrorMessage(error, "Failed to update specialty"),
    });
  }
};

// Delete Specialty
const deleteSpecialty = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    const { id } = req.params;

    const result = await SpecialtyService.deleteSpecialty(id);

    res.status(200).json({
      success: true,
      message: "Specialty deleted successfully",
      data: result,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: getErrorMessage(error, "Failed to delete specialty"),
    });
  }
};

export const SpecialtyController = {
  createSpecialty,
  getAllSpecialties,
  getSingleSpecialty,
  getSpecialtyBySlug,
  updateSpecialty,
  deleteSpecialty,
};
