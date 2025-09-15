const express =require("express")
const userController=require("../controllers/userController")
const router = express.Router()
const verifyJWT = require("../middleware/verifyJWT")
//router.route("/")
router.get("/",verifyJWT, userController.getUser)

router.post("/login",userController.login)
router.post("/register",userController.register)

module.exports=router
