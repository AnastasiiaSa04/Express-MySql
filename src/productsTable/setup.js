import {sequelize, connectDatabase} from "../connectToDatabase/db.js";
import {Product} from "../connectToDatabase/models/product.js"

async function setup () {
    await connectDatabase()

    try {
        await Product.sync({forse:false});
        console.log("Table products is ready");
    } catch (error) {
        console.error("Error creating table", error)
    }
}

setup()