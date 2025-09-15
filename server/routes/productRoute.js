const express=require("express")
const router=express.Router()
const verifyJWT = require("../middleware/verifyJWT")

const productController=require("../controllers/productController")
router.get("/",productController.getProducts)
router.post("/",verifyJWT,productController.addProduct)
router.put("/",verifyJWT,productController.updateProduct)
router.delete("/:id",verifyJWT,productController.deleteProduct)

module.exports=router