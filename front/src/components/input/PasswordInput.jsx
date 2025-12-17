import "./Input.css";
import { InfoCircle, ExclamationCircle, CheckCircle, AlertTriangle, Eye, EyeSlash } from "../../Assets/Icons";
import { useRef, useState } from "react";

const icon_Foreach_State = {
    default: InfoCircle,
    error:   ExclamationCircle,
    success: CheckCircle,
    warning: AlertTriangle
};

export default function PasswordInput({
    size        = "l",            //{ l, m, s }
    shape       = "rectangle",    //{ rectangle, circle }
    placeholder = "placeholder",  //{ text displayed inside the input field }
    disabled    =  false,         //{ true, false }
    maxLength   =  128,           //{ maximum number of characters user can enter }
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
    const [showPassword, setShowPassword] = useState(false);
    
    const  togglePasswordVisibility = (e) => { 
        e.preventDefault();
        setShowPassword(showPassword => !showPassword);
        if (inputRef.current) inputRef.current.focus(); 
    };
    
    const [realValue, setRealValue] = useState("");
    function handleChange(e) {
        const typed = e.target.value;
        const diff = typed.length - realValue.length;
        let updated = realValue;
        
        if (diff > 0)  updated = realValue + typed.slice(-diff);       
        else           updated = realValue.slice(0, typed.length);
        
        setRealValue(updated);
        onChange({target: { value: updated }});
    }
    
    const displayedValue = showPassword? value: "●".repeat(value.length);
    
    return (
        <>
            <div className={classes}>
                <input type="text" className="INPUT" placeholder={placeholder} disabled={disabled} value={displayedValue} ref={inputRef} onBlur={onBlur} onChange={handleChange} maxLength={maxLength}/>
                {showPassword? 
                    <EyeSlash className="input-icon icon-password" onMouseDown={(e) => togglePasswordVisibility(e)}/> 
                    : 
                    <Eye      className="input-icon icon-password" onMouseDown={(e) => togglePasswordVisibility(e)}/> 
                }
            </div>
            { message && (<div className={message_classes}> <Icon className={`message-icon-${size}`}/> {message} </div>)}
        </>
    );
}