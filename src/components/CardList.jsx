import React, { useState, useEffect } from "react";
import Card from "./Card";
import Button from "./Button";
import Search from "./Search";

const CardList = ({ data }) => {
  const limit = 10;

  // pagination + filtered data
  const [offset, setOffset] = useState(0);
  const [products, setProducts] = useState(data.slice(0, limit));
  const [filteredData, setFilteredData] = useState(data);

  // 🔍 Search filter function
  const filterTags = (searchTerm) => {
    const lower = searchTerm.toLowerCase();

    // filter by tags
    const filtered = data.filter((product) =>
      product.tags.some((tag) => tag.toLowerCase().includes(lower))
    );

    setFilteredData(filtered);   // update filtered data
    setOffset(0);                // reset pagination
    setProducts(filtered.slice(0, limit));
  };

  // 📌 Combined pagination handler
  const handlePagination = (direction) => {
    if (direction === "next") {
      setOffset((prev) => prev + limit);
    } else if (direction === "prev") {
      setOffset((prev) => Math.max(prev - limit, 0));
    }
  };

  // 🔁 Update displayed products whenever offset or filteredData changes
  useEffect(() => {
    setProducts(filteredData.slice(offset, offset + limit));
  }, [offset, filteredData]);

  // Disable next button when at the end
  const isNextDisabled = offset + limit >= filteredData.length;

  return (
    <div className="cf pa2">

      {/* 🔍 Search bar */}
      <div className="pa2">
        <Search handleSearch={filterTags} />
      </div>

      {/* Cards */}
      <div className="mt2 mb2">
        {products.map((product) => (
          <Card key={product.id} {...product} />
        ))}
      </div>

      {/* Pagination Buttons */}
      <div className="flex items-center justify-center pa4">
        <Button text="Previous" handleClick={() => handlePagination("prev")} />
        <Button
          text="Next"
          handleClick={() => handlePagination("next")}
          disabled={isNextDisabled}
        />
      </div>
    </div>
  );
};

export default CardList;
