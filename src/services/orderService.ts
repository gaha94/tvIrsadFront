import { api } from './api'
import type { CreateOrderPayload } from '../types/checkout'

export const orderService = {
  async createOrder(payload: CreateOrderPayload) {
    const { data } = await api.post('/api/orders', payload)
    return data
  },
}