import express from "express";
import expressLayouts from "express-ejs-layouts";
import path from "path";
import * as pages from "./controllers/PageController.js";


const app = express();

app.use(expressLayouts);
app.set("view engine", "ejs");
app.set("layout", "layouts/main");
app.set("views", path.resolve("src", "views"));


// public
app.use(express.static("public"));

// route
app.get("/", pages.home);
app.get("/login", pages.login);

// error
app.use((req, res) => {
  res.status(404).render("errors/404", { layout: "layouts/error" });
});

// server start
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
