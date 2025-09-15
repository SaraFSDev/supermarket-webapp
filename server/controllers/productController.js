const Product = require("../models/Product")
const Basket = require("../models/basket")

const addProduct = async (req, res) => {
    const { code, name, company, category, picture, price } = req.body
    try {
        const product = await Product.create({
            code,
            name,
            company,
            category,
            picture,
            price
        })
        return res.json(product)
    }
    catch (error) {
        return res.status(409).json({ massage: "duplicate code" })
    }
}


const updateProduct = async (req, res) => {
    const { id, name, company, category, picture, price } = req.body
    const product = await Product.findById(id)
        product.name = name,
        product.company = company,
        product.category = category,
        product.picture = picture,
        product.price = price
    await product.save()
    res.json(product)
}

const getProducts = async (req, res) => {
    const product = await Product.find().lean()
    res.json(product)
}

const deleteProduct = async (req, res) => {
    const id = req.params.id
    const product = await Product.findById(id)
    const deleted = await product.deleteOne()
    const baskets = await Basket.find({ productRef: id })
    baskets.map(async (basket) => {
        await basket.deleteOne();
    })
    res.json("product deleted succesfully!")
}

module.exports = { addProduct, updateProduct, getProducts, deleteProduct }