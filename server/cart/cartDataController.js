import * as cartDataModel from "./cartDataModel.js";

export async function getUserCart(req, res) {
    try {
        let id = parseInt(req.params.id)
        let products = await cartDataModel.getCartByUserId(id)
        res.json(products)
    } catch (error) {
        // res.statusMessage=
        res.status(400).send(error.message);
    }
}

export async function postUserCart(req, res) {
    try {
        let newCartItem = req.body;
        await cartDataModel.addCartItem(newCartItem);
        res.status(201).json(newCartItem);
    } catch (error) {
        // res.statusMessage=
        res.status(400).send(error.message);
    }
}

export async function deleteProductFromUserCart(req, res) {
    try {
        let userId = parseInt(req.params.userId)
        let productId = parseInt(req.params.productId)
        console.log(userId, productId)

        await cartDataModel.removeProductFromUserCart(userId, productId);
        res.status(204).send();
    } catch (error) {
        // res.statusMessage=
        res.status(400).send(error.message);
    }
}