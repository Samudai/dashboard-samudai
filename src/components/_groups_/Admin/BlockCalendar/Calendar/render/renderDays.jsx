import React from "react";
import { getDays } from "../utils";

export const renderDays = ({ currentMonth, setCurrentMonth }) => {
  return (
    <div className="calendar-row">
      {getDays(currentMonth).map((day) => (
        <button className="calendar-row-day" key={day}>
          {new Date(day).getDate()}
        </button>
      ))}
    </div>
  );
};