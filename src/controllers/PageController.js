// src/controllers/PageController.js
import Task from "../models/Task.js";
import Category from "../models/Category.js";

/**
 * Renders the homepage with tasks and categories.
 */
export const home = async (req, res) => {
  try {
    const tasks = await Task.query()
      .where("user_id", req.user.id)
      .withGraphFetched("category");
    const categories = await Category.query().where("user_id", req.user.id);
    res.render("pages/index", { tasks, categories, layout: "layouts/main" });
  } catch (error) {
    console.error(error);
    res.status(500).send("Something went wrong");
  }
};


/**
 * Renders the login page.
 */
export const login = (req, res) => {
  res.render("pages/login", { layout: "layouts/login" });
};
