import React from "react";

const ProductsCard = ({ product, del }) => {
  return (
    <div className="p-7 border-2 mt-4 rounded flex flex-col gap-4 w-90">
      <div className="w-40">
        <img src={product.image} alt="dummy img" />
      </div>
      <div>
        <h2 className="font-semibold">
          Title: {product.title.substring(0, 20)}
        </h2>
        <p className="text-2xl">Category: {product.category} </p>
        <p className="text-green-400">Price: {product.price} </p>
        <button onClick={() => del(product.id)} className="p-2 bg-red-500">
          Delete
        </button>
      </div>
    </div>
  );
};

export default ProductsCard;
