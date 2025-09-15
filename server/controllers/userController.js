const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const User = require("../models/User")

const login = async (req, res) => {
    const { name, password } = req.body
    if (!name || !password) {
        return res.status(400).json({ massage: "all fields are required!" })
    }

    const foundUser = await User.findOne({ name}).lean()
    if (!foundUser ) {
        return res.status(401).json({ massage: "unauthourized!" })
    }

    const match = await bcrypt.compare(password, foundUser.password)
    if (!match) {
        return res.status(401).json({ massage: "unauthourized!" })
    }
    const userInfo = {
        _id: foundUser._id,
        name: foundUser.name,
        UserName: foundUser.fullName,
        email: foundUser.email
    }
    const accessToken = jwt.sign(userInfo, process.env.ACCESS_TOKEN_SWCRET)
    res.json(accessToken)
}

const register = async (req, res) => {
    const { name, password, fullName, email, phone,role } = req.body

    if (!name || !password || !fullName || !email) {
        return res.status(400).json({ massage: "name, password,fullName,email required!" })
    }
    const dupliateUser = await User.findOne({ name: name }).lean()
    if (dupliateUser) {
        return res.status(409).json({ massage: "duplicate user" })
    }

    const hashPassword = await bcrypt.hash(password, 10)

    const user = User.create({ name, password: hashPassword, fullName, email, phone,role })
    if (!user) {
        return res.status(400).json({ massage: "bad request!" })
    } 
    res.json({ massage: `user ${User.name} created` })
}

const getUser=async(req,res)=>{
    res.json(req.user);
}

const user=async(req,res)=>{
    const id=req.user.id
    const user=await User.findById(id)
    res.json(user)
}
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           
module.exports = { login, register,getUser,user }