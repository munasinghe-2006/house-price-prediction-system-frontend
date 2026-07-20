import { useForm } from "react-hook-form";
import "./PredictionForm.css";
import axios from "axios";
import { useState, useEffect } from "react";

const api = axios.create({
  baseURL: "http://localhost:8000",
});

function App() {

  const [areaTypes, setAreaTypes] = useState([]);
  const [locationTypes, setLocationTypes] = useState([]);

  const [isOptionsLoading, setIsOptionsLoading] = useState(false);
  const [OptionsError, setOptionsError] = useState("");

  const {
   register,
   handleSubmit,
   formState: { errors },
  } = useForm();

  useEffect(() => {
    async function fetchOptions(){
      try{
        setIsOptionsLoading(true);
        setOptionsError("");

        const response = await api.get("/options");

        setAreaTypes(response.data.area_types);
        setLocationTypes(response.data.location_types);
      } catch (error) {
        console.log("error occured while fetching options : ${error}");
        setOptionsError("Failed to fetch options. .");
      } finally {
        setIsOptionsLoading(false);
      }
    }
    
    fetchOptions();
  }, []);  

  function onSubmit(data) {
   console.log(data);
  }
  return (
    <div className="container">
      <div className="card">
        <h1>House Price Predictor</h1>

        <p>
          Enter house details and predict the price using the trained ML model.
        </p>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="form-group">
            <label>Area Type</label>
            <select
              disabled={isOptionsLoading}
              {...register("areaType", {
                required: "Area Type is required."
              })}
>
              <option value="">{isOptionsLoading ? "Loading..." : "Select area type"}</option>

              {areaTypes.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>

            {errors.areaType && (
              <p className="error">{errors.areaType.message}</p>
            )}
          </div>

          <div className="form-group">
            <label>Location</label>
            <select
              disabled={isOptionsLoading}
              {...register("location", {
                required: "Location is required."
              })}
>
              <option value="">{isOptionsLoading ? "Loading..." : "Select location"}</option>

              {locationTypes.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>

            {errors.location && (
              <p className="error">{errors.location.message}</p>
            )} 
          </div>

          <div className="form-group">
            <label>Total Sqft</label>
            <input
              type="number"
              placeholder="Example: 1170"
              {...register("totalSqft", {
                required: "Total Sqft is required.",
                min: {
                  value: 1,
                  message: "Total Sqft must be greater than zero."
                }
              })}
            />
            {errors.totalSqft && (
              <p className="error">{errors.totalSqft.message}</p>
            )}
          </div>

          <div className="form-group">
            <label>Bath</label>
            <input
              type="number"
              placeholder="Example: 2"
              {...register("bath", {
                required: "Bath count is required."
              })}
            />
            {errors.bath && (
              <p className="error">{errors.bath.message}</p>
            )} 
          </div>

          <div className="form-group">
            <label>BHK</label>
            <input
              type="number"
              placeholder="Example: 2"
              {...register("bhk", {
                required: "BHK count  is required."
              })}
            />
            {errors.bhk && (
              <p className="error">{errors.bhk.message}</p>
            )} 
          </div>

          <div className="form-group">
            <label>Balcony</label>
            <input
              type="number"
              placeholder="Example: 1"
              {...register("balcony", {
                required: "Balcony count is required."
              })}
            />
            {errors.balcony && (
              <p className="error">{errors.balcony.message}</p>
            )} 
          </div>

          <button type="submit">
            Predict Price
          </button>
        </form>
      </div>
    </div>
  );
}

export default App;