const express = require("express");
const router = express.Router();
const User = require("../models/user.js")
const wrapAsync = require("../utils/wrapAsync.js");
const expressError = require("../utils/expressError.js");
const passport = require("passport");
const { saveRedirecturl } = require("../middleware.js");
const usersController = require("../controllers/users.js");

// sign up
router.route("/user_signup")
.get(usersController.renderSignup)
.post(wrapAsync(usersController.signup))

//user login
router.route("/user_login")
.get(usersController.renderLogin)
.post(saveRedirecturl, passport.authenticate("local", {failureRedirect: "/user/user_login", failureFlash: true}),usersController.login)

//user logout
router.get("/user_logout", usersController.logout);

module.exports = router;