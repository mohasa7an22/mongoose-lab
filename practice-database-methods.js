
const mongoose = require('mongoose')
const dotenv = require('dotenv').config()
const Recipe = require('./models/recipe')
console.log(process.env.DATABASE_CONNECTION_STRING)
console.log(process.env.FAVORITE_LANGUAGE)

async function connectToDatabase(){
    try{

await mongoose.connect(process.env.DATABASE_CONNECTION_STRING)
    
    console.log('Connected to database')
}catch(err){
    console.log('ERROR')
}
}

connectToDatabase()

// functions 

async function createRecipe(newRecipe){
    try {
    const createdRecipe = await Recipe.create({
    name: "Um Ahmed",
    instructions: "bake at 180C",
    prepTime: 120,
    difficulty: "Medium"
    })
    console.log(createdRecipe)} 

    catch(err){
        console.log('ERROR', err)
    }
}
// commented cause i did not want to create the recipe over and over
// createRecipe()
async function getAllRecipes (){
    const allRecipes = await Recipe.find()
    allRecipes.forEach(Recipe => {
        
        console.log(`${Recipe.name} is an ${Recipe.difficulty} recipe and takes ${Recipe.prepTime} minutes to prepare`)
        
    })
}
    getAllRecipes()
 
 
    async function getRecipeByID(){
    try{
    const foundRecipe = await Recipe.findById('6a4ce2ddcfa35d3ceb974186')
    console.log(foundRecipe)
    } catch(err){
        console.log('No recipe with this ID exists')
    }
 }
 getRecipeByID(

 )

 async function updateRecipeById(){
    const updatedRecipe = await Recipe.findByIdAndUpdate('6a4cf505a8e9eb85d60474aa',{
    new: true    
    })
    console.log(updatedRecipe)

 }
async function deleteRecipe(){
    const deleteRecipe = await Recipe.findByIdAndDelete('6a4cf505a8e9eb85d60474aa')
    console.log('Recipe successfully deleted')
}
// commented cause i did not want to delete the recipe over and over
// deleteRecipe()