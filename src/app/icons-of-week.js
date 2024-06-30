"use client";
import { Instagram, Facebook, Twitter } from "lucide-react";
import { useState, useEffect } from "react";

const IconsOfWeek = ({ value, onChangeCallback }) => {
  const [selectedDays, setSelectedDays] = useState([]);

  useEffect(() => {
    let initialArr = [];
    if (value?.includes("Facebook")) {
      initialArr.push(1);
    }
    if (value?.includes("Instagram")) {
      initialArr.push(0);
    }
    if (value?.includes("Twitter")) {
      initialArr.push(2);
    }
    setSelectedDays(initialArr);
  }, [value]);

  const Days = [
    <Instagram key="instagram" />,
    <Facebook key="facebook" />,
    <Twitter key="twitter" />,
  ];

  const toggleDaySelection = (index) => {
    setSelectedDays((prevSelectedDays) => {
      const newSelectedDays = prevSelectedDays.includes(index)
        ? prevSelectedDays.filter((dayIndex) => dayIndex !== index)
        : [...prevSelectedDays, index];

      // onChangeCallback'i burada çağır
      const newValue = newSelectedDays.map((dayIndex) =>
        dayIndex === 0 ? "Instagram" : dayIndex === 1 ? "Facebook" : "Twitter"
      );
      onChangeCallback(newValue);

      return newSelectedDays;
    });
  };

  const DayComponent = ({ day, dayIndex, isSelected }) => {
    const normalDayColor = "bg-gray-500";
    const selectedDayColor =
      dayIndex === 0
        ? "bg-gradient-to-r from-purple-500 via-pink-500 to-red-500"
        : dayIndex === 1
        ? "bg-blue-600"
        : "bg-blue-400";

    const dayColor = isSelected ? selectedDayColor : normalDayColor;
    return (
      <div
        className={`rounded-full ${dayColor} p-6 text-white relative left-0 flex cursor-pointer`}
        onClick={() => toggleDaySelection(dayIndex)}
      >
        <span className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          {day}
        </span>
      </div>
    );
  };

  return (
    <div className="flex space-x-2">
      {Days.map((day, index) => (
        <DayComponent
          key={index} // burada index'i key olarak kullanabiliriz
          day={day}
          dayIndex={index}
          isSelected={selectedDays.includes(index)}
        />
      ))}
    </div>
  );
};

export default IconsOfWeek;
