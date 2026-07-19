const asyncHandler = require("../utils/asyncHandler");
const projectService = require("../services/project.service");

const ApiResponse = require("../utils/apiResponse");

const getProjects = asyncHandler(async (req, res) => {
  const projects = await projectService.getAllProjects();

  res.status(200).json({
    success: true,
    data: projects,
  });
});

const createProject = asyncHandler(async (req, res) => {
  const project = await projectService.createProject(req.body);

  res
    .status(201)
    .json(new ApiResponse(201, "Project created successfully.", project));
});

const getProject = asyncHandler(async (req, res) => {
  const id = Number(req.params.id);

  const project = await projectService.getProjectById(id);

  res
    .status(200)
    .json(new ApiResponse(200, "Project fetched successfully.", project));
});

const updateProject = asyncHandler(async (req, res) => {
  const id = Number(req.params.id);

  const project = await projectService.updateProject(id, req.body);

  res
    .status(200)
    .json(new ApiResponse(200, "Project updated successfully.", project));
});

const deleteProject = asyncHandler(async (req, res) => {
  const id = Number(req.params.id);

  await projectService.deleteProject(id);

  res.status(200).json(new ApiResponse(200, "Project deleted successfully."));
});

module.exports = {
  getProjects,
  createProject,
  getProject,
  updateProject,
  deleteProject,
};
