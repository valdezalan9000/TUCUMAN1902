import { model, Schema } from "mongoose";

interface Category {
  name: string;
  description: string;
  active: boolean;
}

const categorySchema = new Schema<Category>(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      minlength: 2,
      maxlength: 60,
    },
    description: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 300,
    },
    active: {
      type: Boolean,
      required: true,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

const CategoryModel = model<Category>("Category", categorySchema);

export type { Category };
export { CategoryModel };
