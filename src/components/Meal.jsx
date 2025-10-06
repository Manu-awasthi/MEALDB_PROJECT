import React, { useEffect, useState } from "react";
import "./Meal.css";

const Meal = () => {
  const [mealdata, setmealData] = useState([]);
  const [area, setaArea] = useState("Indian");
  const [inputdata, setInputdata] = useState('')

  useEffect(() => {
    const fetchDataFromApi = async () => {
      const api = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`
      );
      const data = await api.json();
      console.log(data.meals);
      setmealData(data.meals);
    };

    fetchDataFromApi();
  }, [area]);


  const submitHandler = async (e)=>{
    e.preventDefault();
    const api = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${inputdata}`
      );
      const data = await api.json();
      console.log(data.meals);
      setmealData(data.meals);
      setInputdata(""); 
     
  }

  return (
    <>
      <form onSubmit={submitHandler} className="mx-auto text-center mt-4 mb-3">
        <input onChange={(e)=>setInputdata(e.target.value)}
          type="text"
           value={inputdata}
          placeholder="search by dish name"
          style={{ width: "500px", height: "40px", borderRadius: "5px" }}
        />
        
      </form>
      <div className="pt-3 text-center d-flex gap-4 justify-content-center">
        <button
          id="meal-btn"
          type="button"
          className="btn btn-outline-primary me-3  pt-2 gap-2"
          onClick={() => setaArea("Indian")}
        >
          Indian
        </button>
        <button
          id="meal-btn"
          type="button"
          className="btn btn-outline-secondary me-3 gap-2"
          onClick={() => setaArea("Canadian")}
        >
          Canadian
        </button>
        <button
          id="meal-btn"
          type="button"
          className="btn btn-outline-success me-3 gap-2"
          onClick={() => setaArea("American")}
        >
          American
        </button>
        <button
          id="meal-btn"
          type="button"
          className="btn btn-outline-danger me-3 gap-2"
          onClick={() => setaArea("Thai")}
        >
          Thai
        </button>
        <button
          id="meal-btn"
          type="button"
          className="btn btn-outline-warning me-3 gap-2"
          onClick={() => setaArea("British")}
        >
          British
        </button>
        <button
          id="meal-btn"
          type="button"
          className="btn btn-outline-info me-3 gap-2"
          onClick={() => setaArea("Russian")}
        >
          Russian
        </button>
      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          paddingTop: "29px",
        }}
      >
        {mealdata.map((data) => (
          <div key={data.idMeal} style={{ textAlign: "center" }}>
            <div>
              <img
                id="meal-img"
                src={data.strMealThumb}
                alt="no image"
                style={{
                  width: "280px",
                  borderRadius: "10px",
                  border: "3px solid #3A3A3A",
                  // padding:"4px",
                  margin: "4px",
                }}
              />
            </div>
            <h5>{data.strMeal}</h5>
          </div>
        ))}
      </div>
    </>
  );
};

export default Meal;
