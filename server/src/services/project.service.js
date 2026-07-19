const prisma = require("../config/prisma");
const ApiError = require("../utils/apiError");

const getAllProjects = async () => {
  return await prisma.project.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });
};

const createProject = async (projectData) => {
  return await prisma.project.create({
    data: projectData,
  });
};

const getProjectById = async (id) => {
  const project = await prisma.project.findUnique({
    where: {
      id,
    },
  });

  if (!project) {
    throw new ApiError(404, "Project not found.");
  }

  return project;
};

const updateProject = async (id, projectData) => {
  await getProjectById(id);

  return prisma.project.update({
    where: {
      id,
    },
    data: projectData,
  });
};

const deleteProject = async (id) => {
  await getProjectById(id);

  await prisma.project.delete({
    where: {
      id,
    },
  });
};

module.exports = {
  getAllProjects,
  createProject,
  getProjectById,
  updateProject,
  deleteProject,
};
