import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from './assets/vite.svg';
import heroImg from './assets/hero.png';
import Properties from './Properties.tsx';
import Canvas from './Canvas.tsx';
import './App.css';

function App() {
  const [canvasList, setCanvasList] = useState([]);

  //callback
  const updateCanvasList = (value) => {
    setCanvasList(value);
  };

  return (
    <>
      <div className="parentDiv">
        <div className="leftPanel">
          <p className="heading">Properties</p>

          <Properties
            canvasList={canvasList}
            updateCanvasList={updateCanvasList}
          />
        </div>
        <div className="canvasArea">
          <p className="heading">Canvas</p>
          <br />
          <Canvas canvasList={canvasList} updateCanvasList={updateCanvasList} />
        </div>
      </div>
    </>
  );
}

export default App;
