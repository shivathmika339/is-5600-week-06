import React, { useState, useEffect } from "react";
import Card from "./Card";
import Button from "./Button";

const CardList = ({ data }) => {
  const limit = 10; // how many products per page

  // state variables
  const [offset, setOffset] = useState(0);
  const [products, setProducts] = useState(data.slice(0, limit));

  // Previous button handler
  const handlePrevious = () => {
    if (offset > 0) {
      setOffset(offset - limit);
    }
  };

  // Next button handler
  const handleNext = () => {
    if (offset + limit < data.length) {
      setOffset(offset + limit);
    }
  };

  // update products whenever offset changes
  useEffect(() => {
    setProducts(data.slice(offset, offset + limit));
  }, [offset, limit, data]);

  return (
    <div className="cf pa2">
      <div className="mt2 mb2">
        {products.map((product) => (
          <Card key={product.id} {...product} />
        ))}
      </div>

      {/* Pagination Buttons */}
      <div className="flex items-center justify-center pa4">
        <Button text="Previous" onClick={handlePrevious} />
        <Button text="Next" onClick={handleNext} />
      </div>
    </div>
  );
};

export default CardList;
