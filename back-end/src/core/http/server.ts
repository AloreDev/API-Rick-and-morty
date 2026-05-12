

import { connectDatabase } from "../database/connection"
import app from './app'

const startServer = async () => {
   const PORT = process.env.PORT || 5001

   try {
      // Conexion a la base de datos
      await connectDatabase()

      // Inicio de servicio request
      app.listen(PORT, () => {
         console.log(`Server is running on port ${PORT}`)
      })
   } catch (error) {
      console.error('Error starting the server:', error)
   }
}

export default startServer
