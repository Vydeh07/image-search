import React from 'react';
import ImageCard from './ImageCard';

const ImageGrid = ({ images, selectedImages, onSelect }) => {
  if (images.length === 0) {
    return null;
  }

  return (
    <div className="image-grid">
      {images.map(image => (
        <ImageCard
          key={image.id}
          image={image}
          isSelected={!!selectedImages.find(img => img.id === image.id)}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
};

export default ImageGrid; 
