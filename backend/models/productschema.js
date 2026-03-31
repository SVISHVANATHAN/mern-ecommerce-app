const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  productName: {
    type: String,
    required: [true, "Product name is required"],
    trim: true
  },
  price: {
    type: Number,
    required: [true, "Price is required"]
  },
  description: {
    type: String,
    required: [true, "Description is required"]
  },
  category: {
    type: String,
    required: [true, "Category is required"]
  },
  image: {
    type: String,
    required: [true, "Image is required"]
  },
  stock: {
    type: Number,
    default: 1
  }
}, { timestamps: true });

const Product = mongoose.model("Product", productSchema);

module.exports = Product;