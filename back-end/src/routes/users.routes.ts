
import { Router } from "express"
import { getUsers, getUsersById } from "../controller/user.controller"

const router = Router()

router.get('/users', getUsers)
router.get('/users/:id', getUsersById)

export default router
