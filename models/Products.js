const {Model, DataTypes } = require("sequelize")

const sequelize = require("../database")

class  Product extends Model{}


 Product.init({
      Name: {
        type: DataTypes.STRING,
        allowNull: false
      },
      BarCode: {
        type: DataTypes.STRING,
        allowNull: false
      },
      Price: {
        type:DataTypes.INTEGER,
        allowNull: false
      },
      Quantity:{
        type:DataTypes.INTEGER,
        allowNull:false
      },
      Previous_Qty:{
        type:DataTypes.INTEGER,
        allowNull:false
      },
      NewQtyAdded:{
        type:DataTypes.INTEGER,
        allowNull:false
      },
       BranchName: {
        type: DataTypes.STRING,
        allowNull: false
      },
    }, {
      sequelize, // Pass the sequelize instance
      modelName: 'Products' // Set the model name
    });





module.exports = Product;
