const { useState, useEffect } = require("react");

/**
 *
 * @param {Array<number>} suggestions Selected days of the week
 * @param {boolean} isEnabled identifies if the day selection is enabled
 * @returns
 */
const DaysOfWeek = ({ suggestions, isEnabled = false }) => {
  const selectedDays = useState([]);
  useEffect(() => {}, [selectedDays]);
  const Days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  const normalDayColor = "bg-blue-100";
  const highlightedDayColor = "bg-blue-300";
  const selectedDayColor = "bg-blue-500";

  const handleDayClick = (dayIndex) => {
    if (!isEnabled) {
      return;
    }
    selectedDays.push(dayIndex);
  };

  const DayComponent = ({ day, dayIndex, isSelected }) => {
    const selectedColor = isSelected ? highlightedDayColor : normalDayColor;
    return (
      <div onClick={handleDayClick(dayIndex)}>
        <div
          className={`rounded-full ${selectedColor} p-4 text-white relative left-0`}
        >
          <span className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            {dayIndex + 1}
          </span>
        </div>
        <div>{day}</div>
      </div>
    );
  };

  useEffect(() => {
    // Code to refresh when selected days change
  }, [selectedDays]);

  return (
    <>
      <div className="flex space-x-2">
        {Days.map((day, index) => (
          <DayComponent
            key={day}
            day={day}
            dayIndex={index}
            isSelected={selectedDays.includes(index)}
          />
        ))}
      </div>
    </>
  );
};

module.exports = {
  DaysOfWeek,
};
