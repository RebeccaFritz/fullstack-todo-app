import StarIconFilled from './StarIconFilled';

export interface StarryEyeProps extends React.SVGProps<SVGSVGElement> {
    size?: number; 
    outerEyeColor: string;
    /** Provide an array of up to five color strings. 
     * These colors will be applied to the five lashes starting on the left side of the icon.
     * If less then 5 colors are provided then the final lashes will be skipped.
     */
    lashColors?: string[];
    strokeWidth? : number;
}

const StarryEye = ({ 
  size = 24, 
  outerEyeColor, 
  lashColors = Array(5).fill(outerEyeColor), 
  pupilColor = outerEyeColor, 
  strokeWidth = 2, 
  ...props 
}: StarryEyeProps & {pupilColor?: string}) => {

  if (!Array.isArray(lashColors) || lashColors.length > 5) {
    console.warn(
      `StarryEye: lashColors received ${lashColors.length} colors, but only 5 are supported. Extra colors will be ignored.`
    );
  }

  const baseLashCoordinates = {x1: 12, y1: 4, x2: 12, y2: 2} // coordinates of the middle lash
  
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

      {/* Top lashes */}
      <line 
        x1={baseLashCoordinates.x1 - 9} 
        y1={baseLashCoordinates.y1 + 5} 
        x2={baseLashCoordinates.x2 - 10.5} 
        y2={baseLashCoordinates.y2 + 5.5} 
        stroke={lashColors[0]} strokeWidth="1.5" strokeLinecap="round" />
      <line 
        x1={baseLashCoordinates.x1 - 5} 
        y1={baseLashCoordinates.y1 + 2} 
        x2={baseLashCoordinates.x2 - 6.5} 
        y2={baseLashCoordinates.y2 + 1.75} 
        stroke={lashColors[1]} strokeWidth="1.5" strokeLinecap="round" />
      <line 
        x1={baseLashCoordinates.x1} // 12
        y1={baseLashCoordinates.y1} // 4
        x2={baseLashCoordinates.x2} // 12
        y2={baseLashCoordinates.y2} // 2
        stroke={lashColors[2]} strokeWidth="1.5" strokeLinecap="round" />
      <line 
        x1={baseLashCoordinates.x1 + 5} 
        y1={baseLashCoordinates.y1 + 2} 
        x2={baseLashCoordinates.x2 + 6.5} 
        y2={baseLashCoordinates.y2 + 1.75} 
        stroke={lashColors[3]} strokeWidth="1.5" strokeLinecap="round" />
      <line 
        x1={baseLashCoordinates.x1 + 9} 
        y1={baseLashCoordinates.y1 + 5} 
        x2={baseLashCoordinates.x2 + 10.5} 
        y2={baseLashCoordinates.y2 + 5.5} 
        stroke={lashColors[4]} strokeWidth="1.5" strokeLinecap="round" />

      {/* Outer eye shape */}
      <path d="M22 12C22 12 19 19 12 19C5 19 2 12 2 12C2 12 5 5 12 5C18.5 5 22 12 22 12Z"></path>

      {/* pupil */}
      <g transform="translate(7, 7)">
        <StarIconFilled size={10} color={pupilColor}/>
      </g>

      {/* Eye shine */}
      <g transform="translate(9, 7.5)">
        <ellipse 
          cx="4" cy="4" rx="1" ry="1" 
          fill="white" 
          stroke="none" 
          opacity="0.6" />
      </g>
    </svg>
  );
};

export default StarryEye;
