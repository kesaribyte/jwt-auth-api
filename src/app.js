const express = require('express');
const authRoutes = require('./routes/auth.router')
const cookieparser = require("cookie-parser")


const app = express();
app.use(express.json());
app.use(cookieparser()); //middleware

app.use("/api/auth", authRoutes)


module.exports = app;