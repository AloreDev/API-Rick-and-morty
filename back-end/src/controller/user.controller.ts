
import { Request, Response } from 'express'
import { users } from '../models/user.model'

export const getUsers = (res: Response) => {
   res.json(users)
}

export const getUsersById = (req: Request, res: Response) => {
   const id = Number(req.params.id)
   const user = users.find(user => user.id === id)

   try {
      if(!user) return res.status(404).json({message: 'No se encontró el usuario'})
      res.status(200).json(user)
   } catch(error) {
      return res.status(500).json({message: 'Error al obtener el usuario'})
   }
}

