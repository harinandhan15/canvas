import './Properties.css';
import { useState, useEffect } from 'react';

function Properties({ canvasList, updateCanvasList }) {
  const [shape, setShape] = useState('Line');

  const [lineData, setLineData] = useState({
    type: 'Line',
    length: 0,
    xaxis: 0,
    yaxis: 0,
    color: '#ffffff',
  });

  const [rectangleData, setrectangleData] = useState({
    type: 'Rectangle',
    length: 0,
    breadth: 0,
    xaxis: 0,
    yaxis: 0,
    color: '#ffffff',
  });

  const [circleData, setCircleData] = useState({
    type: 'Circle',
    radius: 0,
    xaxis: 0,
    yaxis: 0,
    color: '#ffffff',
  });

  const updateShape = (e) => {
    setShape(e.target.value);
  };

  const updateLinelength = (e) => {
    setLineData((prevData) => ({
      ...prevData,
      length: Number(e.target.value),
    }));
  };
  const updateLineXaxis = (e) => {
    setLineData((prevData) => ({
      ...prevData,
      xaxis: Number(e.target.value),
    }));
  };
  const updateLineYaxis = (e) => {
    setLineData((prevData) => ({
      ...prevData,
      yaxis: Number(e.target.value),
    }));
  };
  const updateLineColor = (e) => {
    setLineData((prevData) => ({
      ...prevData,
      color: e.target.value,
    }));
  };

  const updateRectanglelength = (e) => {
    setrectangleData((prevData) => ({
      ...prevData,
      length: Number(e.target.value),
    }));
  };
  const updateRectangleBreadth = (e) => {
    setrectangleData((prevData) => ({
      ...prevData,
      breadth: Number(e.target.value),
    }));
  };
  const updateRectangleXaxis = (e) => {
    setrectangleData((prevData) => ({
      ...prevData,
      xaxis: Number(e.target.value),
    }));
  };
  const updateRectangleYaxis = (e) => {
    setrectangleData((prevData) => ({
      ...prevData,
      yaxis: Number(e.target.value),
    }));
  };
  const updateRectangleColor = (e) => {
    setrectangleData((prevData) => ({
      ...prevData,
      color: e.target.value,
    }));
  };

  const updateCircleRadius = (e) => {
    setCircleData((prevData) => ({
      ...prevData,
      radius: Number(e.target.value),
    }));
  };
  const updateCircleXaxis = (e) => {
    setCircleData((prevData) => ({
      ...prevData,
      xaxis: Number(e.target.value),
    }));
  };
  const updateCircleYaxis = (e) => {
    setCircleData((prevData) => ({
      ...prevData,
      yaxis: Number(e.target.value),
    }));
  };
  const updateCircleColor = (e) => {
    setCircleData((prevData) => ({
      ...prevData,
      color: e.target.value,
    }));
  };

  const updateCanvas = () => {
    if (shape === 'Line') {
      const updatedList = [...canvasList, lineData];
      updateCanvasList(updatedList);
    }
    if (shape === 'Rectangle') {
      const updatedList = [...canvasList, rectangleData];
      updateCanvasList(updatedList);
    }
    if (shape === 'Circle') {
      const updatedList = [...canvasList, circleData];
      updateCanvasList(updatedList);
    }
  };

  const removeCanvas = (indexToRemove) => {
    const filteredList = canvasList.filter(
      (_, index) => index !== indexToRemove,
    );
    updateCanvasList(filteredList);
  };

  useEffect(() => {
    console.log('Canvas list updated on render:', canvasList);
  }, [canvasList]);

  return (
    <>
      <div
        style={{
          width: '370px',
          height: '570px', // Set fixed height for input fields
          boxSizing: 'border-box',
          overflowY: 'auto',
        }}
      >
        <p className="title">Shapes</p>
        <select className="shapeDropDown" value={shape} onChange={updateShape}>
          <option value="Line">Line</option>
          <option value="Rectangle">Rectangle</option>
          <option value="Circle">Circle</option>
        </select>
        <br />
        <div>
          {shape === 'Line' ? (
            <div>
              <div>
                <p>Length </p>
                <input
                  className="inputBox"
                  type="number"
                  onChange={updateLinelength}
                  value={lineData.length}
                />
              </div>
              <div>
                <p>X axis </p>
                <input
                  className="inputBox"
                  type="number"
                  onChange={updateLineXaxis}
                  value={lineData.xaxis}
                />
              </div>
              <div>
                <p>Y axis </p>
                <input
                  className="inputBox"
                  type="number"
                  onChange={updateLineYaxis}
                  value={lineData.yaxis}
                />
              </div>
              <div>
                <p>Color Picker </p>
                <input
                  className="shapeDropDown"
                  type="color"
                  onChange={updateLineColor}
                  value={lineData.color}
                />
              </div>
              <br />
              <button onClick={updateCanvas}> Add </button>
            </div>
          ) : shape === 'Rectangle' ? (
            <div>
              <div>
                <p>Length </p>
                <input
                  className="inputBox"
                  type="number"
                  onChange={updateRectanglelength}
                  value={rectangleData.length}
                />
              </div>
              <div>
                <p>Breadth </p>
                <input
                  className="inputBox"
                  type="number"
                  onChange={updateRectangleBreadth}
                  value={rectangleData.breadth}
                />
              </div>
              <div>
                <p>X axis </p>
                <input
                  className="inputBox"
                  type="number"
                  onChange={updateRectangleXaxis}
                  value={rectangleData.xaxis}
                />
              </div>
              <div>
                <p>Y axis </p>
                <input
                  className="inputBox"
                  type="number"
                  onChange={updateRectangleYaxis}
                  value={rectangleData.yaxis}
                />
              </div>
              <div>
                <p>Color Picker </p>
                <input
                  className="shapeDropDown"
                  type="color"
                  onChange={updateRectangleColor}
                  value={rectangleData.color}
                />
              </div>

              <br />
              <button onClick={updateCanvas}> Add </button>
            </div>
          ) : shape === 'Circle' ? (
            <div>
              <div>
                <p>Radius </p>
                <input
                  className="inputBox"
                  type="number"
                  onChange={updateCircleRadius}
                  value={circleData.radius}
                />
              </div>
              <div>
                <p>X axis </p>
                <input
                  className="inputBox"
                  type="number"
                  onChange={updateCircleXaxis}
                  value={circleData.xaxis}
                />
              </div>
              <div>
                <p>Y axis </p>
                <input
                  className="inputBox"
                  type="number"
                  onChange={updateCircleYaxis}
                  value={circleData.yaxis}
                />
              </div>
              <div>
                <p>Color Picker </p>
                <input
                  className="shapeDropDown"
                  type="color"
                  onChange={updateCircleColor}
                  value={circleData.color}
                />
              </div>

              <br />
              <button onClick={updateCanvas}> Add </button>
            </div>
          ) : (
            <div />
          )}
        </div>
        <p className="title">Canvas Items</p>
        <div>
          {canvasList.map((canvas, index) => {
            return (
              <div
                key={index}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '8px',
                  width: '270px',
                  height: '30px',
                  boxSizing: 'border-box',
                  overflow: 'auto',
                }}
              >
                <span>{canvas.type}</span>
                <button onClick={() => removeCanvas(index)}>🗑️</button>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

export default Properties;
