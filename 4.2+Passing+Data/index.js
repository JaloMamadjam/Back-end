import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  const titleObject = {
    title: "Enter your name bellow👇"
  }
  res.render("index.ejs", titleObject)
});

app.post("/submit", (req, res) => {
  const number = req.body["lName"].length + req.body["fName"].length;
  res.render("index.ejs", {title: `Your name has ${number} letters`})
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
