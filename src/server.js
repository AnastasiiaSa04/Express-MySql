import express from "express"
import cors from "cors"
import mainRouter from "./routers/products.router.js"
import notFound from "./middlewares/notFound.js"
import {connectDatabase} from "./connectToDatabase/db.js"

const startServer = () => {
    const app = express()
    app.use(cors())
    app.use(express.json())
    connectDatabase()

    app.use("/products", mainRouter)

    app.use(notFound)

    const port = Number(process.env.PORT) || 3000
    app.listen(port,()=> console.log(`Server running on ${port} port`))

}


export default startServer;