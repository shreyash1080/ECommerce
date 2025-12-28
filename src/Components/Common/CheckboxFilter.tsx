import React, {  useState } from "react";

interface FilterOption {
  label: string;
  value: string;
}

interface CheckboxFilterProps {
  title: string;
  options: FilterOption[];
  selectedValues: string[];
  onChange: (newSelectedValues: string[]) => void;
}

const CheckboxFilter: React.FC<CheckboxFilterProps> = ({
  title,
  options,
  selectedValues,
  onChange,
}) => {
  const [isOpen, setIsOpen] = useState(true);

  function handleOnChange(
    e: React.ChangeEvent<HTMLInputElement>,
    selectedValues: string[],
    onChange: (newSelectedValues: string[]) => void
  ) {
    const { value, checked } = e.target;
    if (checked) {
      onChange([...selectedValues, value]);
    } else {
      onChange(selectedValues.filter((val) => val !== value));
    }
  }

  return (
    <div
      style={{
        borderBottom: "1px solid #f0f0f0",
        padding: "16px 0",
        width: "100%",
      }}
    >
      <div style={{ fontWeight: "bold", fontSize: "1.2rem" }}>
        <div
          onClick={() => setIsOpen(!isOpen)}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            cursor: "pointer",
            padding: "10px 0", 
          }}
        >
          <span
            style={{
              fontWeight: 600,
              fontSize: "13px",
              textTransform: "uppercase",
            }}
          >
            {title}
          </span>

          <svg
            width="10"
            height="16"
            viewBox="0 0 16 27"
            xmlns="http://www.w3.org/2000/svg"
            style={{
              transform: isOpen ? "rotate(90deg)" : "rotate(270deg)",
              transition: "transform 0.3s ease",
              fill: "#878787",
            }}
          ><path d="M16 23.207L6.11 13.161 16 3.093 12.955 0 0 13.161l12.955 13.161z" />
          </svg>
        </div>
        <div>
          {isOpen && (
            <div>
              {options.map((option) => (
                <div
                  key={option.value}
                  style={{
                    marginTop: "8px",
                    marginLeft: "10px",
                    fontSize: "1rem",
                    fontWeight: "normal",
                  }}
                >
                  <input
                    type="checkbox"
                    name={option.value}
                    value={option.value}
                    id={option.value}
                    checked={selectedValues.includes(option.value)}
                    onChange={(e) => {
                      handleOnChange(e, selectedValues, onChange);
                    }}
                  />
                  <label htmlFor="option.value" style={{ marginLeft: "8px" }}>
                    {option.label}
                  </label>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CheckboxFilter;
