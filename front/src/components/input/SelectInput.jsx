import './Input.css';
import { InfoCircle, ExclamationCircle, CheckCircle, AlertTriangle, ChevronDown } from "../../Assets/Icons";
import { useRef, useState, useEffect } from "react";

const icon_Foreach_State = {
    default: InfoCircle,
    error: ExclamationCircle,
    success: CheckCircle,
    warning: AlertTriangle,
};

export default function SelectInput({
    size        = "l",                //{ l, m, s }
    shape       = "rectangle",        //{ rectangle, circle }
    placeholder = "placeholder",      //{ text displayed inside the input field }
    disabled    = false,              //{ true, false }
    options     = [],                 //{ [{ label, value }] }
    maxLength   = 100,                //{ maximum number of characters user can enter }
    value,                            //{ the value of this input } 
    state,                            //{ default, error, warning, success }
    message,                          //{ message you want to display }
    onChange,                         //{ function to call when Input is Changed } 
    onBlur,                           //{ function to call when the user leaves the input}
}) {

    const classes = `input-wrapper input-${state} input-${shape} input-${size}`;

    const message_classes = `input-message message-${state} message-${size}`;
    const Icon = icon_Foreach_State[state];

    const [open, setOpen] = useState(false);
    const [search, setSearch] = useState("");
    const [selectedOption,setSelectedOption] = useState();

    const inputRef = useRef(null);

    const filteredOptions = options.filter(opt =>opt.label.toLowerCase().includes(search.toLowerCase()));

    useEffect(() => {if(onBlur) onBlur();}, [value]);

    const handleBlur = (e) => {
        setOpen(false);
        
        const found = options.find(opt => opt.label.toLowerCase() === search.toLowerCase());
        if(found) setSelectedOption(found);

        setSearch(found ? found.label : (selectedOption ? selectedOption.label : ""));
        if(onChange) onChange({ target: {   value: found? found.value : (selectedOption? selectedOption.value : "") } });    
    };

    const handleShow = (e) => {
        e.preventDefault();
        if(disabled) return; 
        
        setOpen(open => !open);
        (inputRef.current && !open)? inputRef.current.focus() : inputRef.current.blur();
    }

    const handleSelect = (option) => {
        setOpen(false);  

        setSelectedOption(option);
        
        setSearch(option.label);
        if(onChange) onChange({ target: { value: option.value } });
    };

    let displayValue  = (open)? search : 
                        (selectedOption)? selectedOption.label : "SELECT";

    return (
        <>
            <div className={classes}>
                <input type="text" className="INPUT" value={displayValue} placeholder={placeholder} disabled={disabled} ref={inputRef} onFocus={() => setOpen(true)} onChange={(e) => setSearch(e.target.value)} onBlur={(e) => handleBlur(e)} maxLength={maxLength}/>
                <ChevronDown className="input-icon icon-select" onMouseDown={(e) => handleShow(e)}/>

                {open && (
                    <ul className="input-select-dropdown" role="listbox">
                        {filteredOptions.length === 0 && (<li className="input-empty">No results</li>)}
                        {filteredOptions.map(option => (
                            <li key={option.value} role="option" aria-selected={value === option.value} className={value === option.value ? "input-selected" : "input-unselected"} onMouseDown={() => handleSelect(option)}>
                                {option.label}
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            {message && (<div className={message_classes}> <Icon className={`message-icon-${size}`} /> {message} </div>)}
        </>
    );
}
