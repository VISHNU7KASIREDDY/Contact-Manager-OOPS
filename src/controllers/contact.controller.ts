import { Request, Response } from "express"
import ContactModel from "../models/contact.model"

class ContactController {
  public getContacts = async function (req: Request, res: Response) {
    try {
      const contacts = await ContactModel.find()
      return res.status(200).json(contacts)
    } catch (err) {
      console.error(err)
      return res.status(500).json({ message: "Failed to fetch contacts" })
    }
  }

  public getContactByName = async function (req: Request, res: Response) {
    try {
      const name = String(req.params.name)
      const contacts = await ContactModel.find({
        name: new RegExp(name, "i"),
      })
      return res.status(200).json(contacts)
    } catch (err) {
      console.error(err)
      return res.status(500).json({ message: "Failed to search contacts" })
    }
  }

  public postContact = async function (req: Request, res: Response) {
    try {
      const { name, email, phone } = req.body
      if (!name || typeof name !== "string") {
        return res
          .status(400)
          .json({ message: "name is required and must be a string" })
      }
      if (!email || typeof email !== "string") {
        return res
          .status(400)
          .json({ message: "email is required and must be a string" })
      }
      if (!phone || typeof phone !== "string") {
        return res
          .status(400)
          .json({ message: "phone is required and must be a string" })
      }

      const existingContact = await ContactModel.findOne({
        $or: [{ email }, { phone }],
      })

      if (existingContact) {
        return res
          .status(400)
          .json({ message: "Contact with this email or phone already exists" })
      }

      const contact = await ContactModel.create({
        name,
        email,
        phone,
      })

      return res.status(201).json(contact)
    } catch (err) {
      console.error(err)
      return res.status(500).json({ message: "Failed to create contact" })
    }
  }

  public updateContact = async function (req: Request, res: Response) {
    try {
      const { id } = req.params
      const { name, email, phone } = req.body

      const updatedContact = await ContactModel.findByIdAndUpdate(
        id,
        { name, email, phone },
        { new: true, runValidators: true }
      )

      if (!updatedContact) {
        return res.status(404).json({ message: "Contact not found" })
      }

      return res.status(200).json(updatedContact)
    } catch (err) {
      console.error(err)
      return res.status(500).json({ message: "Failed to update contact" })
    }
  }

  public deleteContact = async function (req: Request, res: Response) {
    try {
      const { id } = req.params

      const deletedContact = await ContactModel.findByIdAndDelete(id)

      if (!deletedContact) {
        return res.status(404).json({ message: "Contact not found" })
      }

      return res
        .status(200)
        .json({ message: "Contact deleted successfully", contact: deletedContact })
    } catch (err) {
      console.error(err)
      return res.status(500).json({ message: "Failed to delete contact" })
    }
  }
}

export default ContactController
