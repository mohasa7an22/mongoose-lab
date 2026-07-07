const mongoose = require('mongoose')

// schema

const recipeSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true,
        min: 10,
        max: 100
    },
    instructions:{
        type: String,
    },
    prepTime:{
        type:Number,
        required: true,
        min: 5,
        max:500
    },
    difficulty:{
        type: String,
        enum:['Easy', 'Medium', 'Hard']
    }
})

// Model
const Recipe = mongoose.model ('Recipe', recipeSchema)

module.exports = Recipe