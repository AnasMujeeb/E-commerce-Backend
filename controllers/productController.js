const Product = require('../models/product.js');
const getProducts = async(req,res)=>{
    try{
        const products = await Product.find({});
        res.status(200).json(products);


    }catch(error){
        res.status(500).json({
            message: error.message
        })
    }

};

const getproductById = async(req,res)=>{
    try{
        const product = await Product.findById(req.params.id);
        if(product){
            res.status(200).json(product);

        }else{
            res.status(404).json({
                message : "product not found"
            })
        }
    }catch(error){
        res.status(500).json({
            message : error.message
        })
    }
    
};
const createProduct = async(req,res)=>{
    try{
        const {name,price,image,brand,category,description,reviews,numReviews, countInStock} = req.body;
        const product = new Product({
            user : req.user._id,
            name,price,image,brand,category,description,reviews,numReviews,countInStock
        });
        const createdProduct = await product.save();
        res.status(201).json(createdProduct);
    }catch(error){
        res.status(500).json({
            error : error.message
        })
    }
};
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (product) {
      await product.deleteOne();
      res.status(200).json({
        message: "Product deleted successfully",
      });
    } else {
      res.status(404).json({
        message: "Product not found",
      });
    }
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const updateProduct = async (req, res) => {
  try {
    const { name, price, description, image, brand, category, countInStock } = req.body;

    const product = await Product.findById(req.params.id);

    if (product) {
      product.name = name || product.name;
      product.price = price || product.price;
      product.description = description || product.description;
      product.image = image || product.image;
      product.brand = brand || product.brand;
      product.category = category || product.category;
      product.countInStock = countInStock !== undefined ? countInStock : product.countInStock;

      const updatedProduct = await product.save();
      res.status(200).json(updatedProduct);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
module.exports = {
  getProducts,
  getproductById,
  createProduct,
  updateProduct,
  deleteProduct,
};

