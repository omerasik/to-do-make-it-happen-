import Task from "../../models/Task.js";

/**
 * Get a single task
 */
export const show = async (req, res, next) => {
  const id = req.params.id;
  const task = await Task.query().findById(id).withGraphFetched("category");

  if (!task) {
    return res.status(404).json({ message: "Task not found." });
  }

  return res.json(task);
};

/**
 * Get all tasks
 */
export const index = async (req, res, next) => {
  const tasks = await Task.query().withGraphFetched("category");
  return res.json(tasks);
};

/**
 * Create a new task
 */
export const store = async (req, res, next) => {
  try {
    // get name, done and category_id from request body
    const { name, done, category_id } = req.body;

    // check if record does not already exist
    const taskExists = await Task.query().findOne({ name });
    if (taskExists) {
      return res.status(400).json({ message: "Task already exists." });
    }

    // create a new task
    const task = await Task.query().insert({ name, done, category_id });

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
    // step 1: validate if name is provided (name is required)
    if (!name) {
      res.status(400).json({
        message: "Task name is required",
      });
      return;
    }

    // step 2: check if the task with id exists
    const task = await Task.query().findById(id);
    if (!task) {
      res.status(404).json({
        message: "Task not found",
      });
      return;
    }

    // step 3: check if no other task with the same name exists
    const existingTask = await Task.query().where("name", name).first();
    if (existingTask && existingTask.id !== Number(id)) {
      res.status(400).json({
        message: "Task with the same name already exists",
      });
      return;
    }

    // step 4: update the task with id
    const updatedTask = await Task.query().patchAndFetchById(id, {
      name,
      done,
      category_id,
    });

    // step 5: return the updated task
    res.json({
      message: "Task has been updated",
      task: updatedTask,
    });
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

    // check if record exists
    const taskExists = await Task.query().findById(id);
    if (!taskExists) {
      return res.status(404).json({ message: "Task not found." });
    }

    await Task.query().deleteById(id);
    res.json({ message: "Task deleted successfully." });
  } catch (e) {
    res.status(500).json({ message: "Something went wrong." });
  }
};
