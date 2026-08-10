import { useState, useEffect } from 'react';

function Canvas({ canvasList, updateCanvasList }) {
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

  useEffect(() => {
    console.log('Canvas list updated on render:', canvasList);
  }, [canvasList]);

  return (
    <>
      <svg
        style={{
          width: '1000px',
          height: '550px', // Set fixed height for input fields
          boxSizing: 'border-box',
          overflow: 'auto',
        }}
      >
        {canvasList.map((canvas, index) => {
          if (canvas.type === 'Line') {
            return (
              <line
                key={index}
                x1={canvas.xaxis}
                y1={canvas.yaxis}
                x2={canvas.xaxis + canvas.length}
                y2={canvas.yaxis}
                stroke={canvas.color}
                strokeWidth="2"
              />
            );
          }
          if (canvas.type === 'Rectangle') {
            return (
              <rect
                key={index}
                x={canvas.xaxis}
                y={canvas.yaxis}
                width={canvas.length}
                height={canvas.breadth}
                fill={canvas.color}
              />
            );
          }
          if (canvas.type === 'Circle') {
            return (
              <circle
                key={index}
                cx={canvas.xaxis}
                cy={canvas.yaxis}
                r={canvas.radius}
                fill={canvas.color}
              />
            );
          }
          return null;
        })}
      </svg>
    </>
  );
}

export default Canvas;
