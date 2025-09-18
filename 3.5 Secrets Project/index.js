//To see how the final website should work, run "node solution.js".
//Make sure you have installed all the dependencies with "npm i".
//The password is ILoveProgramming

//importing path to get name of the full directory
import { dirname } from "path";
import { fileURLToPath } from "url";
//importing body-parser middleware
import bodyParser from "body-parser";
//import the express server
import express from "express";


const app = express();
const __dirname = dirname(fileURLToPath(import.meta.url));
const port = 3000;

//using my middleware
app.use(bodyParser.urlencoded({extended: true}));

// get route
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/index.html");
});



app.post("/check", (req, res) => {

    if (req.body.password === "ILoveProgramming") {
        res.sendFile(__dirname + "/public/secret.html");
    }
    else{
        res.sendFile(__dirname + "/public/index.html");
    }
});




//open the port
app.listen(port, () => {
    console.log(`Listening on port ${port}`);
});