
export interface MenuItem {
  name: string;
  price?: string;
  description?: string;
}

export interface MenuCategory {
  id: string;
  title: string;
  items: MenuItem[];
  image: string;
}
