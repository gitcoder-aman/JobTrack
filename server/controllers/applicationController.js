const mongoose = require("mongoose");
const Application = require("../models/Application");

const applicationFields = [
  "companyName",
  "jobTitle",
  "location",
  "status",
  "appliedDate",
  "jobLink",
  "notes",
];

const sendError = (res, status, message) =>
  res.status(status).json({ success: false, message });

const getApplicationData = (body) =>
  Object.fromEntries(
    applicationFields
      .filter((field) => Object.hasOwn(body, field))
      .map((field) => [field, body[field]]),
  );

const isValidBody = (body) =>
  body !== null && typeof body === "object" && !Array.isArray(body);

const hasValidRequiredFields = (data, { requireAll = false } = {}) =>
  ["companyName", "jobTitle"].every(
    (field) =>
      (!requireAll && !Object.hasOwn(data, field)) ||
      (typeof data[field] === "string" && data[field].trim().length > 0),
  );

const isValidId = (id) => mongoose.isObjectIdOrHexString(id);

const handleDatabaseError = (res, error) => {
  if (error.name === "ValidationError" || error.name === "CastError") {
    return sendError(res, 400, "Invalid application data.");
  }

  return sendError(res, 500, "An unexpected error occurred.");
};

const createApplication = async (req, res) => {
  if (!isValidBody(req.body)) {
    return sendError(res, 400, "Request body must be a JSON object.");
  }

  const applicationData = getApplicationData(req.body);
  if (!hasValidRequiredFields(applicationData, { requireAll: true })) {
    return sendError(res, 400, "Company name and job title are required.");
  }

  try {
    const application = await Application.create(applicationData);
    return res.status(201).json({
      success: true,
      message: "Application created successfully.",
      data: application,
    });
  } catch (error) {
    return handleDatabaseError(res, error);
  }
};

const getApplications = async (_req, res) => {
  try {
    const applications = await Application.find();
    return res.status(200).json({
      success: true,
      message: "Applications retrieved successfully.",
      data: applications,
    });
  } catch (error) {
    return handleDatabaseError(res, error);
  }
};

const getApplicationById = async (req, res) => {
  if (!isValidId(req.params.id)) {
    return sendError(res, 400, "Invalid application ID.");
  }

  try {
    const application = await Application.findById(req.params.id);
    if (!application) {
      return sendError(res, 404, "Application not found.");
    }

    return res.status(200).json({
      success: true,
      message: "Application retrieved successfully.",
      data: application,
    });
  } catch (error) {
    return handleDatabaseError(res, error);
  }
};

const updateApplication = async (req, res) => {
  if (!isValidId(req.params.id)) {
    return sendError(res, 400, "Invalid application ID.");
  }
  if (!isValidBody(req.body)) {
    return sendError(res, 400, "Request body must be a JSON object.");
  }

  const applicationData = getApplicationData(req.body);
  if (Object.keys(applicationData).length === 0) {
    return sendError(res, 400, "Provide at least one valid application field.");
  }
  if (!hasValidRequiredFields(applicationData)) {
    return sendError(res, 400, "Company name and job title cannot be empty.");
  }

  try {
    const application = await Application.findByIdAndUpdate(
      req.params.id,
      { $set: applicationData },
      { new: true, runValidators: true },
    );
    if (!application) {
      return sendError(res, 404, "Application not found.");
    }

    return res.status(200).json({
      success: true,
      message: "Application updated successfully.",
      data: application,
    });
  } catch (error) {
    return handleDatabaseError(res, error);
  }
};

const deleteApplication = async (req, res) => {
  if (!isValidId(req.params.id)) {
    return sendError(res, 400, "Invalid application ID.");
  }

  try {
    const application = await Application.findByIdAndDelete(req.params.id);
    if (!application) {
      return sendError(res, 404, "Application not found.");
    }

    return res.status(200).json({
      success: true,
      message: "Application deleted successfully.",
      data: application,
    });
  } catch (error) {
    return handleDatabaseError(res, error);
  }
};

module.exports = {
  createApplication,
  getApplications,
  getApplicationById,
  updateApplication,
  deleteApplication,
};
