const User = require("../models/user.js");

module.exports.renderSignup = (req,res) => {
    res.render("./users/user_signup.ejs");
};

module.exports.signup = async (req,res)=>{
    try{
     let {username, email, password} = req.body;
     const newuser = new User({email, username});
     const user = await User.register(newuser, password);
     req.logIn(user, (err) => {
         if(err){
           return  next(err);
         }
         req.flash("success","welcome to TripNest");
         res.redirect("/listings");
     })
    } catch(e){
     req.flash("error",e.message);
     res.redirect("/users/user_signup.ejs")
    }
 };

module.exports.renderLogin = (req,res) => {
    res.render("./users/user_login.ejs");
};

module.exports.login = async(req, res) => {
    req.flash("success","successfully logged in");
    
    let redirectUrl =  res.locals.redirectUrl || "/listings"
    res.redirect(redirectUrl)
    
};

module.exports.logout = (req, res, next) => {
    req.logOut((err) => {
        if(err){
          return  next(err);
        }
        req.flash("success", "you are logged out");
        res.redirect("/listings");
    })
};