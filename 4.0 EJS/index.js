import express from "express";
const app = express();
const port = 3000;


function isWeekend(){
    const d = new Date();
    let day = d.getDay();
    if (day === 0 || day === 6){
        return true;
    }
    return false;

}

app.get("/", (req, res) => {
    if (isWeekend()){
        res.render("views.ejs", {
            dayType: "weekend", 
            advice: "It's time to have fun",
        });
    }
    else {
        res.render("views.ejs", {
            dayType: "weekday", 
            advice: "It's time to work hard",
        });
    }
})




app.listen(port, () => {
    console.log(`Running on port ${port}`);
})