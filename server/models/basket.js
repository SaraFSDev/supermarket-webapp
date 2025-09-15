const mongoose=require("mongoose")
const User = require("./User")
const Product = require("./Product")
const basketSchema=mongoose.Schema({
    userRef:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:User
    },
    productRef:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:Product
    }
},{timestamps:true})

module.exports=mongoose.model("Basket",basketSchema)