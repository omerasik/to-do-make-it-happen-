import { tasks } from "../data/data.js";

export const home = (req, res) => {
    res.render("pages/index", {
        title: "Home",
        tasks
    });
};

export const login = (req, res) => {
    res.render("pages/login", {
        title: "Login Page"
    });
};
