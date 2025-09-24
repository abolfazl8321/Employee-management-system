const mongoose=require('mongoose');
const Schema=mongoose.Schema;

const userSchema=new Schema({
    username:{
        type:String,
        minlength:6,
        required:true,
        trim:true,
        unique:true
    },
    email:{
        type:String,
        required:true,
        match:/^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        unique:true,
        trim:true
    },
    password:{
        type:String,
        required:true,
        trim:true,
        minlength:8
    },
    age:{
        type:Number,
        min:18,
        max:50,
        default:20,
        trim:true
    },
    isAdmin:{
        type:Boolean,
        required:true,
        num:[true,false],
        default:false,
    },
    phoneNumber:{
        type:String,
        required:true,
        unique:true,
        trim:true
    }
});

const User=mongoose.model('User',userSchema);

module.exports=User;