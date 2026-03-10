export type ProductCategory =
  | 'Today\'s Deals'
  | 'Electronics'
  | 'Fashion'
  | 'Books'
  | 'Home'
  | 'Beauty'

export type Product = {
  id: string
  title: string
  price: number
  rating: number // 0..5
  ratingCount: number
  category: ProductCategory
  imageUrl: string
  description: string
}


