import React, { useState, useEffect } from 'react';

const PetImage = ({ src, alt, className, fallbackSrc = '/images/pets/placeholder.svg', width = '100%', height = '100%', ...props }) => {
  const [imageError, setImageError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setImageError(false);
    setIsLoading(true);
  }, [src]);

  const handleImageLoad = () => {
    setIsLoading(false);
  };

  const handleImageError = () => {
    setIsLoading(false);
    if (!imageError) {
      setImageError(true);
    }
  };

  const imageSrc = !src || imageError ? fallbackSrc : src;

  return (
    <div
      className={`pet-image-container ${className || ''}`}
      style={{ width: '100%', height: height === 'auto' ? 'auto' : height, position: 'relative' }}
      {...props}
    >
      {isLoading && (
        <div
          className="image-loading"
          style={{ position: 'absolute', inset: 0, zIndex: 1 }}
        >
          <div className="loading-spinner"></div>
        </div>
      )}
      <img
        src={imageSrc}
        alt={alt}
        onLoad={handleImageLoad}
        onError={handleImageError}
        className="pet-image"
        style={{
          display: 'block',
          width: width,
          height: height,
          objectFit: 'cover',
          borderRadius: '8px',
          opacity: isLoading ? 0 : 1,
          transition: 'opacity 0.25s ease, transform 0.3s ease'
        }}
      />
    </div>
  );
};

export default PetImage;
