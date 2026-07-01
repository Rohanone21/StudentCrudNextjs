import Student from "@/models/First";
import { connectDB } from "@/lib/mongoose";
import { NextResponse } from "next/server";

export async function GET(req,{params}){
try{
 await connectDB();
 const {id}=await params;
 const student=await Student.findById(id);
 if(!student){
  return NextResponse.json(
    {message:"Student Not Found"},{status:404}

  )
 }
 return NextResponse.json({
  message:"Data fetched successfully",
  data:student
 },{status:200})
}
catch(err){
  return NextResponse.json({
    message:"Error in fetching data",
    error:err.message
  },{status:401})
}
}

export async function DELETE(req,{params}){
  try{
await connectDB();
const {id}=await params;
const deletedstudent=await Student.findByIdAndDelete(id);
if(!deletedstudent){
  return NextResponse.json({
    message:"Student Not Found"

  },{status:404})
}
return NextResponse.json({
  message:"Data deleted successfully",
  data:deletedstudent
  })
}
  catch(err){
    return NextResponse.json({
      message:"Error in deleting data",
      error:err.message
     },{status:401
    });
  }
}

export async function PUT(req,{params}){
  try{
  await connectDB();
  const {id}=await params;
  const body=await req.json();
  const updatedstudent=await Student.findByIdAndUpdate(
    id,
    body,
    {new:true}
  )
  if(!updatedstudent){
    return NextResponse.json({
      message:"Student Not Found"

    },{status:404})
  }
  return NextResponse.json({
    message:"Data updated successfully",
    data:updatedstudent
  })
  }
  catch(err){
    return NextResponse.json({
      message:"Error in updating data",
      error:err.message
     },{status:401
    });
  }
}