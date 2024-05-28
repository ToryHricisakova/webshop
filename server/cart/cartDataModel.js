import { getAll, save } from '../utilityFunctions/utilityFunctions.js';
import { getProductById } from '../products/productDataModel.js';

export async function getCartByUserId(id) {
    let dataArray = await getAll();
    let relations = dataArray.cart.filter(relation => relation.userId === id);

    let products = []
    for (const relation of relations) {
        products.push(await getProductById(relation.productId));
    }
    return products;
}

export async function addCartItem(newCartItem) {
    // add product to cart
    let dataArray = await getAll();
    dataArray.cart.push(newCartItem);
    await save(dataArray);
}

export async function removeProductFromUserCart(userId, productId) {
    let dataArray = await getAll();

    let index = dataArray.cart.findIndex(
        (currProduct) => ((currProduct.productId === productId) && (currProduct.userId === userId)))

    if (index === -1)
        throw new Error(`Product with ID:${productId} in User with ID:${userId} cart doesn't exist`);
    else {
        dataArray.cart.splice(index, 1); // remove product from array
        await save(dataArray);
    }
}