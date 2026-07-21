import { useForm } from "react-hook-form";
import "./PredictionForm.css";
import axios from "axios";
import { useState, useEffect } from "react";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

function PredictionForm() {

  const [areaTypes, setAreaTypes] = useState([]);
  const [locationTypes, setLocationTypes] = useState([]);

  const [isOptionsLoading, setIsOptionsLoading] = useState(false);
  const [optionsError, setOptionsError] = useState("");

  const [predictedPrice, setPredictedPrice] = useState(null);

  const [isPredicting, setIsPredicting] = useState(false);
  const [predictError, setPredictError] = useState("");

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
        console.log(response.data);

        setAreaTypes(response.data.area_types);
        setLocationTypes(response.data.location_types);
      } catch (error) {
        console.log(`Error occurred while fetching options: ${error}`);
        setOptionsError("Failed to fetch options. .");
      } finally {
        setIsOptionsLoading(false);
      }
    }
    
    fetchOptions();
  }, []);  

  async function onSubmit(data) {
    try {
      setIsPredicting(true);
      setPredictError("");
      
      console.log(data);
      const response = await api.post("/predict", data);

      setPredictedPrice(response.data.prediction);
    } catch (error) {
      console.log(error.response?.data);
      setPredictError("Failed to predict price.");
    } finally {
      setIsPredicting(false);
    }
   
    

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
              {...register("area_type", {
                required: "Area Type is required."
              })}
>
              <option value="">{isOptionsLoading ? "Loading..." : "Select area type"}</option>

              {areaTypes?.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>

            {errors.area_type && (
              <p className="error">{errors.area_type.message}</p>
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

              {locationTypes?.map((option) => (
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
              {...register("total_sqft", {
                  required: "Total Sqft is required.",
                  valueAsNumber: true,
                  min: {
                     value: 1,
                     message: "Total Sqft must be greater than zero."
                  }
              })}
            />
            {errors.total_sqft && (
              <p className="error">{errors.total_sqft.message}</p>
            )}
          </div>

          <div className="form-group">
            <label>Bath</label>
            <input
              type="number"
              placeholder="Example: 2"
              {...register("bath", {
                required: "Bath count is required.",
                valueAsNumber: true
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
                required: "BHK count  is required.",
                valueAsNumber: true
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
                required: "Balcony count is required.",
                valueAsNumber: true
              })}
            />
            {errors.balcony && (
              <p className="error">{errors.balcony.message}</p>
            )} 
          </div>

          <button
          disabled={isPredicting || isOptionsLoading}
          type="submit">
            {isPredicting ? "Predicting..." : "Predict Price"}
          </button>
          
        </form>

        {predictError && (
          <p className="prediction-error-message">
            {predictError}
          </p>
        )}

        {predictedPrice !== null && (
          <div className="prediction-success-container">
            <p className="prediction-success-title">Predicted Price</p>
            <p className="prediction-success-value">
              {predictedPrice} lakhs
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default PredictionForm;

