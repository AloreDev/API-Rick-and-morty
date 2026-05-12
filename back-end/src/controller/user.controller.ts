
import { Request, Response } from 'express'
import { UserModel } from '../models/user.model'


export const getUsers = async (req: Request, res: Response) => {
   try {
      const userList = await UserModel.find();

      return res
         .status(200)
         .json({message: 'Usuarios obtenidos correctamente', data: userList, status: true})
   } catch(error) {
      return res
         .status(500)
         .json({message: 'Error al consultar el usuario', error, status: false})
   }
}


export const getUsersById = async (req: Request, res: Response) => {
   try {
      const id = Number(req.params.id)
      const user = await UserModel.findOne({ id })

      if(!user) {
         return res
            .status(404)
            .json({message: 'No se encontró el usuario', status: false})
      }

      return res
         .status(200)
         .json({message: 'Usuario encontrado', data: user, status: true})
   } catch(error) {
      return res
         .status(500)
         .json({message: 'Error al obtener el usuario', error,  status: false})
   }
}


export const createUser = async (req: Request, res: Response) => {
   try {
      const { id, name, lastName, document } = req.body
      const userExist = await UserModel.findOne({ id })

      if(!userExist) {
         const newUser = new UserModel({ id, name, lastName, document })

         await newUser.save()

         return res
            .status(201)
            .json({message: 'Usuario creado exitosamente', data: newUser, status: true})
      }

      return res
         .status(409)
         .json({message: 'El usuario ya existe', data: userExist, status: false})

   } catch(error) {
      return res
         .status(500)
         .json({message: 'Error al crear el usuario', error, status: false})
   }
}


export const updateUser = async (req: Request, res: Response) => {
   try {
      const { id, name, lastName, document } = req.body

      const updateUser = await UserModel.findOneAndUpdate({id: Number(id)},
         {
            name,
            lastName,
            document
         },
         {
            new: true,
            runValidators: true
         }
      )

      if(!updateUser) {
         return res
            .status(404)
            .json({message: 'El usuario no existe', data: updateUser, status: false})
      }

      return res
         .status(201)
         .json({message: 'Usuario actualizado', data: updateUser, status: true})

   } catch(error) {
      return res
         .status(500)
         .json({message: 'Error al actualizar usuario', status: false})
   }
}


export const deleteUser = async (req: Request, res: Response) => {
   try {
      const id = Number(req.params.id)
      const user = await UserModel.findOneAndDelete({ id })

      if(!user) {
         return res
            .status(404)
            .json({message: 'No se encontró el usuario', status: false})
      }

      return res
         .status(200)
         .json({message: 'Usuario eleminado', data: user, status: true})
   } catch(error) {
      return res
         .status(500)
         .json({message: 'Error al obtener el usuario', status: false})
   }
}
