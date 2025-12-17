// Components/Rating.tsx
import Tooltip from "@mui/material/Tooltip";
import style from "./Styles/Rating.module.css";
import { useState } from "react";

interface RatingProps {
  value: number;
  onChange: (value: number) => void; // Add this!
}

const Rating: React.FC<RatingProps> = ({ value, onChange }) => {
  const starRatings = ["Very Bad", "Bad", "Good", "Very Good", "Excellent"];

  return (
    <>
      {starRatings.map((label, index) => (
        <Tooltip key={index} title={label} placement="top" arrow>
          <span
            className={`${style.ratingStar} ${
              index < value ? style.filledStar : ""
            }`}
            style={{ display: "inline-block", cursor: "pointer" }}
            onClick={() => onChange(index + 1)} // Call the parent function
          >
            ★
          </span>
        </Tooltip>
      ))}
    </>
  );
};

export default Rating;