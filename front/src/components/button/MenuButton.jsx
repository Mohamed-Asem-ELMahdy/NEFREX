import './Button.css';
import { ChevronDown } from "../../Assets/Icons";
import { useEffect, useState } from "react";

export default function MenuButton({
    variant  = "primary",         //{ primary, secondary, tertiary, tertiary2, link }
    size     = "l",               //{ l, m, s, xs }
    shape    = "rectangle",       //{ rectangle, radius, circle }
    disabled = false,             //{ true, false }
    options  = [],                //{ [{ label, value }] }
    label    = "",                //{ the label of this MenuButton } 
    value,                        //{ the value of this MenuButton } 
    icon,                         //{ give it icon name } 
    icon_pos = "left",            //{ left, right }
    onClick,                      //{ function to call when button is clicked }
    onBlur,                       //{ function to call when the user leaves the MenuButton}
}) {

    const classes = `BUTTON btn-menu btn-${variant} btn-menu-${size} btn-menu-${shape}`;
    const Icon = icon;

    const [open, setOpen] = useState(false);
    const [displayValue, setDisplayValue] = useState(label);

    useEffect(() => {if(onBlur) onBlur();}, [value]);

    const handleShow = () => {
        if(disabled) return; 

        setOpen(open => !open);
    }

    const handleSelect = (option) => {
        setOpen(false);  

        setDisplayValue(option.label);
        if(onClick) onClick({ target: { value: option.value } });
    };

    return (
        <div className='menu-btn-wrapper'>
            <button className={classes} disabled={disabled} onClick={() => handleShow()} onBlur={() => setOpen(false)}>

                {icon && icon_pos === "left" && <Icon className="button-icon" />}
                <span className="menu-label"> {displayValue} </span>
                {icon && icon_pos === "right" && <Icon className="button-icon" />}

                <ChevronDown className={`menu-ChevronDown ${open? "open" : ""}`} />
            </button>

            {open && (
                <ul className="menu-btn-select-dropdown" role="listbox">
                    {options.map(option => (
                        <li key={option.value} role="option" aria-selected={value === option.value} className={value === option.value ? "menu-btn-selected" : "menu-btn-unselected"} onMouseDown={() => handleSelect(option)}>
                            {option.label}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
