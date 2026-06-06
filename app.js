require("dotenv").config();

const express = require("express");
const expressLayout = require("express-ejs-layouts");
const cookieParser = require("cookie-parser");
const { MongoStore } = require("connect-mongo");
const methodOverride = require("method-override");
const session = require("express-session");

const connectDB = require("./server/config/db");
const app = express();
const PORT = process.env.PORT || 5000;

// connect to DB
connectDB();

//middlewares
app.use(express.urlencoded({ extended: true })); // This makes our "req.body" would be undefined
app.use(express.json()); // This converts { "name": "David" } into req.body
app.use(cookieParser()); //Suppose token = abc123, this middleware creates req.cookies.token
app.use(methodOverride("_method"));

app.use(
  session({
    secret: "keyboard cat",
    resave: false,
    saveUninitialized: true,
    store: MongoStore.create({
      mongoUrl: process.env.MONGODB_URI,
    }),
  }),
);

app.use(express.static("public"));

// Templating engine
app.use(expressLayout);
app.set("layout", "./layouts/main");
app.set("view engine", "ejs");

app.use("/", require("./server/routes/main"));

app.listen(PORT, () => {
  console.log(`Server is running on port: ${PORT}`);
});

// Routing for our admin page
app.use("/", require("./server/routes/admin"));
