const mongooose = require("mongoose");
const userSchema = mongooose.Schema ({
    username: {
        type: String,
        required: [true, "Please add a username"]
    },
    email: {
        type: String,
        required: [true, "Please enter an email"],
        unique: [true, "Email already exists"]
    },
    password: {
        type: String,
        required: [true, "Please enter a password"]
    },
},{timestamps: true}
      
    
);

module.exports = mongooose.model("User", userSchema);