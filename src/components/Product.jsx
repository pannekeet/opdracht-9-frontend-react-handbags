import React from "react";

function Product({label, image, imageAlt, nameOfProduct, price}) {
    return (
        <article>
            <span>{label}</span>
            <img src={image} alt={imageAlt}/>
            <p>{nameOfProduct}</p>
            <h4>€{price},-</h4>
        </article>
    );
}

export default Product;