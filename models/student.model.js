import mongoose, { mongo } from 'mongoose'


const studentSchema=new mongoose.Schema({

admissionId:{
  type:String,
  required:true,
  unique:true,
},
name:{
  type:String,
  required:true,
},
parentName:{
  type:String,
  required:true,
},
gender:{
  type:String,
  enum:["Male","Female"],
  required:true,
},
dateOfBirth:{
  type:Date,
  required:true,
},
 qrCodeIdentifier:{
  type:String,
  required:true,
  unique:true,

},

class:{
  type:mongoose.Schema.Types.ObjectId,
  ref: 'Class',
   required: true ,
},

 lastAttendanceDate: { 
  type: Date,
 },
 isActive: { 
  type: Boolean,
   default: true 
  },


},{timestamps:true})




const Student=mongoose.models.Student ||mongoose.model("Student",studentSchema)

export default Student