const express = require('express');
const port = 3000;

const server = express();

server.set("view engine", "ejs");

server.use(express.static("public"));

server.get("/", (req, res) => {
    res.render("index");
})

server.get("/service", (req, res) => {
    res.render("service");
})

server.get("/doctors", (req, res) => {
    res.render("doctors");
})

server.get("/about", (req, res) => {
    res.render("about");
})

server.get("/testimonials", (req, res) => {
    res.render("testimonials");
})

server.get("/contact", (req, res) => {
    res.render("contact");
})

server.get("/joinUs", (req, res) => {
    res.render("join-us");
})

server.listen(port, (err) => {
    if(!err) {
        console.log("Server running on port:", port);
    }
})