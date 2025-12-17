import './Input.css';
import { InfoCircle, ExclamationCircle, CheckCircle, AlertTriangle, Search } from "../../Assets/Icons";
import { useRef, useState, useEffect } from "react";

const icon_Foreach_State = {
    default: InfoCircle,
    error: ExclamationCircle,
    success: CheckCircle,
    warning: AlertTriangle,
};

export default function SearchInput({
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

    const inputRef = useRef(null);

    const filteredOptions = options.filter(opt =>opt.label.toLowerCase().includes(search.toLowerCase()));

    useEffect(() => {if(onBlur) onBlur();}, [value]);

    const handleSearch = () => {
        if(disabled) return;

        setOpen(false);

        const found = options.find(opt => opt.label.toLowerCase() === search.toLowerCase());
        if(!found) {if(onChange) {onChange({ target: { value: "" } });} return;}

        setSearch(found.label);
        if(onChange) onChange({ target: { value: found.value } });
    }

    const handleSelect = (option) => {
        setOpen(false);  

        setSearch(option.label);
        if(onChange) onChange({ target: { value: option.value } });
    };

    return (
        <>
            <div className={classes}>
                <input type="text" className="INPUT" value={search} placeholder={placeholder} disabled={disabled} ref={inputRef} onFocus={() => setOpen(true)} onChange={(e) => setSearch(e.target.value)} onBlur={() => setOpen(false)} maxLength={maxLength}/>
                <Search className="input-icon icon-search" onClick={handleSearch}/>

                {open && (
                    <ul className="input-select-dropdown" role="listbox">
                        {filteredOptions.length === 0 && (<li className="input-empty">No results</li>)}
                        {filteredOptions.map(option => (
                            <li key={option.value} role="option" aria-selected={value === option.value} className={"input-unselected"} onMouseDown={() => handleSelect(option)}>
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
