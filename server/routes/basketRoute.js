const express=require("express")
const router=express.Router()
const basketController=require("../controllers/basketController")
const verifyJWT = require("../middleware/verifyJWT")
router.use(verifyJWT)
router.get("/",basketController.getBasket)
router.post("/",basketController.addToBasket)
router.delete("/:id",basketController.deleteBasket)

module.exports=router