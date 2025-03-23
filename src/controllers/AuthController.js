import { validationResult } from "express-validator";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import Role from "../models/Role.js";

// get register
export const register = async (req, res) => {
  const inputs = [
    {
      name: "firstname",
      label: "Voornaam",
      type: "text",
      value: req.body?.firstname || "",
      err: req.formErrorFields?.firstname || "",
    },
    {
      name: "lastname",
      label: "Achternaam",
      type: "text",
      value: req.body?.lastname || "",
      err: req.formErrorFields?.lastname || "",
    },
    {
      name: "email",
      label: "E-mail",
      type: "text",
      value: req.body?.email || "",
      err: req.formErrorFields?.email || "",
    },
    {
      name: "password",
      label: "Password",
      type: "password",
      value: "",
      err: req.formErrorFields?.password || "",
    },
  ];

  const roles = await Role.query();

  const flash = req.flash || {};
  const formErrorFields = req.formErrorFields || {};

  res.render("pages/register", {
    layout: "layouts/login",
    inputs,
    roles,
    flash,
    formErrorFields,
  });
};

// post register
export const postRegister = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      req.formErrorFields = {};
      errors.array().forEach((error) => {
        req.formErrorFields[error.path] = error.msg;
      });
      req.flash = {
        type: "danger",
        message: "Er zijn fouten opgetreden",
      };
      return next();
    }

    const { firstname, lastname, email, password, role } = req.body;

    const existingUser = await User.query().findOne({ email });
    const existingRole = await Role.query().findById(role);

    if (!existingRole) {
      req.flash = { type: "danger", message: "Deze rol bestaat niet." };
      req.formErrorFields = { role: "Deze rol bestaat niet." };
      return next();
    }

    if (existingUser) {
      req.flash = { type: "danger", message: "Dit e-mail adres is al in gebruik." };
      req.formErrorFields = { email: "Dit e-mail adres is al in gebruik." };
      return next();
    }

    const hashedPassword = bcrypt.hashSync(password, 10);

    await User.query().insert({
      firstname,
      lastname,
      email,
      password: hashedPassword,
      role_id: parseInt(role), // hier bewaart die de rol
    });

    res.redirect("/login");
  } catch (e) {
    next(e.message);
  }
};

// get login
export const login = (req, res) => {
  const flash = req.flash || {};
  res.render("pages/login", { layout: "layouts/login", flash });
};

// post login
export const postLogin = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.query().findOne({ email });

    if (!user) {
      req.flash = { type: "danger", message: "Gebruiker bestaat niet." };
      return res.redirect("/login");
    }

    const isPasswordCorrect = bcrypt.compareSync(password, user.password);
    if (!isPasswordCorrect) {
      req.flash = { type: "danger", message: "Wachtwoord is incorrect." };
      return res.redirect("/login");
    }

    const token = jwt.sign(
      { userId: user.id, email: user.email },
      process.env.TOKEN_SALT,
      { expiresIn: "1h" }
    );

    res.cookie("token", token, { httpOnly: true });
    res.redirect("/");
  } catch (error) {
    next(error.message);
  }
};

// log out 
export const logout = (req, res) => {
  res.clearCookie("token");
  res.redirect("/login");
};
