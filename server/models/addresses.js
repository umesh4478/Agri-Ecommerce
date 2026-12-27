import mongoose from "mongoose";

const addressesSchema = new mongoose.Schema({
   user:{

       type:mongoose.Schema.Types.ObjectId,
       ref:"User",
       required:true,
       index:true,
    },
    fullName:{
        type:String,
        required:true,
        trim:true,
    },
    phone:{
        type:String,
        required:true,
        match:/^[0-9]{6}$/,
    },
    pincode:{
        type:String,
        required:true,
        match:/^[0-9]{6}$/,
    },
    house:{
        type:String,
        required:true,
        trim:true
    },
    area:{
        type:String,
        default:"",
    },
    city:{
        type:String,
        required:true,
    },
    state:{
        type:String,
        enum:["Home","Work","Other"],
        default:"Home",
    },
    coordinates:{
        latitude:Number,
        longitude:Number,
    },
},
{
    timestamps:true,
}
);
const Address= mongoose.model("addresses",addressesSchema);
export default Address;