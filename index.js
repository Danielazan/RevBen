const express = require("express")
const cors = require("cors")
const helmet = require("helmet")
const sequelize = require('./database')
const path = require("path")

const Products = require("./routes/Products")
const User = require("./routes/User")
const Sales = require("./routes/Sales")

require("dotenv").config()
app = express()

app.use(express.urlencoded({ extended: false }));
// app.use(cors())
// // app.use(helmet())
app.use(express.json())

app.use('/api',Products)
app.use("/api",User)
app.use("/api",Sales)

sequelize.sync({ alter: true }).then(()=>{
    app.listen(process.env.PORT,(req,res)=>{
        console.log(`Listening at port ${process.env.PORT}`)
    })
})
