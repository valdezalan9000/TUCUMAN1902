import { HydratedDocument } from "mongoose";
import { User, UserModel } from "../models/user.model";

const userRepository = {
  create: async (user: User) => {
    return await UserModel.create(user);
  },
  findByEmail: async (email: string): Promise<HydratedDocument<User> | null> => {
    return await UserModel.findOne({ email });
  },
  findById: async (id: string) => {
    return await UserModel.findById(id).select("-password");
  },
  list: async () => {
    return await UserModel.find().select("-password").sort({ createdAt: -1 });
  },
  updateRole: async (id: string, role: User["role"]) => {
    return await UserModel.findByIdAndUpdate(
      id,
      { role },
      { new: true, runValidators: true },
    ).select("-password");
  },
  updateActive: async (id: string, active: boolean) => {
    return await UserModel.findByIdAndUpdate(
      id,
      { active },
      { new: true, runValidators: true },
    ).select("-password");
  },
  updateProfile: async (id: string, data: Partial<User>) => {
    return await UserModel.findByIdAndUpdate(
      id,
      { $set: data },
      { new: true, runValidators: true },
    ).select("-password");
  },
};

export { userRepository };
