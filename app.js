const express = require("express");
const path = require("path");

const app = express();
const port = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

const pageTitle = "Doob Dax";

app.get("/", (req, res) => {
  res.render("pages/home", { title: `${pageTitle} | Home` });
});

app.get("/service", (req, res) => {
  res.render("pages/service", { title: `${pageTitle} | Service` });
});

app.get("/projects", (req, res) => {
  res.render("pages/projects", { title: `${pageTitle} | Projects` });
});

app.get("/clients", (req, res) => {
  res.render("pages/clients", { title: `${pageTitle} | Clients` });
});

app.get("/team", (req, res) => {
  res.render("pages/team", { title: `${pageTitle} | Team` });
});

app.get("/contact", (req, res) => {
  res.render("pages/contact", { title: `${pageTitle} | Contact` });
});

app.post("/contact", (req, res) => {
  res.redirect("/contact");
});

app.use((req, res) => {
  res.status(404).render("pages/home", { title: `${pageTitle} | Not Found` });
});

app.listen(port, () => {
  console.log(`Doob Dax server running at http://localhost:${port}`);
});
