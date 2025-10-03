import { catchAsync } from "../utils/error.js";
import { updateUserSalaryTabAccessed, updateUserGoalsTabAccessed, updateUserRoadmapTabAccessed } from "../services/emailnotification.service.js";

export const updateSalaryTabLastAccessed = catchAsync(async (req, res) => {
  const userId = req.user.id;

  await updateUserSalaryTabAccessed(userId);

  res.status(200).json({
    success: true,
    message: "Salary tab last accessed updated successfully",
  });
});

export const updateGoalsTabLastAccessed = catchAsync(async (req, res) => {
  const userId = req.user.id;

  await updateUserGoalsTabAccessed(userId);

  res.status(200).json({
    success: true,
    message: "Goals tab last accessed updated successfully",
  });
});

export const updateRoadmapTabLastAccessed = catchAsync(async (req, res) => {
  const userId = req.user.id;

  await updateUserRoadmapTabAccessed(userId);

  res.status(200).json({
    success: true,
    message: "Roadmap tab last accessed updated successfully",
  });
});
