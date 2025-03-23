import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const jwtAuth = async (req, res, next) => {
  const token = req.cookies.token;
  if (!token) {
    return res.redirect("/login");
  }

  try {
    const userPayload = jwt.verify(token, process.env.TOKEN_SALT);
    const user = await User.query().findById(userPayload.userId);
    if (!user) {
      res.clearCookie("token");
      return res.redirect("/login");
    }

    // user info naar request
    req.user = user;
    next();
  } catch (e) {
    res.clearCookie("token");
    return res.redirect("/login");
  }
};