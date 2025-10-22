import express from "express";
import morgan from "morgan";
import "dotenv/config"
import mongoose from "mongoose";
import Movie from "./model/item.js"
const app = express();

//MiddleWare
app.use(morgan("dev"));
app.use(express.urlencoded());
console.log(process.env.MONGODB_URI);
const connect = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("SUCCESSFULLY CONNECTED TO DATABASE");
    } catch (error) {
        console.log("UNSUCCESSFULLY CONNECTED TO DATABASE");
        console.log(error)
    }

}


//Routes
app.get("/", (req, res)=>{
    res.render("home.ejs")
})
app.get("/movies", async (req, res)=>{
    let movies;
    try {
        movies =  await Movie.find();
    } catch (error) {
        console.log("No movies to display")
    }
    
    res.render("movies/index.ejs",{
        movies,
    });
})
app.get("/movies/new", (req, res)=>{
    res.render("movies/new.ejs")
});
app.get("/movies/:id", async(req, res)=>{
    
    try {
        const movieid = req.params.id;
        const movie = await Movie.findById(movieid);
        console.log(movie)
        res.render("movies/show.ejs", {
            movie
        });
    } catch (error) {
        console.log("could not find movie");
    }
    
});
app.post("/movies", async (req, res)=>{
    try {
        const movie = await Movie.create(req.body);
        console.log("Movie was Added");
        res.redirect("/movies")
    } catch (error) {
        console.log("Unable to add the specified movie.")
    }
})
console.log(Movie)
connect();
//Server
app.listen(3000,()=>{
    console.log("Server Up and Running");
})
