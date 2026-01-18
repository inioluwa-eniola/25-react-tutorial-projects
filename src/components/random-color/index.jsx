import React from "react";
import "./styles.css";

export default function RandomColor() {
  const [typeOfColor, setTypeOfColor] = React.useState("hex");
  const [color, setColor] = React.useState("#FFFFFF");

  function randomNumberUtility(length) {
    const randomNumber = Math.floor(Math.random() * length);
    return randomNumber;
  }

  function handleCreateRandomHexColor() {
    // #678765
    const alphaNumericChars = [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      "A",
      "B",
      "C",
      "D",
      "E",
      "F",
    ];
    let hexColor = "#";

    for (let i = 0; i < 6; i++) {
      const randomIndex = randomNumberUtility(alphaNumericChars.length);
      hexColor += alphaNumericChars[randomIndex];
    }
    console.log(hexColor);
    setColor(hexColor);
  }

  function handleCreateRandomRgbColor() {
    // rgb(255, 0, 255)
    const r = randomNumberUtility(256);
    const g = randomNumberUtility(256);
    const b = randomNumberUtility(256);

    const rgbColor = `rgb(${r}, ${g}, ${b})`;
    console.log(rgbColor);
    setColor(rgbColor);
  }

  React.useEffect(() => {
    typeOfColor === "hex"
    ? handleCreateRandomHexColor()
    : handleCreateRandomRgbColor();
  }, [typeOfColor]);

  return (
    <div
      className="color-btn-container"
      style={{
        width: "100vw",
        height: "100vh",
        backgroundColor: color,
      }}
    >
      <button onClick={() => setTypeOfColor("hex")}>Create HEX Color</button>
      <button onClick={() => setTypeOfColor("rgb")}>Create RGB Color</button>
      <button
        onClick={
          typeOfColor === "hex"
            ? handleCreateRandomHexColor
            : handleCreateRandomRgbColor
        }
      >
        Generate a Random Color
      </button>
      <div className="color">
        <h3>{`${typeOfColor === "hex" ? "Hex Color" : "RGB color"}: ${color}`}</h3>
      </div>
    </div>
  );
}
