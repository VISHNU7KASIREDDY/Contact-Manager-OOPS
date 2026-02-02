import { model, Schema } from "mongoose"
import { ContactDocument, ContactModelInterface } from "../utils/contact.interface"

const contactSchema = new Schema({
  name: {
    type: String
  },
  email: {
    type: String
  },
  phone: {
    type: String
  }
})

const ContactModel = model<ContactDocument, ContactModelInterface>('Contact', contactSchema)

export default ContactModel
