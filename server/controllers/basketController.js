const Basket = require("../models/basket")

const addToBasket = async (req, res) => {
    const { productRef } = req.body
    if (!productRef) {
        return res.status(400).json({ message: "all fields required" })
    }
    const user = req.user._id
    const basket = await Basket.create({
        userRef: user,
        productRef
    })
    if (basket)
        return res.status(201).json({ message: "New basket created!" })
    else
        return res.status(400).json({ message: "Invalid basket" })
}


const getBasket = async (req, res) => {
    const user = req.user._id
    const baskets = await Basket.find().populate("productRef")
    const basket = await baskets.filter(b => b.userRef.toHexString() == user)
    res.json(basket)
}


const deleteBasket = async (req, res) => {
    const id = req.params.id
    const basket = await Basket.findById(id).exec()
    if (!basket)
        return res.status(400).json({ message: "basket not found" })
    const deleted = await basket.deleteOne().lean()
    res.send("basket deleted succesfully")
}

module.exports = { addToBasket, getBasket, deleteBasket }