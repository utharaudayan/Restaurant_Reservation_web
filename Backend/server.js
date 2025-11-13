import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import { ConnectDB } from "./config/Connect_DB.js"
import router from "./routes/application-routes.js"

const app = express()
dotenv.config()
app.use(cors())
app.use(express.json())
const PORT = process.env.PORT || 5000

//connectiong database
try {
    ConnectDB()

} catch (err) {
    console.log("databse cant connect", err)

}
app.get("/", (req, res) => {
res.send("hi")
})
app.use("/api", router)

app.listen(PORT, () => {
    console.log(`port is running in ${PORT}`)
})