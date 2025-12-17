import './Button.css';
import { ChevronDown } from "../../Assets/Icons";

export default function Button({
    mode     = "default",         //{ default, icon, fab }
    variant  = "primary",         //{ primary, secondary, tertiary, tertiary2, link, fill, outline }
    size     = "l",               //{ xl, l, m, s, xs }
    shape    = "rectangle",       //{ rectangle, radius, circle }
    disabled =  false,            //{ true, false }
    icon,                         //{ give it icon name } 
    icon_pos = "center",          //{ center, left, right }
    onClick,                      //{ function to call when button is clicked }
    children,                     //{ The text or inner content }
}) {

    const classes = `BUTTON btn-${mode} btn-${variant} btn-${mode}-${size} btn-${mode}-${shape}`;
    const Icon = icon; 

    const hasText = Boolean(children);

    return (
        <button className={classes} disabled={disabled} onClick={onClick}>
            {!hasText && icon && icon_pos === "center" && <Icon className="button-icon"/>}

            {icon && icon_pos === "left"  && <Icon className="button-icon"/>}
            {hasText && children}  
            {icon && icon_pos === "right" && <Icon className="button-icon"/>}
        </button>
    );
}
