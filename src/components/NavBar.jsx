import React, { useContext } from "react";
import pixaBayContext from "../context/PixaBayContext";
const NavBar = () => {
  const { fetchImageByCategory, setQurey} = useContext(pixaBayContext);
  return (
    <>
      <div className="container text-center my-4">
        <button
          onClick={() => fetchImageByCategory("nature")}
          type="button"
          className="btn btn-outline-primary mx-3"
        >
          Nature
        </button>
        <button
          onClick={() => fetchImageByCategory("computer")}
          type="button"
          className="btn btn-outline-secondary mx-3"
        >
          Computer
        </button>
        <button
          onClick={() => fetchImageByCategory("industry")}
          type="button"
          className="btn btn-outline-success mx-3"
        >
          Industry
        </button>
        <button
          onClick={() => fetchImageByCategory("food")}
          type="button"
          className="btn btn-outline-danger mx-3"
        >
          Food
        </button>
        <button
          onClick={() => fetchImageByCategory("travel")}
          type="button"
          className="btn btn-outline-warning mx-3"
        >
          Travel
        </button>
        <button
          onClick={() => fetchImageByCategory("health")}
          type="button"
          className="btn btn-outline-info mx-3"
        >
          Health
        </button>
        <button
          onClick={() => fetchImageByCategory("education")}
          type="button"
          className="btn btn-outline-light mx-3"
        >
          Education
        </button>
        <button
          onClick={() => fetchImageByCategory("science")}
          type="button"
          className="btn btn-outline-warning mx-3"
        >
          Science
        </button>
      </div>
      <div className="container" style={{width:"850px"}}>
          <input type="text" onChange={((e)=>setQurey(e.target.value))} className="form-control bg-dark text-light" ></input>
      </div>
    </>
  );
};

export default NavBar;
