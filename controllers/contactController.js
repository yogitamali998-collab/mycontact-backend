const asyncHandler = require("express-async-handler");
const Contact = require("../models/contactModel.js");
// @desc Get all contacts
// @route GET /api/contacts
// @access private
const getcontact = asyncHandler(async (req, res ) => {
    
console.log("Get all contacts");
    const contacts = await  Contact.find({user_id: req.user.id});
       console.log("After Contact.find()");
    console.log(contacts);
    if (!contacts) {
        res.status(404);
        throw new Error("Contacts not found");
    }
  res.status(200).json(contacts);
});

// @desc Create new contact
// @route POST /api/contacts
// @access private
const createcontact = asyncHandler(async (req, res) => {
    console.log("The request body is:", req.body);
    const {name, email,phone} =req.body;
    if(!name || !email || !phone){
        res.status(400);
        throw new Error("All fields are mandatory");
    }
    const contact = await Contact.create({
        name,
        email,
        phone,
        user_id: req.user.id

    });
    res.status(201).json(contact);
});
// @desc Update contact
// @route PUT /api/contacts/:id
// @access private
const updatecontact = asyncHandler (async (req, res) => {
    const contact =  await Contact.findById(req.params.id);
    if (!contact) {
        res.status(404);
        throw new Error("Contact not found");
    }
    const updatedContact =  await Contact.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );
    res.status(200).json(updatedContact);
});

// @desc Delete contact
// @route DELETE /api/contacts/:id
// @access private
const deletecontact = asyncHandler (async (req, res) => {
    const contact =  await Contact.findById(req.params.id);
    if (!contact) {
        res.status(404);
        throw new Error("Contact not found");
    }
    await Contact.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Contact deleted successfully" });
});

// @desc Get contact by ID
// @route GET /api/contacts/:id
// @access private
const getcontactbyId = asyncHandler (async (req, res) => {
    const contact =  await Contact.findById(req.params.id);
    if (!contact) {
        res.status(404);
        throw new Error("Contact not found");
    }
    res.status(200).json(contact);
});

module.exports = { getcontact, createcontact, updatecontact, deletecontact, getcontactbyId };
