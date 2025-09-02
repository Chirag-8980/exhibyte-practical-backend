import express from "express";
import { asyncErrorHandler } from "../utils/index.js";
import { taskValidation } from "../validation/taskValidation.js";
import Task from "../models/taskModel.js";
const router = express.Router();

router.post(
  "/",
  taskValidation,
  asyncErrorHandler(async (req, res) => {
    const task = new Task(req.body);
    await task.save();
    res.status(201).json({
      status: true,
      message: "Task created success",
      data: task,
    });
  })
);

router.get(
  "/",
  asyncErrorHandler(async (req, res) => {
    const tasks = await Task.find();
    res.json({
      status: true,
      message: "Tasks retrieved successfully",
      data: tasks,
    });
  })
);

router.put(
  "/:id",
  asyncErrorHandler(async (req, res) => {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    if (!task) {
      return res.status(400).json({
        status: false,
        message: "Task not found",
      });
    }
    res.json({
      status: true,
      message: "Task updated successfully",
      data: task,
    });
  })
);

router.delete(
  "/:id",
  asyncErrorHandler(async (req, res) => {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) {
      return res.status(400).json({
        status: false,
        message: "Task not found",
      });
    }
    res.json({
      status: true,
      message: "Task deleted successfully",
    });
  })
);

router.patch(
  "/updateStatus",
  asyncErrorHandler(async (req, res) => {

    const task = await Task.findByIdAndUpdate(
      req.body.id,
      { status: req.body.status },
      { new: true }
    );
    if (!task) {
      return res.status(400).json({
        status: false,
        message: "Task not found",
      });
    }
    res.json({
      status: true,
      message: "Task Updated successfully",
      data: task,
    });
  })
);

export default router;
