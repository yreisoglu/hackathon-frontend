"use client";
import { useState, useEffect } from "react";

const DaysOfWeek = ({ value, onChangeCallback }) => {
  const [selectedDays, setSelectedDays] = useState(value);
  const Days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  const normalDayColor = "bg-pink-100";
  const selectedDayColor = "bg-pink-500";

  useEffect(() => {
    setSelectedDays(value);
  }, [value]);

  const toggleDaySelection = (index) => {
    setSelectedDays((prevSelectedDays) => {
      const newSelectedDays = prevSelectedDays.includes(index)
        ? prevSelectedDays.filter((dayIndex) => dayIndex !== index)
        : [...prevSelectedDays, index];

      // onChangeCallback'i burada çağır
      onChangeCallback(newSelectedDays);
      return newSelectedDays;
    });
  };

  const DayComponent = ({ day, dayIndex, isSelected }) => {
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
          key={day}
          day={day}
          dayIndex={index}
          isSelected={selectedDays?.includes(index)}
        />
      ))}
    </div>
  );
};

export default DaysOfWeek;
