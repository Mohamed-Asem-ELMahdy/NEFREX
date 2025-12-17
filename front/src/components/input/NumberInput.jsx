import "./Input.css";
import { InfoCircle, ExclamationCircle, CheckCircle, AlertTriangle, AngleUp, AngleDown} from "../../Assets/Icons";
import { useRef } from "react";

const icon_Foreach_State = {
    default: InfoCircle,
    error:   ExclamationCircle,
    success: CheckCircle,
    warning: AlertTriangle
};

export default function NumberInput({
    size        = "l",            //{ l, m, s }
    shape       = "rectangle",    //{ rectangle, circle }
    placeholder = "placeholder",  //{ text displayed inside the input field }
    disabled    =  false,         //{ true, false }
    max         =  1000000000,    //{ maximum number inside the input field }
    min         = -1000000000,    //{ minimum number inside the input field }
    value,                        //{ the value of this input }
    state,                        //{ default, error, warning, success }
    message,                      //{ message you want to display }
    onChange,                     //{ function to call when Input is Changed } 
    onBlur,                       //{ function to call when the user leaves the input}
}) {

    const classes =`input-wrapper input-${state} input-${shape} input-${size}`;

    const message_classes= `input-message message-${state} message-${size}`;
    const Icon = icon_Foreach_State[state];

    const handleChange = (e) => {
        const next = e.target.value;
        // Allow empty and valid numeric patterns
        if (onChange && (next === "" || next === "-" || /^-?\d*\.?\d*$/.test(next))) onChange(e);    
    }

    const handleBlur = () => {
        const num = Number(value);
        if(onChange) onChange({ target: { value: Number.isNaN(num)? 0 : Math.min(Math.max(num, min), max) } });
        if(onBlur)   onBlur();
    };

    const inputRef = useRef(null);
    const holdIntervalRef = useRef(null);
    const valueRef = useRef(value);
    valueRef.current = value;

    const startHold = (action) => (e) => {
        e.preventDefault();
        if (disabled || holdIntervalRef.current) return; 

        action();
        if(inputRef.current) inputRef.current.focus();

        holdIntervalRef.current = setInterval(() => { action(); }, 100); 
    };

    const stopHold = () => {
        clearInterval(holdIntervalRef.current);
        holdIntervalRef.current = null;
    };

    const increase = () => {
        const typed = Number(valueRef.current);
        const num = Number.isNaN(typed) ? 0 : typed;
        if(onChange) onChange({ target: { value: Math.min(num + 1, max) } });
    };

    const decrease = () => { 
        const typed = Number(valueRef.current);
        const num = Number.isNaN(typed) ? 0 : typed;
        if (onChange) onChange({ target: { value: Math.max(num - 1, min) } });
    };

    return (
        <>
            <div className={classes}>
                <input type="text" className="INPUT" placeholder={placeholder} disabled={disabled} value={value} ref={inputRef} onBlur={handleBlur} onChange={handleChange}/>
                <AngleUp   className="input-icon icon-increase" onMouseDown={startHold(increase)} onMouseUp={stopHold} onMouseLeave={stopHold}/>
                <AngleDown className="input-icon icon-decrease" onMouseDown={startHold(decrease)} onMouseUp={stopHold} onMouseLeave={stopHold}/>
            </div>
            { message && (<div className={message_classes}> <Icon className={`message-icon-${size}`}/> {message} </div>)}
        </>
    );
}