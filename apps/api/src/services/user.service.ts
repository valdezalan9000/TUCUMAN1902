import { HydratedDocument } from "mongoose";
import { User } from "../models/user.model";
import { userRepository } from "../repositories/user.repository";

const userServices = {
  create: async (user: User) => {
    return await userRepository.create(user);
  },
  findByEmail: async (email: string): Promise<HydratedDocument<User> | null> => {
    return await userRepository.findByEmail(email);
  },
  findById: async (id: string) => {
    return await userRepository.findById(id);
  },
  list: async () => {
    return await userRepository.list();
  },
  updateRole: async (id: string, role: User["role"]) => {
    return await userRepository.updateRole(id, role);
  },
  updateActive: async (id: string, active: boolean) => {
    return await userRepository.updateActive(id, active);
  },
  updateProfile: async (id: string, data: Partial<User>) => {
    return await userRepository.updateProfile(id, data);
  },
};

export { userServices };
