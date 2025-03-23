import express from "express";
import expressLayouts from "express-ejs-layouts";
import path from "path";
import * as pages from "./controllers/PageController.js";
import cookieParser from "cookie-parser"

// API Controllers
import * as TaskAPI from "./controllers/api/TaskController.js";
import * as CategoryAPI from "./controllers/api/CategoryController.js";

// Contact 

import contactValidation from "./middleware/contactValidation.js";
import { contact, postContact } from "./controllers/ContactController.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// EJS & Layout
app.use(expressLayouts);
app.set("view engine", "ejs");
app.set("layout", "layouts/main");
app.set("views", path.resolve("src", "views"));

// public
app.use(express.static("public"));

// route
app.get("/", pages.home);
app.get("/login", pages.login);

// API routes - Tasks
app.get("/api/tasks", TaskAPI.index);
app.get("/api/tasks/:id", TaskAPI.show);
app.post("/api/tasks", TaskAPI.store);
app.put("/api/tasks/:id", TaskAPI.update);
app.delete("/api/tasks/:id", TaskAPI.destroy);

// API routes - Categories
app.get("/api/categories", CategoryAPI.index);
app.get("/api/categories/:id", CategoryAPI.show);
app.post("/api/categories", CategoryAPI.store);
app.put("/api/categories/:id", CategoryAPI.update);
app.delete("/api/categories/:id", CategoryAPI.destroy);

// Contact routes 
app.get("/contact", contact);
app.post("/contact", contactValidation, postContact, contact);


// error
app.use((req, res) => {
  res.status(404).render("errors/404", { layout: "layouts/error" });
});

// server start
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
