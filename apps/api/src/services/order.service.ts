import { Order } from "../models/order.model";
import { orderRepository } from "../repositories/order.repository";

const orderServices = {
  create: async (order: Order) => {
    return await orderRepository.create(order);
  },
  listByUser: async (userId: string) => {
    return await orderRepository.listByUser(userId);
  },
  list: async () => {
    return await orderRepository.list();
  },
  getById: async (id: string) => {
    return await orderRepository.getById(id);
  },
  savePreference: async (id: string, preferenceId: string) => {
    return await orderRepository.savePreference(id, preferenceId);
  },
  markAsPaid: async (id: string, paymentId: string) => {
    return await orderRepository.markAsPaid(id, paymentId);
  },
};

export { orderServices };
