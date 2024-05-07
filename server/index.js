import express from "express";
import cors from 'cors';

import {userDataRouter} from "./webshop/server/users/userDataRoute.js";
import {cartDataRouter} from "./webshop/server/cart/cartDataRoute.js";
import {productDataRouter} from "./webshop/server/products/productDataRoute.js";


const app = express();
const PORT = 3000;

// This is a built-in middleware function in Express. It parses incoming requests with JSON payloads.
app.use(express.json());

// Use CORS middleware to allow all origins
app.use(cors());

// paths '/data' are handled by productRouter
app.use(productDataRouter)

app.get("/", (req, res) => {
    res.send("Server: Running!")
});

// For invalid routes
app.get("*", (req, res) => {
    res.send("404! This is an invalid URL.");
});

app.listen(PORT, function (err) {
    if (err) console.log("Error in server setup");
    console.log("Server listening on Port", PORT);
});