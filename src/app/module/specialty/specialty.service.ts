
import { prisma } from "../../lib/prisma";

const createSpecialty = async (payload: {
  name: string;
  slug: string;
  description?: string;
  icon?: string;
  image?: string;
  isActive?: boolean;
}) => {
  const existingSpecialty = await prisma.specialty.findFirst({
    where: {
      OR: [
        { name: payload.name },
        { slug: payload.slug },
      ],
    },
  });

  if (existingSpecialty) {
    throw new Error("Specialty already exists");
  }

  return prisma.specialty.create({
    data: {
      name: payload.name,
      slug: payload.slug,
      description: payload.description,
      icon: payload.icon,
      image: payload.image,
      isActive: payload.isActive ?? true,
    },
  });
};

// Get All Specialties
const getAllSpecialties = async (filters?: {
  searchTerm?: string;
  isActive?: boolean;
}) => {
  const { searchTerm, isActive } = filters || {};

  return prisma.specialty.findMany({
    where: {
      ...(typeof isActive === "boolean" && { isActive }),
      ...(searchTerm && {
        OR: [
          {
            name: {
              contains: searchTerm,
              mode: "insensitive",
            },
          },
          {
            slug: {
              contains: searchTerm,
              mode: "insensitive",
            },
          },
        ],
      }),
    },
    include: {
      _count: {
        select: {
          doctors: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};

// Get Single Specialty
const getSingleSpecialty = async (id: string) => {
  const specialty = await prisma.specialty.findUnique({
    where: { id },
    include: {
      doctors: {
        include: {
          doctor: true,
        },
      },
    },
  });

  if (!specialty) {
    throw new Error("Specialty not found");
  }

  return specialty;
};

// Get Specialty By Slug
const getSpecialtyBySlug = async (slug: string) => {
  const specialty = await prisma.specialty.findUnique({
    where: { slug },
    include: {
      _count: {
        select: {
          doctors: true,
        },
      },
    },
  });

  if (!specialty) {
    throw new Error("Specialty not found");
  }

  return specialty;
};

// Update Specialty
const updateSpecialty = async (
  id: string,
  payload: {
    name?: string;
    slug?: string;
    description?: string;
    icon?: string;
    image?: string;
    isActive?: boolean;
  }
) => {
  const existingSpecialty = await prisma.specialty.findUnique({
    where: { id },
  });

  if (!existingSpecialty) {
    throw new Error("Specialty not found");
  }

  const duplicate = await prisma.specialty.findFirst({
    where: {
      id: { not: id },
      OR: [
        ...(payload.name ? [{ name: payload.name }] : []),
        ...(payload.slug ? [{ slug: payload.slug }] : []),
      ],
    },
  });

  if (duplicate) {
    throw new Error("Specialty name or slug already exists");
  }

  return prisma.specialty.update({
    where: { id },
    data: payload,
  });
};

// Delete Specialty
const deleteSpecialty = async (id: string) => {
  const existingSpecialty = await prisma.specialty.findUnique({
    where: { id },
  });

  if (!existingSpecialty) {
    throw new Error("Specialty not found");
  }

  const doctorCount = await prisma.doctorSpecialty.count({
    where: { specialtyId: id },
  });

  if (doctorCount > 0) {
    throw new Error(
      "Cannot delete specialty because doctors are assigned to it"
    );
  }

  return prisma.specialty.delete({
    where: { id },
  });
};

export const SpecialtyService = {
  createSpecialty,
  getAllSpecialties,
  getSingleSpecialty,
  getSpecialtyBySlug,
  updateSpecialty,
  deleteSpecialty,
};
