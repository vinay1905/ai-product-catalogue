export interface Rating { rate: number; count: number }
export interface Product {
  id: number; title: string; price: number; description: string;
  category: string; image: string; rating?: Rating; featured?: boolean;
}
export interface EnquiryInput { productId: number; name: string; email: string; message: string }
