"use client";

import { useState } from 'react';
import LogComponent from './LogComponent';

const Page = () => {
  const [currentLog, setCurrentLog] = useState<string>("addToCartLogs");

  const renderLogComponent = () => {
    switch (currentLog) {
      case "addToCartLogs":
        return <LogComponent apiUrl="/api/addToCartLogs" title="Cart Counts" />;
      case "searchedLogs":
        return <LogComponent apiUrl="/api/searchedLogs" title="Searched Counts" />;
      case "viewsLogs":
        return <LogComponent apiUrl="/api/viewsLogs" title="ProductView Counts" />;
      case "addToWishlistLogs":
        return <LogComponent apiUrl="/api/addToWishlistLogs" title="Wishlist Counts" />;
      default:
        return null;
    }
  };

  const buttonStyle = (isActive: boolean) => ({
    backgroundColor: isActive ? "#4CAF50" : "#f0f0f0",
    color: isActive ? "#ffffff" : "#000000",
    padding: "10px 20px",
    margin: "5px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  });

  return (
    <div>
      <div style={{ marginBottom: "20px" }}>
        <button
          onClick={() => setCurrentLog("addToCartLogs")}
          style={buttonStyle(currentLog === "addToCartLogs")}
        >
          Cart Counts
        </button>
        <button
          onClick={() => setCurrentLog("searchedLogs")}
          style={buttonStyle(currentLog === "searchedLogs")}
        >
          Searched Counts
        </button>
        <button
          onClick={() => setCurrentLog("viewsLogs")}
          style={buttonStyle(currentLog === "viewsLogs")}
        >
          ProductView Counts
        </button>
        <button
          onClick={() => setCurrentLog("addToWishlistLogs")}
          style={buttonStyle(currentLog === "addToWishlistLogs")}
        >
          Wishlist Counts
        </button>
      </div>
      {renderLogComponent()}
    </div>
  );
};

export default Page;
