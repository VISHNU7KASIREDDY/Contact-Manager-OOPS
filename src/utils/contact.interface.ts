import { Document, Model } from "mongoose"

export interface ContactInterface {
  name: string
  email: string
  phone: string
}

export interface ContactDocument extends Document, ContactInterface {}

export type ContactModelInterface = Model<ContactDocument>
