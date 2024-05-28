import * as productDataModel from "./productDataModel.js";


export async function getAllProducts(req, res) {
    try {
        let allProducts = await productDataModel.getAllProducts();
        res.json(allProducts);
    } catch (error) {
        // res.statusMessage=
        res.status(400).send(error.message);
    }
}

export async function postProduct(req, res) {
    try {
        let newProduct = req.body;
        await productDataModel.addProduct(newProduct);
        res.status(201).json(newProduct);
    } catch (error) {
        // res.statusMessage=
        res.status(400).send(error.message);
    }
}

export async function getProduct(req, res) {
    try {
        let id = parseInt(req.params.id)
        let product = await productDataModel.getProductById(id)
        res.json(product)
    } catch (error) {
        // res.statusMessage=
        res.status(400).send(error.message);
    }
}

export async function deleteProduct(req, res) {
    try {
        let id = parseInt(req.params.id)
        await productDataModel.removeProduct(id);
        res.status(204).send();
    } catch (error) {
        // res.statusMessage=
        res.status(400).send(error.message);
    }
}

export async function getAllCategories(req, res) {
    try {
        let allCategories = await productDataModel.getAllCategories();
        res.json(allCategories);
    } catch (error) {
        // res.statusMessage=
        res.status(400).send(error.message);
    }
}

export async function getCategory(req, res) {
    try {
        let id = parseInt(req.params.id)
        let category = await productDataModel.getCategoryById(id)
        res.json(category)
    } catch (error) {
        // res.statusMessage=
        res.status(400).send(error.message);
    }
}

export async function getProductCategories(req, res) {
    try {
        let id = parseInt(req.params.id)
        let categories = await productDataModel.getCategoriesByProductId(id)
        res.json(categories)
    } catch (error) {
        // res.statusMessage=
        res.status(400).send(error.message);
    }
}

export async function getCategoryProducts(req, res) {
    try {
        let id = parseInt(req.params.id)
        let products = await productDataModel.getProductsByCategoryId(id)
        res.json(products)
    } catch (error) {
        // res.statusMessage=
        res.status(400).send(error.message);
    }
}

export async function getGenderProducts(req, res) {
    try {
        let gender = req.params.gender;
        let products = await productDataModel.getGenderProducts(gender);
        res.json(products);
    } catch (error) {
        // res.statusMessage=
        res.status(400).send(error.message);
    }
}

export async function getGenderCategories(req, res) {
    try {
        let gender = req.params.gender
        let categories = await productDataModel.getCategoriesByGender(gender)
        res.json(categories)
    } catch (error) {
        // res.statusMessage=
        res.status(400).send(error.message);
    }
}

export async function getGenderCategoryProducts(req, res) {
    try {
        let gender = req.params.gender
        let categoryId = parseInt(req.params.id)
        let products = await productDataModel.getGenderCategoryProducts(gender, categoryId);
        res.json(products)
    } catch (error) {
        // res.statusMessage=
        res.status(400).send(error.message);
    }
}