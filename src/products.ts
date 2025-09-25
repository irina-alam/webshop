export type Product = {
    id: string;
    name: string;
    price: number;
    image: string;
  };
  
  export const products: Product[] = [
    { id: "1", name: "Red T-shirt", price: 199, image: "https://via.placeholder.com/150" },
    { id: "2", name: "Blue Jeans", price: 499, image: "https://via.placeholder.com/150" },
    { id: "3", name: "Sneakers", price: 799, image: "https://via.placeholder.com/150" }
  ];
  