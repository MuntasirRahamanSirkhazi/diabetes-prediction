"use client";
import { useState } from "react";

export default function Home() {
  const [formData, setFormData] = useState({
    Pregnancies: "",
    Glucose: "",
    BloodPressure: "",
    SkinThickness: "",
    Insulin: "",
    BMI: "",
    DiabetesPedigreeFunction: "",
    Age: ""
  });

  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Call FastAPI backend
    const res = await fetch("http://127.0.0.1:8000/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    const data = await res.json();
    setResult(data);
  };

  return (
    <div className="p-10 max-w-md mx-auto">
      <h1 className="text-2xl mb-4">Diabetes Prediction</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        {Object.keys(formData).map((key) => (
          <input
            key={key}
            type="number"
            step={key === "DiabetesPedigreeFunction" ? "0.01" : "1"}
            placeholder={key}
            name={key}
            value={formData[key]}
            onChange={handleChange}
            className="border p-2"
            required
          />
        ))}
        <button type="submit" className="bg-blue-500 text-white p-2 mt-2">
          Predict
        </button>
      </form>

      {result && (
        <div className="mt-4 p-4 border bg-green-100">
          <h2 className="font-bold text-lg">{result.result}</h2>
          {result.medicines && (
            <div>
              <h3 className="font-semibold mt-2">Medicines:</h3>
              <ul className="list-disc ml-5">
                {result.medicines.map((m, i) => (
                  <li key={i}>{m}</li>
                ))}
              </ul>
            </div>
          )}
          {result.tips && (
            <div>
              <h3 className="font-semibold mt-2">Tips:</h3>
              <ul className="list-disc ml-5">
                {result.tips.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
