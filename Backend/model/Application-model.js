import mongoose from "mongoose";
import validator from "validator";


const ApplicationSchema = mongoose.Schema({

    FirstName: {
        type: String,
        require: true,
        minLength: [3, "first name should be min 3 charachters"],
        maxLength: [20, "first name should be max 20 charachters"]
    },
    LastName: {
        type: String,
        require: true,
        minLength: [3, "first name should be min 3 charachters"],
        maxLength: [20, "first name should be max 20 charachters"]
    },
    Email: {
        type: String,
        require: true,
        validator: [validator.isEmail, "please enter a valid email"]
    },
    PhoneNumber: {
        type: String,
        require: true,
        minLength: [10, "phone number only include 10 number"],
        maxLength: [10, "phone number only include 10 number"]

    },
    Address: {
        type: String
    },
    time:{
        type:String,
        require:true
    },
    Date: {
        type: Date,
        default: Date.now
    },
    SpecialRequirement: {
        type: String
    }
})

export default mongoose.model("ApplicationModel", ApplicationSchema)