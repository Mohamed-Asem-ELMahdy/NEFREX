import "./Input.css";
import { TimesCircle, InfoCircle, ExclamationCircle, CheckCircle, AlertTriangle } from "../../Assets/Icons";
import { useRef } from "react";

const icon_Foreach_State = {
    default: InfoCircle,
    error:   ExclamationCircle,
    success: CheckCircle,
    warning: AlertTriangle
};

export default function TextAreaInput({
    size        = "l",            //{ l, m, s }
    shape       = "rectangle",    //{ rectangle, circle }
    placeholder = "placeholder",  //{ text displayed inside the input field }
    disabled    =  false,         //{ true, false }
    maxLength   =  10000,         //{ maximum number of letters user can enter }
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
    
    const handleClear = (e) => { 
        e.preventDefault();
        if (onChange) onChange({ target: { value: "" } });
        if (inputRef.current) inputRef.current.focus(); 
    };

    return (
        <>
            <div className={classes}>
                <textarea className="INPUT input-text-area" placeholder={placeholder} disabled={disabled} value={value} ref={inputRef} onBlur={onBlur} onChange={onChange} maxLength={maxLength}/>
                <TimesCircle className="input-icon icon-text" onMouseDown={(e) => handleClear(e)}/>
            </div>
            { message && (<div className={message_classes}> <Icon className={`message-icon-${size}`}/> {message} </div>)}
        </>
    );
}