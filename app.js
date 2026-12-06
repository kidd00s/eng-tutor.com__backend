import "dotenv/config"
import express from "express"
import { checkCors } from "./src/middlewares/server.middleware.js"
import { serverConfig } from "./src/config/server.config.js"
import { requestRouter } from "./src/routes/request.router.js"
import { themeRouter } from "./src/routes/theme.router.js"
import { articleRouter } from "./src/routes/article.router.js"
import {connectDB} from "./src/config/db.config.js"
import { testRouter } from "./src/routes/test.router.js"
import { authRouter } from "./src/routes/auth.router.js"
import { createFirstAdmin } from "./src/scripts/createFirstAdmin.js"
import { errorHandler } from "./src/middlewares/errorHandler.middleware.js"


let server = null

const app = express()


app.use(express.json())
app.use(checkCors)
app.use("/test", testRouter)
app.use("/auth", authRouter)
app.use("/request", requestRouter)
app.use("/theme", themeRouter)
app.use("/article", articleRouter)

app.use(errorHandler)


async function startServer() {
    try {
        console.log("Starting server...")

        console.log("Connect to MongoDB...")
        connectDB()

        server = app.listen(serverConfig.PORT, () => {
            createFirstAdmin()
            console.log(`Server is running on port ${serverConfig.PORT}`)
        })
    } catch (error) {
        console.log(`[main file]: Failed to start services ${error.message}`)
        process.exit(1)
    }
}

startServer()