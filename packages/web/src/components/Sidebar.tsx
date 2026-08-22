import { colors, priorityColors } from '@todo-app/shared'
// import StarIconFilled from '../icons/StarIconFilled' For use when the filter button is clicked
import { HugeiconsIcon } from '@hugeicons/react';
import StarIcon from '@hugeicons/core-free-icons/StarIcon'
import "./Sidebar.css"

export default function Sidebar() {
    return (
        <div className="sidebar" style={{backgroundColor: colors.surfaceHeader}}>
            <PriorityFilter />
            <div style={{flex: 1}}></div>
        </div>
    )
}

console.info("TO DO: decide which file vhToPx and pxToVh should live in. I suspect these will be used more than once");
// const vhToPx = (vh: number) => (vh / 100) * window.innerHeight;
const pxToVh = (px: number) => (px / window.innerHeight) * 100;

const StarStyling = [
    { size: 35, color: priorityColors.none.background, strokeWidth: 2.2, x: 0.3, y: 0},      // none
    { size: 45, color: priorityColors.low.background, strokeWidth: 1.9, x: 2, y: pxToVh(45) + 11 },       // low
    { size: 60, color: priorityColors.medium.background, strokeWidth: 1.5, x: -2.7, y: 4.6 },    // medium
    { size: 75, color: priorityColors.high.background, strokeWidth: 1.5, x: -2.4, y: 15 },      // high
    { size: 90, color: priorityColors.urgent.background, strokeWidth: 1.2, x: 3, y: pxToVh(45) },     // urgent
];

function PriorityFilter() {
    return (
        <div className="sidebar" style={{backgroundColor: colors.surfaceHeader}}>
            <div className='priority-filters-spiral'>
                {StarStyling.map((priority, index) => {
                    return (
                        <HugeiconsIcon
                            key={index}
                            icon={StarIcon}
                            size={priority.size}
                            color={priority.color}
                            strokeWidth={priority.strokeWidth}
                            className="star-icon"
                            style={{
                                transform: `translate(calc(-50% + ${priority.x}vw), calc(-50% + ${priority.y}vh))`
                            }}
                        />
                    )
                })}
            </div>
            <div style={{flex: 1}}></div>
        </div>
    )
}