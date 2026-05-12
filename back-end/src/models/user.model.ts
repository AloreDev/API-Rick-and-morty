
import { Schema, model } from "mongoose"

export interface User {
   id: number
   name: string
   lastName: string
   document: string
}

const UsersSchema = new Schema<User>(
   {
      id: { type: Number, required: true, unique: true },
      name: { type: String, required: true },
      lastName: { type: String, required: true },
      document: { type: String, required: true },
   }
)

export const UserModel = model<User>('Users', UsersSchema)
