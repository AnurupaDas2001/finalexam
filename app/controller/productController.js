const Product = require("../models/productModel");
const Category = require("../models/categoryModel");

class ProductController {
  // Homepage - list + filter + search
  async home(req, res) {
    try {
      const { q, category } = req.query;

      let filter = { isDeleted: false };
      if (category) filter.category = category;
      if (q) filter.name = { $regex: q, $options: "i" };

      const products = await Product.find(filter).populate("category");
      const categories = await Category.find({ isDeleted: false });

      res.render("frontend/index", {
        title: "Home",
        products,
        categories,
        q,
        category,
      });
    } catch (error) {
      console.log(error);
      res.render("error", { title: "Error" });
    }
  }

  // Product Detail
  async productDetail(req, res) {
    try {
      const { slug } = req.params;
      const product = await Product.findOne({ slug }).populate("category");
      if (!product) return res.render("error", { title: "Not Found" });

      res.render("frontend/productDetail", { title: product.name, product });
    } catch (error) {
      console.log(error);
      res.render("error", { title: "Error" });
    }
  }
}

module.exports = new ProductController();
