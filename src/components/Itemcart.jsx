import React from "react";
import { useCart } from "react-use-cart";

const Itemcart = ({ products }) => {

  const {addItem} = useCart();
    
  return (
    <div className="container my-4">
      <div className="row g-4">
        {products.map((product, index) => (
          <div className="col-12 col-sm-6 col-lg-3" key={index}>
            <div className="card h-100 shadow-sm">
              <div className="card-body d-flex flex-column">
                <h5 className="card-title text-primary">{product.fruit_name}</h5>
                <p className="card-text text-muted flex-grow-1">{product.title}</p>
                <h6 className="text-success fw-bold mb-3">${product.price}</h6>
                <button className="btn btn-warning mt-auto" onClick={ () => addItem(product)}>
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Itemcart;
