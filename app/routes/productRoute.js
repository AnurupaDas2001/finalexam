const express = require("express");
const productController = require("../controller/productController");
const router = express.Router();


router.get("/", productController.home);
router.get("/product/slug/:slug", productController.productDetail);

module.exports = router;
