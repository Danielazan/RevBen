const {Model, DataTypes } = require("sequelize")

const sequelize = require("../database")

class  Sale extends Model{}


 Sale.init({
      SalesNum: {
        type: DataTypes.STRING,
        allowNull: false
      },
      Items:{
        type: DataTypes.JSON, 
        allowNull:false
      },
      TotalAmount:{
        type:DataTypes.INTEGER,
        allowNull:false
      },
      SoldBy:{
        type: DataTypes.STRING,
        allowNull:false
      },
       BranchName: {
        type: DataTypes.STRING,
        allowNull: false
      },
    }, {
      sequelize, // Pass the sequelize instance
      modelName: 'Sales' // Set the model name
    });


module.exports = {Sale};
