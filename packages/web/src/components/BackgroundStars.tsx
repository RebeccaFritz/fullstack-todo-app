import StarIconFilled from '../icons/StarIconFilled';
import { priorityColors } from '@todo-app/shared';
import "./BackgroundStars.css";

const StarStyling = [
    { 
        size: "calc(var(--base--noneStarSize) * var(--widthMultiplier))", 
        color: priorityColors.none.colorOpacity35, 
        coordinates: [
            [66.845, 36.855], [16.781, 31.623], [18.459, 20.589], [21.648, 28.836], [43.352, 43.964], 
            [7.552, 10.294], [35.520, 25.196]
        ]}, // none
    { 
        size: "calc(var(--base--lowStarSize) * var(--widthMultiplier))", 
        color: priorityColors.low.colorOpacity35, 
        coordinates: 
        [
            [4.643, 28.039], [17.676, 48.116], [40.778, 29.12], [12.027, 10.067], [67.964, 27.982], 
            [35.8, 17.29], [1.007, 17.176], [56.665, 45.557], [73.055, 37.31], [51.518, 16.153], 
            [34.458, 45.102], [77.753, 10.124]
        ]}, // low
    { 
        size: "calc(var(--base--mediumStarSize) * var(--widthMultiplier))", 
        color: priorityColors.medium.colorOpacity35, 
        coordinates: [
            [2.070, 35.718], [74.117, 30.371], [33.003, 6.768], [56.944, 29.632], [42.121, 14.731], 
            [34.737, 37.822], [72.998, 22.011], [33.227, 30.769], [5.985, 15.527]
        ]}, // medium
    { 
        size: "calc(var(--base--highStarSize) * var(--widthMultiplier))", 
        color: priorityColors.high.colorOpacity35, 
        coordinates: [
            [49.393, 35.831], [24.948, 43.964], [52.413, 8.418], [48.050, 27.641], [40.834, 36.4]
        ]}, // high
    { 
        size: "calc(var(--base--urgentStarSize) * var(--widthMultiplier))", 
        color: priorityColors.urgent.colorOpacity35, 
        coordinates: [
            [60.692, 14.105], [20.305, 5.233], [8.894, 40.893], [70.593, 42.941], [69.922, 10.579]
        ]}, // urgent
]

export default function BackgroundStars() {

    return (
        <div>
            {renderStars()}
        </div>
    )
}

function renderStars() {
    return StarStyling.flatMap((priority, priorityIndex) => 
        priority.coordinates.map((star, index) => (
            <StarIconFilled 
                className='background__star'
                key={`star-${priorityIndex}-${index}`}
                style={{ 
                    left: `clamp(${priority.size}, calc(${star[0]}rem * 1.1 * var(--widthMultiplier)), 100vw) `, 
                    top: `clamp(5.5rem, calc(${star[1]}rem * 1.1 * var(--heightMultiplier)), 100vh)` 
                }}
                size={priority.size}
                color={priority.color}
                strokeWidth={0}
            />
        ))
    );
}