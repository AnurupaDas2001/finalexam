const express = require("express");
const router = express.Router();
const upload = require("../helper/upload");
const adminController = require("../controller/adminController");

// Dashboard
router.get("/", adminController.dashboard);

// Category Routes
router.get("/categories", adminController.categoryList);
router.get("/categories/add", adminController.categoryAddPage);
router.post("/categories/create", adminController.categoryCreate);
router.get("/categories/edit/:id", adminController.categoryEditPage);
router.post("/categories/edit/:id", adminController.categoryEdit);
router.get("/categories/delete/:id", adminController.categoryDelete);
router.get("/categories/soft-delete/:id", adminController.categorySoftDelete);

// Product Routes
router.get("/products", adminController.productList);
router.get("/products/add", adminController.productAddPage);
router.post("/products/create", upload.single("image"), adminController.productCreate);
router.get("/products/edit/:id", adminController.productEditPage);
router.post("/products/edit/:id", upload.single("image"), adminController.productEdit);
router.get("/products/delete/:id", adminController.productDelete);
router.get("/products/soft-delete/:id", adminController.productSoftDelete);

module.exports = router;
