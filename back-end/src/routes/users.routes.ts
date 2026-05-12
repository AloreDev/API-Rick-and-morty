
import { Router } from "express"
import { getUsers, getUsersById, createUser, updateUser, deleteUser } from "../controller/user.controller"

const router = Router()

router.get('/getUsers', getUsers)
router.get('/getUser/:id', getUsersById)
router.post('/addUser', createUser)
router.patch('/updateUser', updateUser)
router.delete('/deleteUser/:id', deleteUser)

export default router
