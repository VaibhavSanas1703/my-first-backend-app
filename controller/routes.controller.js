// Import Require Packages
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken';

// Import Files and Folders
import User from '../models/user.model.js';

// Routes Controller functions and Variables
// ?GET ROUTES
export function getHomePage(req, res) {
    if(req.cookies.authToken){
        const user = jwt.verify(req.cookies?.authToken, process.env.JWT_SECRET)
        return res.render("pages/home", {
            title: "Home",
            user: user,
            css: "home"
        });
    }
    res.render("pages/home", {
        title: "Home",
        css: "home"
    });
}

export function getCreateAccountPage(req, res) {
    res.render("pages/register", {
        title: "Register Account",
        css: "register"
    });
}

export function getLoginAccountPage(req, res) {
    res.render("pages/login", {
        title: "Login Account",
        css: "login"
    });
}

export function getAboutPage(req, res){
     res.render("pages/about", {
         title: "About",
         css: null,
         user: req.user
     });
}

export function getUserLogout(req, res){
    return res.clearCookie("authToken").redirect("/")
}
// ? POST ROUTES

function generateToken(payload){
    const token = jwt.sign(
       payload,
        process.env.JWT_SECRET
    );
    return token
}

export async function userCreateAccount(req, res){
    const { username, email, password } = req.body
    try{
        const user = await User.findOne({ email })
        if(user) return res.redirect("/user/auth/login/account")

        const hashed = await bcrypt.hash(password, 10)
        await User.create({
            username,
            email,
            password: hashed
        })
        res.redirect("/user/auth/login/account")
    }
    catch(err){
        console.log(err)
    }
}

export async function userLoginAccount(req, res) {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if (!user) return res.redirect("/user/auth/register/account");

        const compare = await bcrypt.compare(password, user.password);
        if(!compare) return res.redirect("/user/auth/login/account")

        const token = generateToken({ username: user.username, id: user._id })
        res.cookie("authToken", token, { maxAge: 60000, httpOnly: true }).redirect("/");
    } catch (err) {
        console.log(err);
    }
}