import Category from "../../models/Category.js";

/**
 * Get a single category
 */
export const show = async (req, res, next) => {
  const id = req.params.id;
  const category = await Category.query()
    .findById(id)
    .withGraphFetched("tasks");

  if (!category || category.user_id !== req.user.id) {
    return res.status(404).json({ message: "Category not found." });
  }

  return res.json(category);
};

/**
 * Get all categories
 */
export const index = async (req, res, next) => {
  const categories = await Category.query()
    .where("user_id", req.user.id)
    .withGraphFetched("tasks");
  return res.json(categories);
};

/**
 * Create a new category
 */
export const store = async (req, res, next) => {
  try {
    const { name } = req.body;
    const categoryExists = await Category.query().findOne({ name, user_id: req.user.id });
    if (categoryExists) {
      return res.status(400).json({ message: "Category already exists." });
    }
    const category = await Category.query().insert({ name, user_id: req.user.id });
    res.json({ message: "Category created successfully.", category });
  } catch (e) {
    res.status(500).json({ message: "Something went wrong." });
  }
};

/**
 * Update a category
 */
export const update = async (req, res, next) => {
  const { id } = req.params;
  const { name } = req.body;
  try {
    if (!name) {
      res.status(400).json({ message: "id and name are required" });
      return;
    }
    const category = await Category.query().findById(id);
    if (!category || category.user_id !== req.user.id) {
      res.status(404).json({ message: "Category not found" });
      return;
    }
    const existingCategory = await Category.query().where({ name, user_id: req.user.id }).first();
    if (existingCategory && existingCategory.id !== Number(id)) {
      res.status(400).json({ message: "Category with the same name already exists" });
      return;
    }
    const updatedCategory = await Category.query().patchAndFetchById(id, { name });
    res.json({ message: "Category has been updated", category: updatedCategory });
  } catch (e) {
    res.status(500).json({ message: "Something went wrong." });
  }
};

/**
 * Delete a category
 */
export const destroy = async (req, res, next) => {
  try {
    const { id } = req.params;
    const categoryExists = await Category.query().findById(id);
    if (!categoryExists || categoryExists.user_id !== req.user.id) {
      return res.status(404).json({ message: "Category not found." });
    }
    await Category.query().deleteById(id);
    res.json({ message: "Category deleted successfully." });
  } catch (e) {
    res.status(500).json({ message: "Something went wrong." });
  }
};
