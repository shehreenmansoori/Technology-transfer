const asyncHandler = require("express-async-handler");
const Contact = require("../models/contactModel");

//@desc create new contacts
//@route POST /api/contacts
const createContacts = asyncHandler(async (req, res) => {
    const{name,email,phone} = req.body;
if(!name || !email || !phone){
    res.status(400);
    throw new Error("All fields are mandatory");
}
  const contact = await Contact.create({
    name,
    email,
    phone,
    user_id:req.user.id 
  });
  res.status(201).json({contact});
});


//@desc get all contacts
//@route GET /api/contacts
const getContacts = asyncHandler(async (req, res) => {
  const contacts = await Contact.find({user_id:req.user.id});
  res.status(200).json({contacts});
});

//@desc get one contact
//@route GET /api/contacts/:id
const getOneContact = asyncHandler(async(req, res) => {
  const contact = await Contact.findById(req.params.id);
  if(!contact){
    res.status(404);
    throw new Error("Contact not found")
  }
  res.status(200).json(contact);
});

//@desc update a contact
//@route PUT /api/contacts/:id
const putContacts = asyncHandler(async(req, res) => {
  const contact = await Contact.findById(req.params.id);
  if(!contact){
    res.status(404);
    throw new Error("Contact not found")
  }
  if(contact.user_id.toString !== req.user.id){
    res.status(403);
    throw new Error("User doesnt have permision to update other contacts")
  }
  const updatedContact = await Contact.findById(req.params.id,req.body,{new:true});
  res.status(200).json(updatedContact);
});

//@desc delete a contact
//@route DELETE /api/contacts/:id
const deleteContacts = asyncHandler(async(req, res) => {
  const contact = await Contact.findById(req.params.id);
  if(!contact){
    res.status(404);
    throw new Error("Contact not found")
  }
  if(contact.user_id.toString !== req.user.id){
    res.status(403);
    throw new Error("User doesnt have permision to delete other contacts")
  }
  await Contact.deleteOne({_d:req.params.id});
  res.status(201).json(contact);
});

module.exports = {getContacts, getOneContact, createContacts, putContacts, deleteContacts};