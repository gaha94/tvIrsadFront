export interface CartItem {
  id: number
  slug: string
  code: string
  name: string
  price: number
  quantity: number
  main_image?: string | null
  brand_name?: string | null
  available_stock: number
  in_stock: boolean
}