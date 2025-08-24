// types/product.ts
export interface ProductSize {
  id: string;
  name: string;
  price: number; // Additional price for this size
  volume?: string; // e.g., "250ml", "350ml"
  description?: string;
}

export interface ProductOption {
  id: string;
  name: string;
  type: 'single' | 'multiple'; // single select or multiple select
  required: boolean;
  choices: {
    id: string;
    name: string;
    price: number; // Additional price for this option
  }[];
}

export interface SelectedOptions {
  size: string; // size id
  options: Record<string, string | string[]>; // option id -> choice id(s)
}

export interface Product {
  id: string;
  name: string;
  category: 'coffee' | 'tea' | 'dessert' | 'handmade' | 'pack';
  price: number; // Base price for medium size
  originalPrice?: number;
  image: string;
  description: string;
  rating: number;
  isPopular?: boolean;
  
  // New fields for options system
  sizes: ProductSize[];
  options?: ProductOption[];
  
  // TODO: Backend integration fields (for future admin panel)
  // createdAt?: Date;
  // updatedAt?: Date;
  // isActive?: boolean;
  // inventory?: number;
  // tags?: string[];
}

export interface CartItem extends Product {
  quantity: number;
  selectedOptions: SelectedOptions;
  finalPrice: number; // Calculated price with all options
}

// Helper function to calculate final price
export const calculateProductPrice = (
  product: Product, 
  selectedOptions: SelectedOptions, 
  quantity: number = 1
): number => {
  let totalPrice = product.price;
  
  // Add size price
  const selectedSize = product.sizes.find(size => size.id === selectedOptions.size);
  if (selectedSize) {
    totalPrice += selectedSize.price;
  }
  
  // Add option prices
  if (product.options) {
    product.options.forEach(option => {
      const selectedChoices = selectedOptions.options[option.id];
      if (selectedChoices) {
        const choices = Array.isArray(selectedChoices) ? selectedChoices : [selectedChoices];
        choices.forEach(choiceId => {
          const choice = option.choices.find(c => c.id === choiceId);
          if (choice) {
            totalPrice += choice.price;
          }
        });
      }
    });
  }
  
  return totalPrice * quantity;
};