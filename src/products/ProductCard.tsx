import React, { type CSSProperties } from "react";
import type { ProductProps } from "./types";

const ProductCard: React.FC<ProductProps> = ({product}) => {
    const cardStyles: CSSProperties = {
        border: "1px solid white",
        padding: "8px"
    };

    return (
        <div style={cardStyles}>
            <h3>{product.name}</h3>
            <img alt={product.name} src={product.image} height={400} />
            <p>{product.description}</p>
            <h4>{product.price} грн</h4>
        </div>
    );
};

export default ProductCard;
