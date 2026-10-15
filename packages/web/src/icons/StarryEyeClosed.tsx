import { type StarryEyeProps } from './StarryEye'

const StarryEyeClosed = ({ 
  size = 24, 
  outerEyeColor, 
  lashColors = Array(5).fill(outerEyeColor), 
  strokeWidth = 2, 
  ...props 
}: StarryEyeProps) => {

  if (!Array.isArray(lashColors) || lashColors.length > 5) {
    console.warn(
      `StarryEyeClosed: lashColors received ${lashColors.length} colors, but only 5 are supported. Extra colors will be ignored.`
    );
  }

  const baseLashCoordinates = {x1: 12, y1: 20, x2: 12, y2: 22} // coordinates of the middle lash
  
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      width={size} 
      height={size} 
      color={outerEyeColor} 
      fill="none" 
      stroke="currentColor" 
      strokeWidth={strokeWidth} 
      strokeLinejoin="round" 
      {...props}>

      {/* lashes */}

      <line 
        x1={baseLashCoordinates.x1 - 9} 
        y1={baseLashCoordinates.y1 - 5} 
        x2={baseLashCoordinates.x2 - 10.5} 
        y2={baseLashCoordinates.y2 - 5.5} 
        stroke={lashColors[0]} strokeWidth="1.5" strokeLinecap="round" />
      <line 
        x1={baseLashCoordinates.x1 - 5} 
        y1={baseLashCoordinates.y1 - 2} 
        x2={baseLashCoordinates.x2 - 6.5} 
        y2={baseLashCoordinates.y2 - 1.75} 
        stroke={lashColors[1]} strokeWidth="1.5" strokeLinecap="round" />
      <line 
        x1={baseLashCoordinates.x1} // 12
        y1={baseLashCoordinates.y1} // 19
        x2={baseLashCoordinates.x2} // 12
        y2={baseLashCoordinates.y2} // 22
        stroke={lashColors[2]} strokeWidth="1.5" strokeLinecap="round" />
      <line 
        x1={baseLashCoordinates.x1 + 5} 
        y1={baseLashCoordinates.y1 - 2} 
        x2={baseLashCoordinates.x2 + 6.5} 
        y2={baseLashCoordinates.y2 - 1.75} 
        stroke={lashColors[3]} strokeWidth="1.5" strokeLinecap="round" />
      <line 
        x1={baseLashCoordinates.x1 + 9} 
        y1={baseLashCoordinates.y1 - 5} 
        x2={baseLashCoordinates.x2 + 10.5}
        y2={baseLashCoordinates.y2 - 5.5} 
        stroke={lashColors[4]} strokeWidth="1.5" strokeLinecap="round" />

      {/* Outer eye shape */}
      <path 
        d="M22 12 C22 12 19 19 12 19 C5 19 2 12 2 12" 
        stroke={outerEyeColor}
        fill="none"
        strokeWidth={strokeWidth}
        strokeLinecap="round"/>

    </svg>
  );
};

export default StarryEyeClosed;
