const mongoose=require("mongoose")
const productSchema=mongoose.Schema({
    code:{
        type:Number, 
        require:true,
        unique:true
    },
    name:{
        type:String,
        require:true
    },
    company:{
        type:String
    },
    category:{
        type:String,
        enum:["מוצרי יסוד","פרות וירקות","מוצרי חלב","שימורים","מאפים","מתוקים","משקאות","נקיון","תינוקות"]
    },
    picture:{
        type:String,
    },
    price:{
        type:Number,
        required:true
    },
},
    {timestamps:true})

    module.exports=mongoose.model("Product",productSchema)