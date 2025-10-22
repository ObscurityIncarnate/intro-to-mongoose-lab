import mongoose from "mongoose";


const movie = mongoose.Schema({
    name: {type:String, required: true},
    runtime: {type:Number, required: true},
    genre: {type: String, required: true},
    director: {type: String, required: true},
    age_rating: String, 
})

const Movie = mongoose.model("Movie", movie);

export default Movie;