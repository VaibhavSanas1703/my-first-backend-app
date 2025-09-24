// Import Require Packages
import express from 'express'
import cookieParser from 'cookie-parser'
import dotenv from 'dotenv'
import expressEjsLayouts from 'express-ejs-layouts'

// Import Files and Folders
import routes from './routes/routes.js'
import { connectDB } from './config/db.js'

// Intialize App
const app = express()
dotenv.config()

// Global Middlewares
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())
app.use(express.static("public"))
app.set("view engine", "ejs")
app.use(expressEjsLayouts)
app.set("layout", "layout/main")
app.set("views", "./views")

// Routes
app.use("/", routes)

// App Listening on PORT
app.listen(3000, () => {
     console.log("Server Started at: " + 3000)
     connectDB(process.env.MONGODB_URL);
})
