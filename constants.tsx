
import { MenuCategory } from './types';

export const RESTAURANT_NAME = "Sri Sai Family Restaurant";
export const PHONE_NUMBER = "+91 7659984253"; // Placeholder
export const WHATSAPP_NUMBER = "917659984253"; // Format for URL
export const ADDRESS = "Near Main Road, Saluru, Andhra Pradesh";
export const HOURS = "Open Daily: 7:00 AM – 10:30 PM";

export const MENU_DATA: MenuCategory[] = [
  {
    id: 'veg-meals',
    title: 'Veg Meals',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&q=80&w=800',
    items: [
      { name: 'South Indian Full Meals' },
      { name: 'Curd Rice with Pickle' },
      { name: 'Mixed Veg Curry' }
    ]
  },
  {
    id: 'non-veg-meals',
    title: 'Non-Veg Meals',
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&q=80&w=800',
    items: [
      { name: 'Chicken Curry Meal' },
      { name: 'Special Fish Fry' },
      { name: 'Egg Masala' }
    ]
  },
  {
    id: 'biryani',
    title: 'Biryani',
    image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&q=80&w=600',
    items: [
      { name: 'Chicken Dum Biryani' },
      { name: 'Mutton Fry Piece Biryani' },
      { name: 'Veg Pulao' }
    ]
  },
  {
    id: 'tiffins',
    title: 'Tiffins',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=600',
    items: [
      { name: 'Idli with Sambar & Chutney' },
      { name: 'Masala Dosa' },
      { name: 'Puri Sabji' }
    ]
  },
  {
    id: 'beverages',
    title: 'Beverages',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGtkoq9V7ETfgOoA7ocitS9apGg1a0ukHlSg&s',
    items: [
      { name: 'Filter Coffee' },
      { name: 'Ginger Tea' },
      { name: 'Badam Milk' }
    ]
  }
];
