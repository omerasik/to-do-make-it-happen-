import Category from "../../models/Category.js";

/**
 * Get a single category
 */
export const show = async (req, res, next) => {
  const id = req.params.id;
  const category = await Category.query()
    .findById(id)
    .withGraphFetched("tasks");

  if (!category) {
    return res.status(404).json({ message: "Category not found." });
  }

  return res.json(category);
};

/**
 * Get all categories
 */
export const index = async (req, res, next) => {
  const categories = await Category.query().withGraphFetched("tasks");
  return res.json(categories);
};

/**
 * Create a new category
 */
export const store = async (req, res, next) => {
  try {
    // get name from request body
    const { name } = req.body;

    // check if record does not already exist
    const categoryExists = await Category.query().findOne({ name });
    if (categoryExists) {
      return res.status(400).json({ message: "Category already exists." });
    }

    // create a new category
    const category = await Category.query().insert({ name });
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
    // step 1: validate if name is present in the request body
    if (!name) {
      res.status(400).json({
        message: "id and name are required",
      });
      return;
    }

    // step 2: check if the category with id exists
    const category = await Category.query().findById(id);
    if (!category) {
      res.status(404).json({
        message: "Category not found",
      });
      return;
    }

    // step 3: check if no other category with the same name exists
    const existingCategory = await Category.query().where("name", name).first();
    if (existingCategory && existingCategory.id !== Number(id)) {
      res.status(400).json({
        message: "Category with the same name already exists",
      });
      return;
    }

    // step 4: update the category with id
    const updatedCategory = await Category.query().patchAndFetchById(id, {
      name,
    });

    // step 5: return the updated category
    res.json({
      message: "Category has been updated",
      category: updatedCategory,
    });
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

    // check if record exists
    const categoryExists = await Category.query().findById(id);
    if (!categoryExists) {
      return res.status(404).json({ message: "Category not found." });
    }

    await Category.query().deleteById(id);
    res.json({ message: "Category deleted successfully." });
  } catch (e) {
    res.status(500).json({ message: "Something went wrong." });
  }
};
