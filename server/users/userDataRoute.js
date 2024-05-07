import express from 'express'
import {
    getUser,
    postUser,
    deleteUser,
} from './userDataController.js'

export const userDataRouter = express.Router();

// middleware specific to this route
userDataRouter.use(express.json())

// user route handlers
userDataRouter.get("/users/:id", getUser)
userDataRouter.post("/users", postUser);
userDataRouter.delete("/users/:id", deleteUser)