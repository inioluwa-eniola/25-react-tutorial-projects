import React from "react";
import data from "./data";
import { IoIosArrowDown } from "react-icons/io";
import "./styles.css";

// Single selection accordion

export default function Accordion() {
  const [selected, setSelected] = React.useState(null);
  const [enableMultiSelection, setEnableMultiSelection] = React.useState(false);
  const [multipleId, setMultipleId] = React.useState([]);

  function handleSingleSelection(currentId) {
    setSelected(currentId === selected ? null : currentId);
  }

  console.log(selected);

  function handleMultiSelection(currentId) {
    let copyOfMultipleId = [...multipleId];
    const indexOfCurrentId = copyOfMultipleId.indexOf(currentId);
    if (indexOfCurrentId === -1) copyOfMultipleId.push(currentId);
    else copyOfMultipleId.splice(indexOfCurrentId, 1);

    setMultipleId(copyOfMultipleId);
  }

  console.log(selected, multipleId);
  return (
    <div className="wrapper">
      <button
        onClick={() => setEnableMultiSelection((prevState) => !prevState)}
        className="multi-select-btn"
      >
        Enable Multi-selection
      </button>
      <div className="accordion">
        {data && data.length > 0 ? (
          data.map((dataItem) => (
            <div className="item">
              <div
                onClick={
                  enableMultiSelection
                    ? () => handleMultiSelection(dataItem.id)
                    : () => handleSingleSelection(dataItem.id)
                }
                className="title"
              >
                <h3>{dataItem.question}</h3>
                <span className="plus-icon">
                  <IoIosArrowDown />
                </span>
              </div>
        
              {enableMultiSelection
                ? multipleId.indexOf(dataItem.id) !== -1 && (
                    <div className="content">{dataItem.answer}</div>
                  )
                : selected === dataItem.id && (
                    <div className="content">{dataItem.answer}</div>
                  )}
              {/* {selected === dataItem.id ||
              multipleId.indexOf(dataItem.id) !== -1 ? (
                <div className="content">{dataItem.answer}</div>
              ) : null} */}
            </div>
          ))
        ) : (
          <div>No data found!</div>
        )}
      </div>
    </div>
  );
}
