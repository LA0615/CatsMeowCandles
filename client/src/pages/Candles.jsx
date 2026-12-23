// TODO: Add logic for adding products to favorites when the user is logged in.
// TODO: Replace the remaining placeholder product cards and descriptions.
// TODO: Add cart logic for adding the selected product option to the cart.

import CategoryBanner from "../components/CategoryBanner"; 
import ProductCard from "../components/ProductCard"; 
import { useState } from "react"; 
import "../components/ProductCard.css";
import "../components/CategoryBanner.css";

const candleProducts = [
  {
    id: 1,
    name: "Seasonal Candles",
    description: "Hand-poured candles inspired by the current season.",
    defaultImage: "/Seasonal Candle Display.png",
    placeholderOption: "Select a size",
    options: ["8 oz Jelly Jar", "6 oz Jar", "4 oz Jar"],
    images: [
      { option: "8 oz Jelly Jar", image: "/seasonal-8oz.png" },
      { option: "6 oz Jar", image: "/seasonal-6oz.png" },
      { option: "4 oz Jar", image: "/seasonal-4oz.png" },
    ],
    optionDetails: [
      {
        option: "8 oz Jelly Jar",
        containerSize: "8 oz",
        netWeight: "6 oz",
        price: 15.99,
        description: "A cozy seasonal candle in a glass jelly jar.",
      },
      {
        option: "6 oz Jar",
        containerSize: "6 oz",
        netWeight: "4.5 oz",
        price: 12.99,
        description: "A smaller seasonal candle with a warm fragrance.",
      },
      {
        option: "4 oz Jar",
        containerSize: "4 oz",
        netWeight: "3 oz",
        price: 9.99,
        description: "A petite seasonal candle, perfect for gifting.",
      },
    ],
  },
  {
    id: 2,
    name: "8 oz candles",
    description: "Change this text.",
    options: ["Small", "Medium", "Large"],
    images: [
      { option: "Small", image: "vanilla-small.jpg" },
      { option: "Medium", image: "vanilla-medium.jpg" },
      { option: "Large", image: "vanilla-large.jpg" }
    ],
  },
  {
    id: 3,
    name: "6 oz candles",
    description: "Change this text.",
    options: ["Small", "Medium", "Large"],
    images: [
      { option: "Small", image: "vanilla-small.jpg" },
      { option: "Medium", image: "vanilla-medium.jpg" },
      { option: "Large", image: "vanilla-large.jpg" }
    ],
  },
  {
    id: 4,
    name: "5 oz candles",
    description: "Change this text.",
    options: ["Small", "Medium", "Large"],
    images: [
      { option: "Small", image: "citrus-small.jpg" },
      { option: "Medium", image: "citrus-medium.jpg" },
      { option: "Large", image: "citrus-large.jpg" }
    ],
  },
  {
    id: 5,
    name: "4 oz candles",
    description: "Change this text.",
    options: ["Small", "Medium", "Large"],
    images: [
      { option: "Small", image: "citrus-small.jpg" },
      { option: "Medium", image: "citrus-medium.jpg" },
      { option: "Large", image: "citrus-large.jpg" }
    ],
  },
  {
    id: 6,
    name: "3 oz candles",
    description: "Change this text.",
    options: ["Small", "Medium", "Large"],
    images: [
      { option: "Small", image: "citrus-small.jpg" },
      { option: "Medium", image: "citrus-medium.jpg" },
      { option: "Large", image: "citrus-large.jpg" }
    ],
  },

];

const Candles = () => {
  const [isLoggedIn] = useState(false);

  return (
    <div className="candles-page">
      {/* Using the CategoryBanner component */}
      <CategoryBanner 
        title="Our Candle Collection"
        description="Browse our hand-poured candles in different scents and sizes."
        showBackButton={true}
        backLink="/shop"
        backText="Back to Shop"
      />

      

      {/* Product Grid */}
      <div className="product-grid">
        {candleProducts.map((product) => (
          <ProductCard key={product.id} product={product} isLoggedIn={isLoggedIn} />
        ))}
      </div>
    </div>
  );
};

export default Candles;
