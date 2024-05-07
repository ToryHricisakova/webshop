import express from 'express'
import {
    getUserCart,
    postUserCart,
    deleteProductFromUserCart
} from './cartDataController.js'

export const cartDataRouter = express.Router();

// middleware specific to this route
cartDataRouter.use(express.json())

// cart route handlers
cartDataRouter.get("/users/:id/cart", getUserCart)
cartDataRouter.post("/cart", postUserCart)
cartDataRouter.delete("/users/:userId/product/:productId", deleteProductFromUserCart)