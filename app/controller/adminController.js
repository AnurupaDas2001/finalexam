const Product = require("../models/productModel");
const Category = require("../models/categoryModel");
const fs = require("fs");
const path = require("path");
const slugify = require("slugify");

class AdminController {

  // 🏠 Dashboard
  async dashboard(req, res) {
    try {
      const totalProducts = await Product.countDocuments({ isDeleted: false });
      const totalCategories = await Category.countDocuments({ isDeleted: false });
      res.render("admin/dashboard", {
        title: "Admin Dashboard",
        totalProducts,
        totalCategories,
        message: req.flash("message")
      });
    } catch (err) {
      console.log(err);
      res.render("error", { title: "Error" });
    }
  }

  // 📂 CATEGORY MANAGEMENT ---------------------

  async categoryList(req, res) {
    try {
      const categories = await Category.find({ isDeleted: false });
      res.render("admin/categoryList", {
        title: "Category List",
        data: categories,
        message: req.flash("message")
      });
    } catch (err) { console.log(err); }
  }

  async categoryAddPage(req, res) {
    res.render("admin/categoryAdd", {
      title: "Add Category",
      message: req.flash("message")
    });
  }

  async categoryCreate(req, res) {
    try {
      const { name } = req.body;
      if (!name) {
        req.flash("message", "Category name is required");
        return res.redirect("/admin/categories/add");
      }
      const slug = slugify(name, { lower: true });
      await Category.create({ name, slug });
      req.flash("message", "Category added successfully");
      res.redirect("/admin/categories");
    } catch (err) {
      console.log(err);
      req.flash("message", "Error creating category");
      res.redirect("/admin/categories/add");
    }
  }

  async categoryEditPage(req, res) {
    const category = await Category.findById(req.params.id);
    res.render("admin/categoryEdit", {
      title: "Edit Category",
      category,
      message: req.flash("message")
    });
  }

  async categoryEdit(req, res) {
    try {
      const { name } = req.body;
      const slug = slugify(name, { lower: true });
      await Category.findByIdAndUpdate(req.params.id, { name, slug });
      req.flash("message", "Category updated successfully");
      res.redirect("/admin/categories");
    } catch (err) {
      console.log(err);
    }
  }

  async categoryDelete(req, res) {
    try {
      await Category.findByIdAndUpdate(req.params.id, { isDeleted: true });
      req.flash("message", "Category deleted successfully");
      res.redirect("/admin/categories");
    } catch (err) {
      console.log(err);
    }
  }

  async categorySoftDelete(req, res) {
  try {
    await Category.findByIdAndUpdate(req.params.id, { isDeleted: true });
    req.flash("message", "Category soft-deleted successfully");
    res.redirect("/admin/categories");
  } catch (err) {
    console.log(err);
    req.flash("message", "Error soft-deleting category");
    res.redirect("/admin/categories");
  }
}


  // 📦 PRODUCT MANAGEMENT ----------------------

  async productList(req, res) {
    try {
      const products = await Product.find({ isDeleted: false }).populate("category");
      res.render("admin/productList", {
        title: "Product List",
        data: products,
        message: req.flash("message")
      });
    } catch (err) { console.log(err); }
  }

  async productAddPage(req, res) {
    const categories = await Category.find({ isDeleted: false });
    res.render("admin/productAdd", {
      title: "Add Product",
      categories,
      message: req.flash("message")
    });
  }

async productCreate(req, res) {
  try {
    let { name, category, description } = req.body;

    // Trim spaces
    name = name.trim();
    category = category.trim();
    description = description ? description.trim() : '';

    // Remove any trailing dots
    description = description.replace(/\.+$/, '');

    if (!name || !category) {
      req.flash("message", "All fields are required");
      return res.redirect("/admin/products/add");
    }

    const slug = slugify(name, { lower: true });
    const image = req.file ? req.file.filename : "";

    await Product.create({ name, slug, category, description, image });
    req.flash("message", "Product added successfully");
    res.redirect("/admin/products");
  } catch (err) {
    console.log(err);
    req.flash("message", "Error adding product");
    res.redirect("/admin/products/add");
  }
}


  async productEditPage(req, res) {
    const product = await Product.findById(req.params.id);
    const categories = await Category.find({ isDeleted: false });
    res.render("admin/productEdit", {
      title: "Edit Product",
      product,
      categories,
      message: req.flash("message")
    });
  }

  async productEdit(req, res) {
    try {
      const { name, category, description } = req.body;
      const product = await Product.findById(req.params.id);

      // Handle image
      let image = product.image;
      if (req.file) {
        // Delete old image
        if (image && fs.existsSync(`public/uploads/${image}`)) {
          fs.unlinkSync(`public/uploads/${image}`);
        }
        image = req.file.filename;
      }

      const slug = slugify(name, { lower: true });
      await Product.findByIdAndUpdate(req.params.id, { name, slug, category, description, image });
      req.flash("message", "Product updated successfully");
      res.redirect("/admin/products");
    } catch (err) {
      console.log(err);
    }
  }

  async productDelete(req, res) {
    try {
      const product = await Product.findById(req.params.id);
      if (product.image && fs.existsSync(`public/uploads/${product.image}`)) {
        fs.unlinkSync(`public/uploads/${product.image}`);
      }
      await Product.findByIdAndUpdate(req.params.id, { isDeleted: true });
      req.flash("message", "Product deleted successfully");
      res.redirect("/admin/products");
    } catch (err) {
      console.log(err);
    }
  }

  async productSoftDelete(req, res) {
  try {
    await Product.findByIdAndUpdate(req.params.id, { isDeleted: true });
    req.flash("message", "Product soft-deleted successfully");
    res.redirect("/admin/products");
  } catch (err) {
    console.log(err);
    req.flash("message", "Error soft-deleting product");
    res.redirect("/admin/products");
  }
}
}

module.exports = new AdminController();
