import axios from "axios";
import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import Error from "./Error";
import Loading from "./Loading";
import Input from "./Input";
import WeatherData from "./WeatherData";
import type { WeatherApi } from "../typescript/interface/weather.interface";
import { Search } from "lucide-react";

const Weather = () => {
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [weatherData, setWeatherData] = useState<WeatherApi | null>(null);
  const [city, setCity] = useState<string>("Tamluk");
  const fetchData = async () => {
    if (!city.trim()) return;
    setLoading(true);
    setError("");
    setCity("")
    
    try {
      const response = await axios.get<WeatherApi>(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=a8ba701dc776c2e1f8c3c37f63bafc8e`,
      );
      console.log(response);
      setWeatherData(response?.data);
    } catch (error) {
      setError("city not found");
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);


  const handleSubmit = (e: FormEvent<HTMLFormElement>)=>{
    e.preventDefault();
    fetchData()

  }

  

  const handleCity = (e: ChangeEvent<HTMLInputElement>) => {
    setCity(e.target.value);
    setWeatherData(null)
  };

  return (
    <>
      <div className="flex justify-center items-center mt-10">
        <div className="flex flex-col md:w-[450px]   w-[360px] p-9 pb-10  rounded-xl bg-gradient-to-br from-sky-700 via-purple-600 to-fuchsia-700">
          <form className="flex gap-2" onSubmit={handleSubmit}>
            <Input city={city} handleCity={handleCity} />
            <button className="bg-white px-3 py-1 flex justify-center items-center rounded-full" type="submit"><Search className="text-purple-800" /></button>
          </form>
          {error && <Error />}
          {loading && <Loading />}

          {weatherData && <WeatherData weatherData={weatherData} />}
        </div>
      </div>
    </>
  );
};

export default Weather;