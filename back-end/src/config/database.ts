
import dotenv from 'dotenv'

dotenv.config()

export const databaseConfig = {
   uri: process.env.DATABASE_URI,
   options: {
      dbName: process.env.DATABASE_NAME,
      autoIndex: true,
      connectTimeoutMS: 10000,
   }
}
