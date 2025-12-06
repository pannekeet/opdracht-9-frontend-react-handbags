import React from "react";

function Tile({ image, imageAlt, title, children }) {
    return (
        <section>
            {image && <img src={image} alt={imageAlt} />}
            <h2>{title}</h2>
            {children}
        </section>
    );
};

export default Tile;
