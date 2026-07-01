import Student from "@/models/First";
import { connectDB } from "@/lib/mongoose";
import { NextResponse } from "next/server";

export async function GET(){
  try{
    await connectDB();
    const students=await Student.find();
    return NextResponse.json({
      message:"Data fetched successfully",
      data:students
    },{status:200})
  }
  catch(err){
   return NextResponse.json({
    message:"Error in fetching data",
    error:err.message
   },{status:401})
  }
}

export async function POST(req){
  try{
  await connectDB();
  const body=await req.json();
  const student=await Student.create(body);
  return NextResponse.json({
    message:"Data created successfully",
    data:student
  })
  }
  catch(err){
    return NextResponse.json({
      message:"Error in creating data",
      error:err.message
     },{status:500})
  }
}