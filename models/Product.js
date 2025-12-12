const db = require('../utils/db');

class Product {
  static create(title, description, price, image, category) {
    return db.addProduct({
      title,
      description,
      price,
      image,
      category,
    });
  }

  static getAll() {
    return db.getAllProducts();
  }

  static getById(id) {
    const product = db.getProductById(parseInt(id));
    if (!product) {
      throw new Error('Product not found');
    }
    return product;
  }

  static update(id, updates) {
    const updated = db.updateProduct(parseInt(id), updates);
    if (!updated) {
      throw new Error('Product not found');
    }
    return updated;
  }

  static delete(id) {
    const deleted = db.deleteProduct(parseInt(id));
    if (!deleted) {
      throw new Error('Product not found');
    }
    return true;
  }
}

module.exports = Product;
