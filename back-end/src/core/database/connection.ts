
import mongoose from "mongoose"
import { databaseConfig } from "../../config/database"

export const connectDatabase = async (): Promise<void> => {
   const { uri, options } = databaseConfig

   if(!uri) throw new Error("Database URI is not defined in environment variables.")

   try {
      await mongoose.connect(uri, options)
      console.log("Connected to the database successfully.")
   } catch (error) {
      console.error("Error connecting to the database:", error)
      throw error
   }
}
