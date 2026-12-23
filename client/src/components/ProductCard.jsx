// TODO: Add backend logic for saving to user’s favorites list and having list show up on users page
//TODO: FIx bug issue where it says a user must be logged in to save to favorites when the user is actually logged in.
//ToDO:add logic to have product added to the cart page for checkout

//Product Card component for all product pages
import { useState } from "react";
import PropTypes from "prop-types";
import "./ProductCard.css";
import { FaShoppingCart } from "react-icons/fa";
import  "./ProductCard.css";

const ProductCard = ({ product, isLoggedIn }) => {
  // Placeholder for adding the product to favorites (you'd need to handle this with your backend)
  const handleAddToFavorites = () => {
    if (!isLoggedIn) {
      alert("Please log in to add this product to your favorites.");
    } else {
      // Handle adding to favorites
      alert(`${product.name} has been added to your favorites!`);
    }
  };

  const [selectedOption, setSelectedOption] = useState(
    product.placeholderOption ? "" : product.options?.[0] || "Default Option"
  );
  const [selectedImage, setSelectedImage] = useState(
    product.defaultImage || product.images?.[0]?.image || "default-image.jpg"
  ); // Provide a fallback image

  const handleOptionChange = (e) => {
    const selected = e.target.value;
    setSelectedOption(selected);

    // Use the selected image when available, otherwise return to the generic pack image.
    const selectedProductImage =
      product.images?.find((image) => image.option === selected)?.image ||
      product.defaultImage ||
      "default-image.jpg";
    setSelectedImage(selectedProductImage);
  };

  const handleImageError = () => {
    if (selectedImage !== product.defaultImage) {
      setSelectedImage(product.defaultImage || "default-image.jpg");
    }
  };

  const selectedOptionDetails = product.optionDetails?.find(
    (detail) => detail.option === selectedOption
  );
  const selectedPrice = selectedOptionDetails?.price ?? product.price;

  return (
    <div className="product-card">
      <img
        src={selectedImage}
        alt={selectedOption ? `${product.name} - ${selectedOption}` : product.name}
        className="product-image"
        onError={handleImageError}
      />
      <h3 className="product-name">{product.name}</h3>
      <p className="product-description">{product.description}</p>
      {typeof selectedPrice === "number" && (
        <p className="product-price">${selectedPrice.toFixed(2)}</p>
      )}

      {selectedOptionDetails && (
        <div className="selected-option-details">
          {selectedOptionDetails.containerSize && (
            <p>Container size: {selectedOptionDetails.containerSize}</p>
          )}
          {selectedOptionDetails.netWeight && (
            <p>Net weight: {selectedOptionDetails.netWeight}</p>
          )}
          {selectedOptionDetails.description && (
            <p>{selectedOptionDetails.description}</p>
          )}
        </div>
      )}
      {/* Dropdown for scent/color options */}
      {product.options?.length > 0 ? (
        <select
          className="option-dropdown"
          onChange={handleOptionChange}
          value={selectedOption}
        >
          {product.placeholderOption && (
            <option value="" disabled>
              {product.placeholderOption}
            </option>
          )}
          {product.options.map((option, index) => (
            <option key={index} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : (
        <p>No options available</p> // Message if no options are available
      )}

      {/* Buttons */}
      <div className="button-container">
        <button className="add-to-cart-btn">
          <FaShoppingCart style={{ marginRight: "8px" }} />
          Add to Cart
        </button>
        {/* Add to Favorites Button (optional, based on login state) */}
        <button className="add-to-favorites-btn" onClick={handleAddToFavorites}>
          ❤️ Add to Favorites
        </button>
      </div>
    </div>
  );
};

ProductCard.propTypes = {
  product: PropTypes.shape({
    defaultImage: PropTypes.string,
    placeholderOption: PropTypes.string,
    price: PropTypes.number,
    options: PropTypes.arrayOf(PropTypes.string).isRequired,
    images: PropTypes.arrayOf(
      PropTypes.shape({
        option: PropTypes.string,
        image: PropTypes.string,
      })
    ).isRequired,
    optionDetails: PropTypes.arrayOf(
      PropTypes.shape({
        option: PropTypes.string,
        containerSize: PropTypes.string,
        netWeight: PropTypes.string,
        price: PropTypes.number,
        description: PropTypes.string,
      })
    ),
    name: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
  }).isRequired,
  isLoggedIn: PropTypes.bool.isRequired,
};

export default ProductCard;
