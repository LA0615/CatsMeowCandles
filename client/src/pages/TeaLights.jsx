
// TODO: Add logic for adding this product to favorites when the user is logged in.
//TODO: add cart logic
//TODO: Add product details to cards

import { useState } from "react";
import CategoryBanner from "../components/CategoryBanner";
import ProductCard from "../components/ProductCard";
import "../components/ProductCard.css";
import "../components/CategoryBanner.css";

const teaLightProducts = [
  {
    id: 1,
    name: "Tea Lights - 4 Pack",
    description: "Hand-poured tea lights in a convenient 4 pack.",
    price: 4.99,
    defaultImage: "/4pack.png",
    placeholderOption: "Select an option",
    options: ["Lavender", "Vanilla", "Unscented"],
    images: [
      { option: "Lavender", image: "/4pack-lavender.png" },
      { option: "Vanilla", image: "/4pack-vanilla.png" },
      { option: "Unscented", image: "/4pack-unscented.png" },
    ],
    optionDetails: [
      { option: "Lavender", description: "A soft, calming floral scent." },
      { option: "Vanilla", description: "A warm, sweet, comforting scent." },
      { option: "Unscented", description: "Clean-burning tea lights with no added fragrance." },
    ],
  },
  {
    id: 2,
    name: "Tea Lights - 5 Pack",
    description: "Hand-poured tea lights in a convenient 5 pack.",
    price: 5.5,
    defaultImage: "/5pack.png",
    placeholderOption: "Select an option",
    options: ["Lavender", "Vanilla", "Unscented"],
    images: [
      { option: "Lavender", image: "/5pack-lavender.png" },
      { option: "Vanilla", image: "/5pack-vanilla.png" },
      { option: "Unscented", image: "/5pack-unscented.png" },
    ],
    optionDetails: [
      { option: "Lavender", description: "A soft, calming floral scent." },
      { option: "Vanilla", description: "A warm, sweet, comforting scent." },
      { option: "Unscented", description: "Clean-burning tea lights with no added fragrance." },
    ],
  },
  {
    id: 3,
    name: "Tea Lights - 6 Pack",
    description: "Hand-poured tea lights in a convenient 6 pack.",
    price: 5.99,
    defaultImage: "/6pack.png",
    placeholderOption: "Select an option",
    options: ["Lavender", "Vanilla", "Unscented"],
    images: [
      { option: "Lavender", image: "/6pack-lavender.png" },
      { option: "Vanilla", image: "/6pack-vanilla.png" },
      { option: "Unscented", image: "/6pack-unscented.png" },
    ],
    optionDetails: [
      { option: "Lavender", description: "A soft, calming floral scent." },
      { option: "Vanilla", description: "A warm, sweet, comforting scent." },
      { option: "Unscented", description: "Clean-burning tea lights with no added fragrance." },
    ],
  },
];

const TeaLights = () => {
  const [isLoggedIn] = useState(false);

  return (
    <div className="tea-lights-page">
      <CategoryBanner
        title="Tea Lights"
        description="Browse our hand-poured tea lights in different pack sizes."
        showBackButton={true}
        backLink="/shop"
        backText="Back to Shop"
      />

      <div className="product-grid">
        {teaLightProducts.map((product) => (
          <ProductCard key={product.id} product={product} isLoggedIn={isLoggedIn} />
        ))}
      </div>
    </div>
  );
};

export default TeaLights;
