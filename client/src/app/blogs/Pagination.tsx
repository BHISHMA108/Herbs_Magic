"use client";
import React, { useState } from "react";

interface PaginationProps {
  postsPerPage: number;
  totalPosts: number;
  paginate: (pageNumber: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({
  postsPerPage,
  totalPosts,
  paginate,
}) => {
  const pageNumbers = [];
  const [selectedPage, setSelectedPage] = useState(1);

  const handleClick = (number: number) => {
    paginate(number);
    setSelectedPage(number);
    window.scrollTo({ top: 600, left: 0, behavior: "smooth" });
  };

  for (let i = 1; i <= Math.ceil(totalPosts / postsPerPage); i++) {
    pageNumbers.push(i);
  }

  return (
    <nav>
      <ul
        className="pagination flex  items-center m-auto"
        style={{ backgroundColor: "#d2e2b9", width: "fit-content" }}
      >
        {pageNumbers.map((number) => (
          <li
            key={number}
            onClick={() => handleClick(number)}
            className={`px-3 py-2 border border-black cursor-pointer  ${
              number === selectedPage ? "border-2" : ""
            }`}
          >
            <a>{number}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Pagination;
