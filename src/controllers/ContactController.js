import { validationResult } from "express-validator";

export const contact = (req, res) => {
  const inputs = [
    {
      name: "fullname",
      label: "Volledige naam",
      type: "text",
      value: req.body?.fullname || "",
      err: req.formErrorFields?.fullname || ""
    },
    {
      name: "email",
      label: "E-mail",
      type: "text",
      value: req.body?.email || "",
      err: req.formErrorFields?.email || ""
    },
    {
      name: "message",
      label: "Bericht",
      type: "textarea",
      value: req.body?.message || "",
      err: req.formErrorFields?.message || ""
    }
  ];

  const flash = req.flash || {};

  // render
  res.render("pages/contact", { inputs, flash, layout: "layouts/contact" });
};

export const postContact = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    req.formErrorFields = {};
    errors.array().forEach((error) => {
      req.formErrorFields[error.param] = error.msg;
    });
    req.flash = { type: "danger", message: "niet verzonden" };
    return next();
  }
  

  req.flash = { type: "success", message: "verzonden" };
  req.body = {};
  return next();
};
