interface IProduct {
    id: number;
    name: string;
    description: string;
    image: string;
    price: number;
}

export type Product = IProduct;

export type ProductProps = {
    product: Product;
}