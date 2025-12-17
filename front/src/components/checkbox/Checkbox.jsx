import './Checkbox.css';

export default function Checkbox({
    size     = "m",               //{ m, s }
    shape    = "rectangle",       //{ rectangle, circle }
    disabled =  false,            //{ true, false }
    value,                        // the value of this checkbox
    selected,                     // the currently selected value in the group
    onClick,                      // function to call when checkbox is clicked
    children,                     // the text or inner content
}) {
    const classes = `cbx-${size} cbx-${shape} cbx-box`;

    return (
        <label className="CHECKBOX">
            <input type="checkbox" disabled={disabled} checked={selected === value} onClick={onClick}/>
            <div className={classes}></div>
            {children && <div>{children}</div>}
        </label>
    );
}    