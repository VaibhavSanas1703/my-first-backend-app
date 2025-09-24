import express from "express";
import {
    getHomePage,
    getAboutPage,
    getCreateAccountPage,
    getLoginAccountPage,
    userCreateAccount,
    userLoginAccount,
    getUserLogout,
} from "../controller/routes.controller.js";
import { isLoggedIn, checkUserAlreadyLoggedIn } from "../middlewares/middlewares.js";
const routes = express.Router();

// Routes Handler

// ? GET ROUTES
routes.get("/", getHomePage);
routes.get("/about", isLoggedIn, getAboutPage)
routes.get("/user/auth/register/account", checkUserAlreadyLoggedIn, getCreateAccountPage);
routes.get("/user/auth/login/account", checkUserAlreadyLoggedIn, getLoginAccountPage);
routes.get("/user/auth/logout", isLoggedIn, getUserLogout);

// ? POST ROUTES
routes.post("/user/auth/register/account",checkUserAlreadyLoggedIn, userCreateAccount);
routes.post("/user/auth/login/account", checkUserAlreadyLoggedIn, userLoginAccount);

export default routes;
