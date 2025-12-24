import { useEffect, useState } from 'react'
import './App.css'

// Bu şey sanki yaşıyor ama düşünemiyor

function App() {
  const [position, setPosition] = useState({x: 50, y: 50});
  const [trail, setTrail] = useState([{x: 50, y: 50}]);

  useEffect(() => {
    const moveDot = () => {
      const newX = Math.random() * 100;
      const newY = Math.random() * 100;

      setPosition({x: newX, y: newY});
      setTrail(prev => {
        const newTrail = [...prev, {x: newX, y: newY}];
        return newTrail.slice(-100);
      });
    };

    moveDot();
    
    const interval = setInterval(moveDot, 1000 + Math.random() * 2000);

    return () => clearInterval(interval);
  }, []);

  const pathData = trail.length > 1 
    ? `M ${trail[0].x} ${trail[0].y} ` + 
      trail.slice(1).map(p => `L ${p.x} ${p.y}`).join(' ')
    : '';

  return (
    <>
     <div className='dot-div'>
      <svg className='trail-svg' viewBox="0 0 100 100" preserveAspectRatio="none">
        <path
          d={pathData}
          fill="none"
          stroke="rgb(145, 35, 35)"
          strokeWidth="0.3"
        />
      </svg>
      <span className='a-dot'
      style={{
        left: `${position.x}%`,
        top: `${position.y}%`,
      }}
      >.</span>
     </div>
    </>
  )
}

export default App