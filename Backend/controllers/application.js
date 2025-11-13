import ApplicationModel from "../model/Application-model.js";


export const creaeteApplication=async (req,res)=>{
try{
    const {FirstName,LastName,Email,PhoneNumber,Address,time,SpecialRequirement}=req.body;
    if(!FirstName || !LastName || !Email || !time || !PhoneNumber){
        return res.status(400).json({message:"all fields are required"})
    }
    const newAppication=new ApplicationModel({
        FirstName,
        LastName,
        Email,PhoneNumber,Address,time,
        SpecialRequirement
    })
     await newAppication.save()
     res.status(201).json({message:"application for reservation submitted successfully",newAppication})

}catch(err){
    res.status(500).json({message:"server errore",err})

}

}