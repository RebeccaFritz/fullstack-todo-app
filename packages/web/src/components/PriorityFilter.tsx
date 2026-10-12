import { priorityColors } from '@todo-app/shared'
// import StarIconFilled from '../icons/StarIconFilled' For use when the filter button is clicked
import { HugeiconsIcon } from '@hugeicons/react';
import StarIcon from '@hugeicons/core-free-icons/StarIcon';
import "./PriorityFilter.css";

const StarStyling = [
    { size: 35, color: priorityColors.none.background, strokeWidth: 2.2, x: 0.16, y: 0},      // none
    { size: 45, color: priorityColors.low.background, strokeWidth: 1.9, x: 2.2, y: 7.5 },       // low
    { size: 60, color: priorityColors.medium.background, strokeWidth: 1.5, x: -3.24, y: 2 },    // medium
    { size: 75, color: priorityColors.high.background, strokeWidth: 1.5, x: -2.4, y: 6.625 },      // high
    { size: 85, color: priorityColors.urgent.background, strokeWidth: 1.2, x: 3.6, y: 2.75 },     // urgent
];


const PRIORITY_LABELS = ['none', 'low', 'medium', 'high', 'urgent'];

export default function PriorityFilter() {
    const handlePriorityClick = (priorityLevel: number) => {
        console.log(`Filtered by priority: ${PRIORITY_LABELS[priorityLevel]}`);
        console.info('TODO: Add filter logic \n\n File: PriorityFilter.tsx');
    }

    return (
        <div className='priority-filter__spiral'>
            {StarStyling.map((priority, index) => (
                <button
                    className="priority-filter__button"
                    key={index}
                    onClick={() => handlePriorityClick(index)}
                    aria-label={`Filter by ${PRIORITY_LABELS[index]} priority`}
                    style={{
                        transform: `translate(calc(-50% + ${priority.x}rem), calc(-50% + ${priority.y}rem))`
                    }}
                >
                    <HugeiconsIcon
                        className='priority-filter__icon'
                        icon={StarIcon}
                        size={priority.size}
                        color={priority.color}
                        strokeWidth={priority.strokeWidth}
                    />
                </button>
            ))}
        </div>
    )
}