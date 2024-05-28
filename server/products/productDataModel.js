import * as fs from "fs/promises";
const DATA_FILE = "./data/data.json";

import { getAll, incrementId, save } from '../utilityFunctions/utilityFunctions.js';


export async function getAllProducts() {
    // return all product from file
    try {
        let dataTxt = await fs.readFile(DATA_FILE);
        let data = JSON.parse(dataTxt);
        return data.products;
    } catch (err) {
        if (err.code === "ENOENT") {
            // file does not exits
            await save([]); // create a new file with empty array
            return []; // return empty array
        } // // cannot handle this exception, so rethrow
        else throw err;
    }
}

export async function addProduct(newProduct) {
    // create a new product
    let dataArray = await getAll();

    if (findProduct(dataArray, newProduct.id) !== -1 )
        throw new Error(
            `Product with Id:${newProduct.id} already exists`
        );

    newProduct = { id: incrementId(dataArray.products), ...newProduct };
    dataArray.products.push(newProduct);
    await save(dataArray);
}

export async function removeProduct(id) {
    // delete existing product
    let dataArray = await getAll();
    let index = findProduct(dataArray, id); // findIndex
    if (index === -1)
        throw new Error(`Product with ID:${id} doesn't exist`);
    else {
        dataArray.products.splice(index, 1); // remove product from array
        await save(dataArray);
    }
}

function findProduct(dataArray, id) {
    // return index of product
    return dataArray.products.findIndex(
        (currProduct) => currProduct.id === id
    );
}

export async function getProductById(id) {
    // return product from id
    let products = await getAllProducts();
    return products.find(
        product => product.id === id);
}

export async function getAllCategories() {
    // return all categories from file
    try {
        let dataTxt = await fs.readFile(DATA_FILE);
        let data = JSON.parse(dataTxt);
        return data.categories;
    } catch (err) {
        if (err.code === "ENOENT") {
            // file does not exits
            await save([]); // create a new file with empty array
            return []; // return empty array
        } // // cannot handle this exception, so rethrow
        else throw err;
    }
}

export async function getCategoryById(id) {
    let categories = await getAllCategories();
    return categories.find(
        category => category.id === id);
}

export async function getCategoriesByProductId(id) {
    let dataArray = await getAll();
    let relations = dataArray.productCategories.filter(relation => relation.productId === id);

    let categories = []
    for (const relation of relations) {
        categories.push(await getCategoryById(relation.categoryId));
    }
    return categories;
}

export async function getProductsByCategoryId(id) {
    let dataArray = await getAll();
    let relations = dataArray.productCategories.filter(relation => relation.categoryId === id);

    let products = []
    for (const relation of relations) {
        products.push(await getProductById(relation.productId));
    }
    return products;
}

export async function getGenderProducts(gender) {
    let dataArray = await getAll();
    let relations = dataArray.genderProducts.filter(relation => relation.gender === gender);

    let products = []
    for (const relation of relations) {
        products.push(await getProductById(relation.productId));
    }
    return products;
}

export async function getCategoriesByGender(gender) {
    let dataArray = await getAll();
    let categories = dataArray.categories.filter(relation => relation.gender === gender);

    return categories;
}

export async function getGenderCategoryProducts(gender, categoryId) {
    let dataArray = await getAll();
    let genderRelations = dataArray.genderProducts.filter(relation => relation.gender === gender);
    let categoryRelations = dataArray.productCategories.filter(relation => relation.categoryId === categoryId);

    let productIds = genderRelations
        .map(relation => relation.productId)
        .filter(productId => categoryRelations.some(relation => relation.productId === productId));

    let products = [];
    for (const productId of productIds) {
        let product = await getProductById(productId);
        products.push(product);
    }
    return products;
}
