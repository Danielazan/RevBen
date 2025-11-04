const {
    AddProducts,
    GetAllProducts,
    UpdateProduct,
    UpdateQuantity,
    UpdateQuantitySales,
    // GetProductBranch ,
    DeleteRecord ,
    // GetAllProductsByPage,
    SearchProducts
} = require("../controllers/Product")
const express = require("express")

const router = express.Router()

router.post('/products', AddProducts)

router.get("/products", GetAllProducts)

// router.get("/productsPage",  GetAllProductsByPage)

// router.get("/productsBranch/:Name",     GetProductBranch,
// )
router.get('/Prosearch/:search', SearchProducts);

router.put("/EditProduct", UpdateProduct)

router.put("/productsQty", UpdateQuantity)

router.put("/productsQtySales", UpdateQuantitySales)




router.delete("/products/:id",DeleteRecord)





module.exports = router