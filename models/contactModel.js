const mongooose = require("mongoose");
const contactSchema = mongooose.Schema ({
    user_id: {
        type: mongooose.Schema.Types.ObjectId,
        required: [true, "User ID is required"],
        ref: "User"
    },
    name: {
        type: String,
        required: [true, "Please enter a name"]
    },
    email: {
        type: String,
        required: [true, "Please enter an email"]
    },
    phone: {
        type: String,
        required: [true, "Please Phone number is required"]
    }
});

module.exports = mongooose.model("ContactNode", contactSchema);