export interface CheckoutFormData {
  first_name: string
  last_name: string
  email: string
  phone: string

  department: string
  province: string
  district: string
  address_line1: string
  address_line2: string
  reference_text: string

  payment_method: 'cash_on_delivery'
  notes: string
}

export interface CreateOrderPayload {
  customer: {
    first_name: string
    last_name: string
    email: string
    phone: string
  }
  shipping: {
    department: string
    province: string
    district: string
    address_line1: string
    address_line2: string
    reference_text: string
  }
  items: Array<{
    product_id: number
    quantity: number
  }>
  payment_method: 'cash_on_delivery'
  notes: string
}