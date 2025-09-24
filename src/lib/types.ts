export type Image = {
  id: string;
  url: string;
  alt: string;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  images: Image[];
  category: string;
  tags: string[];
  stock: number;
};

export type CartItem = {
  id: string;
  name: string;
  price: number;
  image: Image;
  quantity: number;
};
