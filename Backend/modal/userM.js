const mongoose=require("mongoose")
const data= new mongoose.Schema({
    username:{
        type:String
    },
    email:{
        type:String,unique:true
    },
    password:{
        type:String
    }
})
const User=mongoose.model("test",data)
module.exports=User