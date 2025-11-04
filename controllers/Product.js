const Product = require("../models/products");
const { Op } = require('sequelize');
const fs = require("fs");
const path = require("path");



const AddProducts = async (req, res) => {

  const { Name, Quantity,BarCode,Price } = req.body;

  try {
    const products = await Product.create({
      Name,
      Quantity,
      Previous_Qty: 0,
      NewQtyAdded: Quantity,
      BarCode,
      Price,
      BranchName:"None"
    }).then((result) => {
      res.status(200).json(result);
      return result;
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const GetAllProducts = async (req, res) => {
  try {
    const products = await Product.findAll().then((result) => {
      res.status(200).json(result);
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const GetAllProductsByPage = async (req, res) => {
  const PageNo = Number.parseInt(req.query.page)
    const sizeNo = Number.parseInt(req.query.size)

    let page = 0

    if(!Number.isNaN(PageNo) && PageNo > 0){
        page =PageNo
    }

    let size =5
    if(!Number.isNaN(sizeNo) && sizeNo > 0 && sizeNo < 400){
        size = sizeNo
    }

  try {
    const products = await Product.findAndCountAll({
      order: [["createdAt", "DESC"]],
     // This replaces the reverse() method
        limit:size,
        offset:page *size
    }).then((result) => {
      res.status(200).json(result.rows);
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const SearchProducts = async (req, res) => {
  try {
    const search = req.params.search; 

    const PageNo = Number.parseInt(req.query.page)
    const sizeNo = Number.parseInt(req.query.size)

    let page = 0

    if(!Number.isNaN(PageNo) && PageNo > 0){
        page =PageNo
    }

    let size =5
    if(!Number.isNaN(sizeNo) && sizeNo > 0 && sizeNo < 400){
        size = sizeNo
    }

    const products = await Product.findAndCountAll({
      order: [["createdAt", "DESC"]],

      where: {
        Name: {
          [Op.like]: `%${search}%`
        }
      },
      // This replaces the reverse() method
      limit:size,
      offset:page *size
    });

    res.status(200).json(products.rows);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const GetProductBranch = async(req,res)=>{
  const BranchName= req.params.Name
  
  try {

    const Getone = await Product.findAll({where: {BranchName:BranchName}}).then(result =>{
      res.status(200).json(result)
    })
  } catch (error) {
    res.status(400).json({error:error.message})
  }

}

const UpdateProduct = async (req, res) => {


  const {productid, Price,BarCode } = req.body;


  try {
    // Fetch the existing product to get the current image path
    const preproduct = await Product.findOne({ where: { id: productid } });

    if (!preproduct) {
      return res.status(404).json({ error: "Product not found" });
    }

    

    // Update the database with the new image path
    Product.update(
      {
        BarCode,
        Price,
      },
      { where: { id: productid } }
    )
      .then(() => {
        res.status(200).json({ message: "Record updated successfully" });
      })
      .catch((dbError) => {
        res.status(500).json({ error: dbError.message });
      });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const UpdateQuantity = async (req, res) => {


  const {productid, Quantity } = req.body;


  try {
    // Fetch the existing product to get the current image path
    const preproduct = await Product.findOne({ where: { id: productid } });

    if (!preproduct) {
      return res.status(404).json({ error: "Product not found" });
    }

    Previous_ProductQty = await preproduct.Quantity;

    // Update the database with the new image path
    Product.update(
      {
        Quantity: preproduct.Quantity + Quantity,
        Previous_Qty: Previous_ProductQty,
        NewQtyAdded: Quantity,
      },
      { where: { id: productid } }
    )
      .then(() => {
        res.status(200).json({ message: "Record updated successfully" });
      })
      .catch((dbError) => {
        res.status(500).json({ error: dbError.message });
      });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const UpdateQuantitySales = async (req, res) => {
  const { productid, Quantity } = req.body

  try {
    // Fetch the existing product to get the current image path
    const preproduct = await Product.findOne({ where: { id: productid } });

    if (!preproduct) {
      return res.status(404).json({ error: "Product not found" });
    }

    Previous_ProductQty = await preproduct.Quantity;

    // Update the database with the new image path
    Product.update(
      {
        Quantity: preproduct.Quantity - Quantity,
        Previous_Qty: Previous_ProductQty,
      },
      { where: { id: productid } }
    )
      .then(() => {
        res.status(200).json({ message: "Record updated successfully" });
      })
      .catch((dbError) => {
        res.status(500).json({ error: dbError.message });
      });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const DeleteRecord = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.destroy({
      where: { id },
      cascade: true,
    }).then((result) => {
      res.status(200).json({ message: "Record deleted successfully" });
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

module.exports = {
  AddProducts,
  GetAllProducts,
  UpdateQuantity,
  UpdateQuantitySales,
  UpdateProduct ,
  DeleteRecord ,
  // GetAllProductsByPage,
  SearchProducts
};
