const {
    AddSales,
    GetAllSales
} = require("../controllers/Sales")
const express = require("express")

const router = express.Router()


router.post('/sales', AddSales)

router.get("/sales",GetAllSales)



module.exports = router