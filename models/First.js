import mongoose from "mongoose";
const StudentSchema=new mongoose.Schema({
  FullName:{
    type:String,
    required:true
  },
  Email:{
    type:String,
    required:true
  },
  Phone:{
    type:Number,
    required:true
  },
  Gender:{
    type:String,
    required:true
  },
  Dob:{
 type:Date,
    required:true
  },
  Course:{
    type:String,
    required:true
  },
  Department:{
    type:String,
    required:true
  }
})

export default mongoose.models.First||mongoose.model("First",StudentSchema);
