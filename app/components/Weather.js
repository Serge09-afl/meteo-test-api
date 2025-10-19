"use client";

import { useState, useEffect } from "react";

export default function Weather() {
  const [city, setCity] = useState("Lomé");
  const [latitude, setLatitude] = useState(6.1319);
  const [longitude, setLongitude] = useState(1.2220);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchWeather() {
      setLoading(true);
      try {
        const res = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
        );
        const data = await res.json();
        setWeather(data.current_weather);
      } catch (error) {
        console.error("Erreur météo :", error);
        setWeather(null);
      } finally {
        setLoading(false);
      }
    }

    fetchWeather();
  }, [latitude, longitude]);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Exemple simple : pour d'autres villes, on pourrait ajouter un mapping nom->coords
    if (city.toLowerCase() === "paris") {
      setLatitude(48.8566);
      setLongitude(2.3522);
    } else if (city.toLowerCase() === "ny") {
      setLatitude(40.7128);
      setLongitude(-74.006);
    } else {
      setLatitude(6.1319);
      setLongitude(1.222);
    }
  };

  if (loading) return <p>Chargement...</p>;
  if (!weather) return <p>Aucune donnée disponible</p>;

  return (
    <div className="p-6 bg-blue-100 rounded-2xl shadow-lg text-center max-w-md w-full">
      <form onSubmit={handleSubmit} className="mb-4">
        <input
          type="text"
          className="p-2 rounded border w-3/4"
          placeholder="Entrez une ville (ex: Lomé, Paris, NY)"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button
          type="submit"
          className="ml-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Chercher
        </button>
      </form>
      <h2 className="text-xl font-bold mb-2">🌤️ Météo à {city}</h2>
      <p>Température : {weather.temperature} °C</p>
      <p>Vent : {weather.windspeed} km/h</p>
      <p>Heure : {weather.time}</p>
      <p className="mt-4 font-semibold text-blue-700">
        {weather.temperature > 30
          ? "Il fait très chaud aujourd'hui, n'oubliez pas de vous hydrater, Babake !"
          : "Une météo agréable pour étudier au Lycée Technique d'Adidogomé."}
      </p>
    </div>
  );
}
