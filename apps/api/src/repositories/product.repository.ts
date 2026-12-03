import { Product, ProductModel } from "../models/product.model";

const productRepository = {
  create: async (product: Product) => {
    await ProductModel.create(product);
  },
  getById: async (id: string): Promise<Product | null> => {
    return await ProductModel.findById(id);
  },
  update: async (id: string, product: Partial<Product>) => {
    return await ProductModel.findByIdAndUpdate(
      id,
      { $set: product },
      { new: true, runValidators: true },
    );
  },
  deleteById: async (id: string): Promise<Product | null> => {
    return await ProductModel.findByIdAndDelete(id);
  },
  list: async (
    page: number,
    limit: number,
    name?: string,
  ): Promise<{ results: Product[]; total: number }> => {
    const filter = name ? { name: { $regex: name, $options: "i" } } : {};
    const results = await ProductModel.find(filter)
      .populate("category_id", "name")
      .populate("createdBy_id", "name lastname")
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);
    const total = await ProductModel.countDocuments(filter);
    return { results, total };
  },
  countByCategory: async (categoryId: string): Promise<number> => {
    return await ProductModel.countDocuments({ category_id: categoryId });
  },
  decreaseStock: async (items: Array<{ product_id: unknown; quantity: number }>) => {
    await ProductModel.bulkWrite(
      items.map((item) => ({
        updateOne: {
          filter: { _id: item.product_id },
          update: { $inc: { stock: -item.quantity } },
        },
      })),
    );
  },
};

export { productRepository };
