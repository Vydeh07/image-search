import React from 'react';

const ImageCard = ({ image, isSelected, onSelect }) => {
  const handleClick = () => {
    onSelect(image);
  };

  return (
    <div
      className={`image-card ${isSelected ? 'selected' : ''}`}
      onClick={handleClick}
    >
      <img src={image.urls.small} alt={image.alt_description} />
      
      {/* This is a styled checkbox overlay */}
      <div className="checkbox">
        {/* Hidden actual checkbox for accessibility if needed, 
            but here we just use the div */}
      </div>

      {/* Or use a real checkbox:
      <input 
        type="checkbox" 
        checked={isSelected}
        onChange={handleClick} 
        style={{ position: 'absolute', top: 10, right: 10, zIndex: 1 }} 
      />
      */}
    </div>
  );
};

export default ImageCard;