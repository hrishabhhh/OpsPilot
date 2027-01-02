const express = require("express");

const router = express.Router();

const {
  createProduct,
  getProducts,
} = require("../controllers/productController");

router.post("/create", createProduct);
router.get("/get", getProducts);

module.exports = router;
