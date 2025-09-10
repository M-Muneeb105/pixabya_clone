import React, { useEffect, useState } from "react";
import pixaBayContext from "./PixaBayContext";

const PixBayState = (props) => {
  const [imageData, setImageData] = useState([]);
  const [qurey, setQurey] = useState('pakistan')
  const api_key = "43729111-819ae9562e6a4a54fde7879e1";

  useEffect(() => {
    const fetchData = async () => {
      const api = await fetch(
        `https://pixabay.com/api/?key=${api_key}&q=${qurey}&image_type=photo&per_page=103`
      );
      const data = await api.json();
      setImageData(data.hits);
      console.log(data.hits);
    };
    fetchData();
  }, [qurey]);

  const fetchImageByCategory = async (cat) => {
    const api = await fetch(
      `https://pixabay.com/api/?key=${api_key}&category=${cat}&image_type=photo&per_page=103`
    );
    const data = await api.json();
    setImageData(data.hits);
    console.log(data.hits);
  };

  return (
    <pixaBayContext.Provider value={{ imageData, fetchImageByCategory, setQurey}}> 
      {props.children}
    </pixaBayContext.Provider>
  );
};

export default PixBayState;
