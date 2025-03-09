import Task from "../models/Task.js";
import Category from "../models/Category.js";

/**
 * Renders the homepage with tasks and categories.
 */
export const home = async (req, res) => {
  try {
    const tasks = await Task.query().withGraphFetched("category");
    const categories = await Category.query();
    res.render("pages/index", {
      tasks,
      categories,
      selectedCategory: req.query.category || null,
    });
  } catch (error) {
    console.error(error);
    res.status(500).send("Something went wrong");
  }
};

/**
 * Renders a page based on category filtering.
 */
export const page = async (req, res) => {
  try {
    const categories = await Category.query();
    const tasks = await Task.query().where("category_id", req.params.categoryId);
    
    if (tasks.length === 0) {
      res.status(404).send("No tasks found for this category.");
      return;
    }
    
    res.render("pages/default", {
      tasks,
      categories,
      selectedCategory: req.params.categoryId,
    });
  } catch (error) {
    console.error(error);
    res.status(500).send("Something went wrong");
  }
};


/**
 * Renders the login page.
 */
export const login = (req, res) => {
  res.render("pages/login"); 
};
