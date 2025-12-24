import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/Product.js";

dotenv.config();

const products = [
  {
    name: "iPhone 15 Pro",
    price: 1299,
    image: "https://via.placeholder.com/300",
    description: "Latest Apple flagship phone",
  },
  {
    name: "Samsung Galaxy S24",
    price: 1199,
    image: "https://via.placeholder.com/300",
    description: "Powerful Android smartphone",
  },
  {
    name: "MacBook Pro",
    price: 2499,
    image: "https://via.placeholder.com/300",
    description: "Professional laptop for developers",
  },
];

const seedDB = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/ecommerce");

    console.log("MongoDB connected");

    await Product.deleteMany();
    console.log("Old products removed");

    await Product.insertMany(products);
    console.log("Products seeded successfully");

    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedDB();
