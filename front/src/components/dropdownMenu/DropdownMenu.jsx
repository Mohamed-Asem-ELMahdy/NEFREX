import "./DropdownMenu.css";
import { ChevronDown } from "../../Assets/Icons";
import { useState } from "react";

export default function DropdownMenu({
    size          = "l",          //{ l, m, s }
    style         = "default",    //{default -> normal row, red -> logout}
    label         =  "",          //{ What the user sees in the dropdown }
    disabled      = false,        //{ true, false }
    notifications = 0,            //{ number of notifications }
    icon,                         //{ give it icon name } 
    value,                        //{ What your code uses internally when the user selects it }
    selected,                     //{ the selected value }
    onClick,                      //{ function to call when DropdownMenu is clicked }
    children,                     //{ The nested menu items inside this menu item }
}) {

    const classes = `DROPDOWNMENU dropdown-row ddm-${style} ddm-${size} ${selected===value? "active" : ""}`;
    const Icon = icon; 

    const [open, setOpen] = useState(false);
    const hasChildren = Boolean(children);

    const handleClick = () => {
        if (disabled) return;

        if(onClick) onClick(value);
        if(hasChildren) setOpen((prev) => !prev);
    };

    return (
        <>
            <button className={classes} disabled={disabled} onClick={handleClick} role="menuitem">
                <div className="ddm-space">
                    {icon && <Icon className="ddm-icon"/>}
                    <span>{label}</span>
                </div>
                <div className="ddm-space">
                    { notifications > 0 && (<div className="ddm-notifications">{notifications}</div>)}
                    <ChevronDown className={`ddm-chevrondown ${open? "open" : ""} ${!hasChildren? "ddm-disappear" : ""}`}/>
                </div>
            </button>

            {hasChildren && open && (<>{children}</>)}
        </>
    );
}
