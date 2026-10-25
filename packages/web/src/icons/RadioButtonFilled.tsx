interface RadioButtonFilledProps extends React.SVGProps<SVGSVGElement> {
    size?: number | string; 
}

const RadioButtonFilled = ({size = 24, ...props}: RadioButtonFilledProps ) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size} color={"currentColor"} fill={"none"} {...props}>
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5"></circle>
    <circle cx="12" cy="12" r="7.5" fill="currentColor"></circle>
    </svg>
);

export default RadioButtonFilled;