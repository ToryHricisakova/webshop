import express from 'express'
import {
    getAllProducts,
    postProduct,
    getProduct,
    deleteProduct,
    getAllCategories,

    getCategory,
    getProductCategories,

    getGenderCategories,

    getCategoryProducts,
    getGenderProducts,
    getGenderCategoryProducts
} from './productDataController.js'

export const productDataRouter = express.Router();

// middleware specific to this route
productDataRouter.use(express.json())

// product route handlers
productDataRouter.get("/products", getAllProducts);
productDataRouter.post("/products", postProduct);
productDataRouter.get("/products/:id", getProduct);
productDataRouter.delete("/products/:id", deleteProduct);
productDataRouter.get("/products/:gender", getGenderProducts);


// categories route handlers
productDataRouter.get("/categories", getAllCategories);
productDataRouter.get("/categories/gender/:gender", getGenderCategories);
productDataRouter.get("/categories/:id", getCategory);

// productCategories route handlers
productDataRouter.get("/products/:id/categories", getProductCategories);

// sorting by categories or gender or both
productDataRouter.get("/products/categories/:id", getCategoryProducts);
productDataRouter.get("/products/gender/:gender", getGenderProducts);
productDataRouter.get("/products/gender/:gender/categories/:id", getGenderCategoryProducts);