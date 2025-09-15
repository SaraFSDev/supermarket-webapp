require("dotenv").config()
const express = require("express")
const cors = require("cors")
const corsOptions = require("./config/corsOptions")
const connectDB = require("./config/dbConn")
const { mongoose } = require("mongoose")
const app = express()
connectDB()
const PORT = process.env.PORT || 3254

app.use(express.json())
app.use(express.static("public"))
app.use(cors(corsOptions))
app.use('/api/user', require('./routes/userRoute'))
app.use("/api/product", require("./routes/productRoute"))
app.use("/api/basket", require("./routes/basketRoute"))

mongoose.connection.once('open', () => {
    console.log('connected to mongoDB')
    app.listen(PORT, () => console.log(`server running on ${PORT}`))

})
mongoose.connection.on('error', err => {
    console.log(err);
})
