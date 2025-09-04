import { Product, Category } from '@/types/product';

export const categories: Category[] = [
  {
    id: '1',
    name: 'Electronics',
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=300&fit=crop',
    productCount: 156
  },
  {
    id: '2',
    name: 'Fashion',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop',
    productCount: 243
  },
  {
    id: '3',
    name: 'Home & Garden',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop',
    productCount: 89
  },
  {
    id: '4',
    name: 'Sports',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop',
    productCount: 67
  },
  {
    id: '5',
    name: 'Books',
    image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop',
    productCount: 134
  },
  {
    id: '6',
    name: 'Beauty',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=300&fit=crop',
    productCount: 78
  }
];

export const products: Product[] = [
  {
    id: '1',
    name: 'Wireless Bluetooth Headphones',
    price: 89.99,
    originalPrice: 129.99,
    description: 'Premium wireless headphones with active noise cancellation and 30-hour battery life. Perfect for music lovers and professionals.',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&h=600&fit=crop'
    ],
    category: 'Electronics',
    rating: 4.5,
    reviewCount: 128,
    inStock: true,
    brand: 'AudioTech',
    tags: ['wireless', 'bluetooth', 'noise-cancelling']
  },
  {
    id: '2',
    name: 'Minimalist Watch',
    price: 199.99,
    description: 'Elegant minimalist watch with leather strap. Timeless design that complements any outfit.',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&h=600&fit=crop'
    ],
    category: 'Fashion',
    rating: 4.8,
    reviewCount: 89,
    inStock: true,
    brand: 'TimeClassic',
    tags: ['watch', 'minimalist', 'leather']
  },
  {
    id: '3',
    name: 'Smart Fitness Tracker',
    price: 149.99,
    originalPrice: 199.99,
    description: 'Advanced fitness tracker with heart rate monitoring, GPS, and 7-day battery life. Track your health goals.',
    images: [
      'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=600&h=600&fit=crop'
    ],
    category: 'Sports',
    rating: 4.3,
    reviewCount: 156,
    inStock: true,
    brand: 'FitPro',
    tags: ['fitness', 'tracker', 'health', 'gps']
  },
  {
    id: '4',
    name: 'Organic Cotton T-Shirt',
    price: 29.99,
    description: 'Comfortable organic cotton t-shirt. Sustainable fashion that feels great and looks amazing.',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=600&h=600&fit=crop'
    ],
    category: 'Fashion',
    rating: 4.6,
    reviewCount: 234,
    inStock: true,
    brand: 'EcoWear',
    tags: ['organic', 'cotton', 'sustainable']
  },
  {
    id: '5',
    name: 'Ceramic Plant Pot Set',
    price: 45.99,
    description: 'Beautiful set of 3 ceramic plant pots with drainage holes. Perfect for your indoor garden.',
    images: [
      'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&h=600&fit=crop'
    ],
    category: 'Home & Garden',
    rating: 4.7,
    reviewCount: 67,
    inStock: true,
    brand: 'GreenHome',
    tags: ['ceramic', 'plants', 'home-decor']
  },
  {
    id: '6',
    name: 'Professional Camera Lens',
    price: 599.99,
    originalPrice: 799.99,
    description: 'High-quality 50mm prime lens for professional photography. Sharp images with beautiful bokeh.',
    images: [
      'https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=600&h=600&fit=crop'
    ],
    category: 'Electronics',
    rating: 4.9,
    reviewCount: 45,
    inStock: true,
    brand: 'LensMaster',
    tags: ['camera', 'lens', 'photography', 'professional']
  },
  {
    id: '7',
    name: 'Yoga Mat Premium',
    price: 79.99,
    description: 'Non-slip premium yoga mat with alignment lines. Perfect grip and cushioning for all yoga practices.',
    images: [
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1506629905607-d9b1f5a8b8b8?w=600&h=600&fit=crop'
    ],
    category: 'Sports',
    rating: 4.4,
    reviewCount: 112,
    inStock: true,
    brand: 'ZenFit',
    tags: ['yoga', 'fitness', 'non-slip', 'premium']
  },
  {
    id: '8',
    name: 'Artisan Coffee Beans',
    price: 24.99,
    description: 'Single-origin artisan coffee beans, medium roast. Rich flavor profile with notes of chocolate and caramel.',
    images: [
      'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=600&h=600&fit=crop'
    ],
    category: 'Food',
    rating: 4.8,
    reviewCount: 89,
    inStock: true,
    brand: 'RoastCraft',
    tags: ['coffee', 'artisan', 'single-origin', 'medium-roast']
  }
];