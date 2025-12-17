import './Switch.css';

export default function Switch({
    variant  = "ios",             //{ ios, material, custom }
    size     = "m",               //{ m, s }
    disabled =  false,            //{ true, false }
    value,                        // the value of this Switch
    selected,                     // the currently selected value in the group
    onClick,                      // function to call when Switch is clicked
    children,                     // the text or inner content
}) {

    const classes = `swt-${variant} swt-${size} swt-track`;

    return (
        <label className="SWITCH">
            <input type="checkbox" disabled={disabled} checked={selected === value} onClick={onClick}/>
            <div className={classes}></div>
            {children && <div>{children}</div>}
        </label>
    );
}