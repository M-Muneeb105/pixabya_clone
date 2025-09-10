import pixaBayContext from "../context/PixaBayContext";
import React, { useContext } from "react";

const Images = () => {
  const { imageData } = useContext(pixaBayContext);
  return (
    <div className="container my-4">
      <div className="flex">
        {imageData.map((image) => (
          <div key={image.id}>
            <div className="item">
              <img src={image.largeImageURL} alt="" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Images;
