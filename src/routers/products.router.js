import { Router } from "express";
import Product from "../connectToDatabase/models/product.js"

const productsRouter = Router();

productsRouter.get("/", async (req, res) => {
  try {

    // Это было к третьему заданию вывести (например, "Hello, World!"). 
    // Я оставила закоментированным , так как это было выполненным заданием
    
    // res.send("Hello, happy to see you bogeyman)))!"); 

    const products = await Product.findAll()
    res.json(products)
  } catch (error) {
    console.error("Error GET /products:", error);
    res.status(500).json({ message: "Server error" });
  }
});

productsRouter.post("/", async (req, res) => {
  try {
    const {category, price} = req.body;

    if (!category || !price) {
      return res.status(400).json({ message: "Name and price are required" });
    }

    const newProduct = await Product.create({category, price})


    res.json({
      message: "Product added successfull",
      product: newProduct,
    });
  } catch (error) {
    console.error("Error POST /products:", error);
    res.status(500).json({ message: "Server error woth Post request" });
  }
});

export default productsRouter;
