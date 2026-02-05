import type React from "react";
import type { InputInterface } from "../typescript/interface/weather.interface";

const Input: React.FC<InputInterface> = ({ city, handleCity }) => {
  return (
    <>
      <input
        type="text"
        placeholder="Enter city name"
        id="city"
        name="city"
        value={city}
        className="outline-none border-2 border-gray-200 px-2 py-2 rounded-full text-lg  w-[500px]"
        onChange={handleCity}
      />
    </>
  );
};

export default Input;
