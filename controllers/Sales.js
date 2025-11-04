const { Sale } = require("../models/Sales");

const fs = require("fs");
const path = require("path");



const AddSales = async (req, res) => {
  

  const { SalesNum, Items,TotalAmount,SoldBy,BranchName } = req.body;

  try {

    const customer = await Sale.create({
        SalesNum,Items,TotalAmount,SoldBy,BranchName:"None"
    }).then((result) => {
      res.status(200).json(result);
      return result;
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const GetAllSales= async (req, res) => {
  try {
    const branch = await Sale.findAll().then((result) => {
      res.status(200).json(result);
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const GetAllSalesByPage = async (req, res) => {
  const PageNo = Number.parseInt(req.query.page)
    const sizeNo = Number.parseInt(req.query.size)

    let page = 0

    if(!Number.isNaN(PageNo) && PageNo > 0){
        page =PageNo
    }

    let size =5
    if(!Number.isNaN(sizeNo) && sizeNo > 0 && sizeNo < 500){
        size = sizeNo
    }

  try {
    const branch = await Sale.findAndCountAll({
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

const GetSingleSales = async(req,res)=>{
  const BranchId = req.params.id
  
  try {

    const Getone = await Sale.findOne({where: {id:BranchId}}).then(result =>{
      res.status(200).json({result})
    })
  } catch (error) {
    res.status(400).json({error:error.message})
  }

}



const DeleteRecord = async (req, res) => {
  try {
    const { id } = req.params;
    
    const branch = await Sale.destroy({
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
    AddSales,
    GetAllSales ,
    GetAllSalesByPage,
    DeleteRecord ,
    GetSingleSales
};
