import jwt from "jsonwebtoken"

export function isLoggedIn(req, res, next){
     if(req.cookies.authToken){
           const user = jwt.verify(req.cookies?.authToken, process.env.JWT_SECRET);
           req.user = user
           return next()
     }
     return res.redirect("/user/auth/login/account")
}

export function checkUserAlreadyLoggedIn(req, res, next){
      if(req.cookies.authToken){
            return res.redirect("/")
      }
      return next()
}
