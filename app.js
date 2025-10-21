require("dotenv").config();
const express = require("express");
const path = require("path");
const session = require("express-session");
const flash = require("express-flash");
const connectDB = require("./app/config/dbcon");

const app = express();
connectDB();

// Middlewares
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.use(
  session({
    secret: "secret123",
    resave: false,
    saveUninitialized: true,
  })
);
app.use(flash());

// Set EJS

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Routes

app.use(express.static('public'))
app.use('/uploads',express.static(path.join(__dirname, 'uploads')));

const productRoute=require('./app/routes/productRoute')
app.use(productRoute)


const adminRoute=require('./app/routes/adminRoute')
app.use('/admin',adminRoute)


// 404 Page
app.use((req, res) => {
  res.status(404).render("error", { title: "Page Not Found" });
});

// Server
const port=3004
app.listen(port,()=>{
    console.log(`server running port ${port}`);
})
