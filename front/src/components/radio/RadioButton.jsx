import './RadioButton.css';

export default function RadioButton({
    size     = "m",               //{ m, s }
    shape    = "rectangle",       //{ rectangle, circle }
    disabled =  false,            //{ true, false }
    value,                        // the value of this RadioButton
    selected,                     // the currently selected value in the group
    onClick,                      // function to call when RadioButton is clicked
    children,                     // the text or inner content
}) {
    const classes = `rbtn-${size} rbtn-${shape} rbtn-box`;

    return (
        <label className="RADIOBUTTON">
            <input type="radio" disabled={disabled} checked={selected === value} onClick={onClick} />
            <div className={classes}></div>
            {children && <div>{children}</div>}
        </label>
    );
}    