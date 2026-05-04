import React from "react";
import { useEffect, useState } from "react";

const ImageGallery = () => {
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const imagesPerPage = 4;

 
  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data.products));
  }, []);

 
  const indexOfLastImage = currentPage * imagesPerPage;
  const indexOfFirstImage = indexOfLastImage - imagesPerPage;
  const currentImages = products.slice(indexOfFirstImage, indexOfLastImage);

  const totalPages = Math.ceil(products.length / imagesPerPage);

  return (
    <div>
      <h2>Image Gallery</h2>
      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        {currentImages.map((item) => (
          <img
            key={item.id}
            src={item.thumbnail}
            alt={item.title}
            style={{ width: "200px", height: "200px",  }}
          />
        ))}
      </div>

      
      <div style={{ marginTop: "20px" }}>
        <button
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
        >
          Prev
        </button>
        <span style={{ margin: "0 10px" }}>
          Page {currentPage} of {totalPages}
        </span>
        <button
          onClick={() =>
            setCurrentPage((prev) => Math.min(prev + 1, totalPages))
          }
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default ImageGallery;