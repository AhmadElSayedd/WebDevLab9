const mongoose = require("mongoose");
const { Schema } = mongoose;

const courseSchema = new Schema({
    title: { 
        type: String, 
        required: [true, "Course title is required"],
        trim: true
    },
    instructor: { 
        type: String, 
        required: [true, "Instructor name is required"],
        trim: true
    },
    description: { 
        type: String,
        default: ""
    },
    category: { 
        type: String,
        trim: true
    },
    price: { 
        type: Number, 
        required: [true, "Price is required"],
        min: [0, "Price cannot be negative"]
    },
    enrolledStudents: { 
        type: Number, 
        default: 0,
        min: 0
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("Course", courseSchema); 