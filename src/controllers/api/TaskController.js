import Task from "../../models/Task.js";

/**
 * Get a single task
 */
export const show = async (req, res, next) => {
  const id = req.params.id;
  const task = await Task.query().findById(id).withGraphFetched("category");

  if (!task || task.user_id !== req.user.id) {
    return res.status(404).json({ message: "Task not found." });
  }

  return res.json(task);
};

/**
 * Get all tasks
 */
export const index = async (req, res, next) => {
  const tasks = await Task.query()
    .where("user_id", req.user.id)
    .withGraphFetched("category");
  return res.json(tasks);
};

/**
 * Create a new task
 */
export const store = async (req, res, next) => {
  try {
    const { name, done, category_id } = req.body;
    const taskExists = await Task.query().findOne({ name, user_id: req.user.id });
    if (taskExists) {
      return res.status(400).json({ message: "Task already exists." });
    }
    const task = await Task.query().insert({ name, done, category_id, user_id: req.user.id });
    res.json({ message: "Task created successfully.", task });
  } catch (e) {
    res.status(500).json({ message: "Something went wrong." });
  }
};

/**
 * Update a task
 */
export const update = async (req, res, next) => {
  const { id } = req.params;
  const { name, done, category_id } = req.body;
  try {
    if (!name) {
      res.status(400).json({ message: "Task name is required" });
      return;
    }
    const task = await Task.query().findById(id);
    if (!task || task.user_id !== req.user.id) {
      res.status(404).json({ message: "Task not found" });
      return;
    }
    const existingTask = await Task.query().where({ name, user_id: req.user.id }).first();
    if (existingTask && existingTask.id !== Number(id)) {
      res.status(400).json({ message: "Task with the same name already exists" });
      return;
    }
    const updatedTask = await Task.query().patchAndFetchById(id, { name, done, category_id });
    res.json({ message: "Task has been updated", task: updatedTask });
  } catch (e) {
    res.status(500).json({ message: "Something went wrong." });
  }
};

/**
 * Delete a task
 */
export const destroy = async (req, res, next) => {
  try {
    const { id } = req.params;
    const taskExists = await Task.query().findById(id);
    if (!taskExists || taskExists.user_id !== req.user.id) {
      return res.status(404).json({ message: "Task not found." });
    }
    await Task.query().deleteById(id);
    res.json({ message: "Task deleted successfully." });
  } catch (e) {
    res.status(500).json({ message: "Something went wrong." });
  }
};
