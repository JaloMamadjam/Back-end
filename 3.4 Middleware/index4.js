//importing express server
import express from "express";
//importing path to get name of the full directory
import { dirname } from "path";
import { fileURLToPath } from "url";
//importing body-parser middleware
import bodyParser from "body-parser";
//creating an object of the importing packages
const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();
const port = 3000;

//using my middleware
app.use(bodyParser.urlencoded({extended: true}));

//get route to the index.html file
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/index.html");
});

//post route for the data entered in the website
app.post('/submit', (req, res) => {
  console.log(req.body);
  res.send(`<h1>Your brand name is:<br></h1><h2>${req.body.street}${req.body.pet}✌️</h2>`);
});

//calling our port(location in the server database)
app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
