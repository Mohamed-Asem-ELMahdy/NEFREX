import "./Input.css";
import { InfoCircle, ExclamationCircle, CheckCircle, AlertTriangle, CalendarAlt } from "../../Assets/Icons";
import { useRef } from "react";

const icon_Foreach_State = {
    default: InfoCircle,
    error:   ExclamationCircle,
    success: CheckCircle,
    warning: AlertTriangle
};

export default function DateInput({
    size        = "l",            //{ l, m, s }
    shape       = "rectangle",    //{ rectangle, circle }
    placeholder = "placeholder",  //{ text displayed inside the input field }
    disabled    =  false,         //{ true, false }
    min         = "0000-01-01",     //{ minimum date user can enter }
    max         = "9999-01-01",     //{ maximum date user can enter }
    value,                        //{ the value of this input } 
    state,                        //{ default, error, warning, success }
    message,                      //{ message you want to display }
    onChange,                     //{ function to call when Input is Changed } 
    onBlur,                       //{ function to call when the user leaves the input}
}) {

    const classes =`input-wrapper input-${state} input-${shape} input-${size}`;

    const message_classes= `input-message message-${state} message-${size}`;
    const Icon = icon_Foreach_State[state];

    const inputRef = useRef(null);
    
    const openCalendar = (e) => { 
        e.preventDefault();
        if (!inputRef.current) return
        
        inputRef.current.focus(); 
        inputRef.current.showPicker();
    };

    return (
        <>
            <div className={classes}>
                <input type="date" className="INPUT" placeholder={placeholder} disabled={disabled} value={value} ref={inputRef} onBlur={onBlur} onChange={onChange} min={min} max={max}/>
                <CalendarAlt className="input-icon icon-date" onMouseDown={(e) => {if(!disabled) openCalendar(e);}}/>
            </div>
            { message && (<div className={message_classes}> <Icon className={`message-icon-${size}`}/> {message} </div>)}
        </>
    );
}