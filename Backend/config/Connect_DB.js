import mongoose from "mongoose";

export const ConnectDB=async()=>{

    try{
        await mongoose.connect(process.env.Connect_DB)
        .then(()=>{
            console.log("backend is running",process.env.Connect_DB)
        })

    }catch(err){
        console.log("backend cant connect",err)
    }
}
