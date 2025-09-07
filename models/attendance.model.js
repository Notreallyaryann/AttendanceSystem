import mongoose from 'mongoose'



const attendanceSchema=new mongoose.Schema({
    student:{
        type: mongoose.Schema.Types.ObjectId,
        ref:'Student',
        required:true,
    },
    class:{
        type: mongoose.Schema.Types.ObjectId,
        ref:'Class',
        required:true,

    },

    date:{
        type:Date,
        required:true,
    },
    status:{
        type:String,
        enum:['Present','Absent'],
        required:true,
    },
    markedAt:{
       type:Date,
       default:Date.now,
    }
},{timestamps:true})




const Attendance=mongoose.models.Attendance ||mongoose.model("Attendance",attendanceSchema)

export default Attendance