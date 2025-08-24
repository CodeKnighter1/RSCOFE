import { Product, ProductSize, ProductOption } from '../types/product';

// Common sizes for different categories
const coffeeSizes: ProductSize[] = [
  { id: 'small', name: 'Small', price: -5000, volume: '250ml', description: 'Perfect for a quick boost' },
  { id: 'medium', name: 'Medium', price: 0, volume: '350ml', description: 'Most popular choice' },
  { id: 'large', name: 'Large', price: 8000, volume: '450ml', description: 'Maximum satisfaction' }
];

const teaSizes: ProductSize[] = [
  { id: 'small', name: 'Small', price: -3000, volume: '200ml', description: 'Light and refreshing' },
  { id: 'medium', name: 'Medium', price: 0, volume: '300ml', description: 'Perfect balance' },
  { id: 'large', name: 'Large', price: 5000, volume: '400ml', description: 'Full experience' }
];

const dessertSizes: ProductSize[] = [
  { id: 'single', name: 'Single', price: 0, description: 'One piece' },
  { id: 'double', name: 'Double', price: 12000, description: 'Two pieces' }
];

// Common options for different categories
const coffeeOptions: ProductOption[] = [
  {
    id: 'milk',
    name: 'Milk Type',
    type: 'single',
    required: true,
    choices: [
      { id: 'regular', name: 'Regular Milk', price: 0 },
      { id: 'coconut', name: 'Coconut Milk', price: 3000 },
      { id: 'soy', name: 'Soy Milk', price: 2500 },
      { id: 'almond', name: 'Almond Milk', price: 4000 }
    ]
  },
  {
    id: 'sweetener',
    name: 'Sweetener',
    type: 'single',
    required: false,
    choices: [
      { id: 'none', name: 'No Sugar', price: 0 },
      { id: 'sugar', name: 'Regular Sugar', price: 0 },
      { id: 'honey', name: 'Honey', price: 2000 },
      { id: 'stevia', name: 'Stevia', price: 1500 }
    ]
  }
];

const teaOptions: ProductOption[] = [
  {
    id: 'sweetener',
    name: 'Sweetener',
    type: 'single',
    required: false,
    choices: [
      { id: 'none', name: 'No Sugar', price: 0 },
      { id: 'sugar', name: 'Regular Sugar', price: 0 },
      { id: 'honey', name: 'Honey', price: 2000 },
      { id: 'lemon', name: 'Lemon', price: 1000 }
    ]
  }
];

const dessertOptions: ProductOption[] = [
  {
    id: 'topping',
    name: 'Toppings',
    type: 'multiple',
    required: false,
    choices: [
      { id: 'chocolate', name: 'Chocolate Sauce', price: 2000 },
      { id: 'caramel', name: 'Caramel Sauce', price: 2000 },
      { id: 'nuts', name: 'Mixed Nuts', price: 3000 },
      { id: 'cream', name: 'Whipped Cream', price: 2500 }
    ]
  }
];

export const products: Product[] = [
  {
    id: '1',
    name: 'Espresso Classic',
    category: 'coffee',
    price: 25000, // Base price for medium
    originalPrice: 30000,
    image: 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Rich and bold espresso shot',
    rating: 4.8,
    isPopular: true,
    sizes: coffeeSizes,
    options: coffeeOptions
  },
  {
    id: '2',
    name: 'Cappuccino Supreme',
    category: 'coffee',
    price: 35000,
    image: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Perfect blend of espresso and steamed milk',
    rating: 4.9,
    isPopular: true,
    sizes: coffeeSizes,
    options: coffeeOptions
  },
  {
    id: '3',
    name: 'Green Tea Organic',
    category: 'tea',
    price: 20000,
    image: 'https://images.pexels.com/photos/1638280/pexels-photo-1638280.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Fresh organic green tea leaves',
    rating: 4.6,
    sizes: teaSizes,
    options: teaOptions
  },
  {
    id: '4',
    name: 'Chocolate Croissant',
    category: 'dessert',
    price: 18000,
    originalPrice: 22000,
    image: 'https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Buttery croissant with rich chocolate filling',
    rating: 4.7,
    sizes: dessertSizes,
    options: dessertOptions
  },
  {
    id: '5',
    name: 'Latte Art Special',
    category: 'coffee',
    price: 40000,
    image: 'https://images.pexels.com/photos/324028/pexels-photo-324028.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Beautiful latte art with premium coffee',
    rating: 4.9,
    sizes: coffeeSizes,
    options: coffeeOptions
  },
  {
    id: '6',
    name: 'Earl Grey Premium',
    category: 'tea',
    price: 25000,
    image: 'https://images.pexels.com/photos/1417945/pexels-photo-1417945.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Classic Earl Grey with bergamot',
    rating: 4.5,
    sizes: teaSizes,
    options: teaOptions
  },
  {
    id: '7',
    name: 'Coffee Bean Pack',
    category: 'pack',
    price: 120000,
    originalPrice: 150000,
    image: 'https://images.pexels.com/photos/4041279/pexels-photo-4041279.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Premium coffee beans - 1kg pack',
    rating: 4.8,
    sizes: [
      { id: '500g', name: '500g Pack', price: -50000, description: 'Perfect for trying' },
      { id: '1kg', name: '1kg Pack', price: 0, description: 'Most popular' },
      { id: '2kg', name: '2kg Pack', price: 80000, description: 'Best value' }
    ]
  },
  {
    id: '8',
    name: 'Handmade Cookies',
    category: 'handmade',
    price: 15000,
    image: 'https://images.pexels.com/photos/890577/pexels-photo-890577.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Fresh handmade cookies with love',
    rating: 4.6,
    sizes: [
      { id: '3pcs', name: '3 pieces', price: -5000, description: 'Small treat' },
      { id: '6pcs', name: '6 pieces', price: 0, description: 'Perfect sharing' },
      { id: '12pcs', name: '12 pieces', price: 18000, description: 'Family pack' }
    ]
  }
];

export const offers = [
  {
    id: '1',
    title: 'Buy 2 Get 1 Free',
    subtitle: 'On all coffee drinks',
    image: 'https://images.pexels.com/photos/1833306/pexels-photo-1833306.jpeg?auto=compress&cs=tinysrgb&w=600',
    discount: '33% OFF'
  },
  {
    id: '2',
    title: 'Morning Special',
    subtitle: 'Breakfast combo deals',
    image: 'https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=600',
    discount: '25% OFF'
  },
  {
    id: '3',
    title: 'Weekend Treat',
    subtitle: 'Premium desserts',
    image: 'https://images.pexels.com/photos/1028714/pexels-photo-1028714.jpeg?auto=compress&cs=tinysrgb&w=600',
    discount: '20% OFF'
  }
];