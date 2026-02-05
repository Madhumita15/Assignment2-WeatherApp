import { Waves, Wind } from 'lucide-react'
import React, { useState } from 'react'
import type {WeatherDataInterface } from '../typescript/interface/weather.interface'

const WeatherData:React.FC<WeatherDataInterface> = ({weatherData}) => {

    const [temp, setTemp] = useState<boolean>(true)

    const celcius = weatherData.main.temp - 273
    const displayTemp = temp ? `${celcius.toFixed(2)}°C` : `${((celcius * 9) / 5 + 32).toFixed(2)}°F`
  return (
    <>
    <div className="flex flex-col items-center justify-center text-white ">
        <button className='shadow-purple-800 px-4 py-2 bg-purple-500 text-white rounded-xl mt-6 shadow-md' onClick={()=> setTemp(!temp)}>{temp ? "switch to °F" : "switch to °C"}</button>

        <h1 className='font-bold text-4xl mt-4'>{displayTemp}</h1>

              <img
                className="w-[150px] text-white"
                src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
                alt="weather icon"

              />

              <p className=" font-bold text-[20px] ">
                {weatherData?.weather[0].main}
              </p>
              <h1 className="text-[30px] font-bold">{weatherData.name}</h1>

              <div className="flex gap-12  mt-12">
                <h1 className="font-bold text-[20px] flex items-center justify-center gap-3">
                  <Waves className="size-12" />
                  {weatherData?.main.humidity}%<br /> Humidity
                </h1>
                <h1 className="font-bold text-[20px] flex items-center justify-center gap-3 ">
                  <Wind className="size-12" />
                  {weatherData?.wind.speed}<br /> km/h
                </h1>
              </div>
            </div>
    </>
  )
}

export default WeatherData