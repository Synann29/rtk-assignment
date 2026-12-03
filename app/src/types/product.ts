export interface Product {
  uuid: string;
  name: string;
  description: string;
  stockQuantity: number;
  priceOut: number;
  discount: number;
  thumbnail: string;
  availability: boolean;

  category: {
    uuid: string;
    name: string;
  };

  brand: {
    uuid: string;
    name: string;
  };
}

export interface ProductResponse {
  content: Product[];
  totalPages: number;
  totalElements: number;
  number: number;
  size: number;
  first: boolean;
  last: boolean;
  empty: boolean;
}
