import mongoose from 'mongoose'



const classSchema= new mongoose.Schema({
name:{
    type:String,
    required:true,
},
grade:{
    type:String,
    required:true,
},
section:{
    type:String,
    required:true,
    default:'A',
},
classTeacher:{
    type:mongoose.Schema.Types.ObjectId,
    ref:'User',


},
studentCount:{
    type:Number,
    default: 0 ,
}
},{timestamps:true})

const Class=mongoose.models.Class ||mongoose.model("Class",classSchema)

export default Class