
import { Request, Response } from "express";
import { SpecialtyService } from "./specialty.service";
import asyncHandler from "../../../middlewares/asyncHandler";
import sendResponse from "../../../utils/sendResponse";

const getRequiredParam = (
  value: string | string[] | undefined,
  name: string
) => {
  if (typeof value !== "string") {
    throw new Error(`Invalid ${name}`);
  }

  return value;
};

// Create Specialty
const createSpecialty = asyncHandler(async (req, res) => {
  const result = await SpecialtyService.createSpecialty(req.body);

  sendResponse(res, 201, result, "Specialty created successfully");
});

// Get All Specialties
const getAllSpecialties = asyncHandler(async (req, res) => {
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

  sendResponse(res, 200, result, "Specialties retrieved successfully");
});

// Get Single Specialty
const getSingleSpecialty = asyncHandler(async (req, res) => {
  const id = getRequiredParam(req.params.id, "specialty id");

  const result = await SpecialtyService.getSingleSpecialty(id);

  sendResponse(res, 200, result, "Specialty retrieved successfully");
});

// Get Specialty By Slug
const getSpecialtyBySlug = asyncHandler(async (req, res) => {
  const slug = getRequiredParam(req.params.slug, "specialty slug");

  const result = await SpecialtyService.getSpecialtyBySlug(slug);

  sendResponse(res, 200, result, "Specialty retrieved successfully");
});

// Update Specialty
const updateSpecialty = asyncHandler(async (req, res) => {
  const id = getRequiredParam(req.params.id, "specialty id");

  const result = await SpecialtyService.updateSpecialty(id, req.body);

  sendResponse(res, 200, result, "Specialty updated successfully");
});

// Delete Specialty
const deleteSpecialty = asyncHandler(async (req, res) => {
  const id = getRequiredParam(req.params.id, "specialty id");

  const result = await SpecialtyService.deleteSpecialty(id);

  sendResponse(res, 200, result, "Specialty deleted successfully");
});

export const SpecialtyController = {
  createSpecialty,
  getAllSpecialties,
  getSingleSpecialty,
  getSpecialtyBySlug,
  updateSpecialty,
  deleteSpecialty,
};
