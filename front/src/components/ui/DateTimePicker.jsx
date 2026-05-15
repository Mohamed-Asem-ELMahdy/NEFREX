import React, { useEffect, useImperativeHandle, forwardRef, useRef } from "react";
import flatpickr from "flatpickr";
import "flatpickr/dist/flatpickr.min.css";
import { Arabic } from "flatpickr/dist/l10n/ar.js";
import { useTranslation } from "react-i18next";
import { useGridDate } from "ag-grid-react";

// --- Helpers ---
const resetTime = (date, ignorTime) => {
    if (!date) return null;
    const copy = new Date(date);
    if (ignorTime) copy.setHours(0, 0, 0, 0);
    return copy;
};

const getDateFormat = (is24Hour, dateOnly, timeOnly) => {
    const timeFmt = is24Hour ? "H:i" : "h:i K";

    if (timeOnly) return timeFmt;
    if (dateOnly) return "Y-m-d";

    return `Y-m-d ${timeFmt}`; // Default: Date + Time
};

const getPlaceHolder = (is24Hour, dateOnly, timeOnly) => {
    const timeFmt = is24Hour ? "HH:mm" : "HH:mm AM";

    if (timeOnly) return timeFmt;
    if (dateOnly) return "YYYY-MM-DD";

    return `YYYY-MM-DD ${timeFmt}`; // Default: Date + Time
};

const DateTimePicker = forwardRef((props, ref) => {
    const {
        inputRef,
        value,
        onChange,
        onBlur,
        isDateInput = false, // Whether this is used as a standalone date input or within AG Grid (which has special handling)
        onDateChange, // AG Grid or parent callback for date selection
    } = props;

    const { i18n } = useTranslation();
    const internalRef = useRef(null);
    const fp = useRef(null);
    const targetRef = inputRef || internalRef;

    // --- (Default behavior is "Date + Time") ---
    const dateOnly = props.filterParams?.dateOnly ?? props.dateOnly ?? false;
    const timeOnly = props.filterParams?.timeOnly ?? props.timeOnly ?? false;
    const is24Hour = props.filterParams?.is24Hour ?? props.is24Hour ?? false;
    const min = props.filterParams?.min ?? props.min ?? "0000-01-01";
    const max = props.filterParams?.max ?? props.max ?? "9999-12-31";
    const placeholder =
        props.filterParams?.placeholder ??
        props.placeholder ??
        getPlaceHolder(is24Hour, dateOnly, timeOnly);

    // 2. REFS FOR CALLBACKS (Prevents re-init of flatpickr on every render)
    const callbacks = useRef({ onBlur, onChange, onDateChange });
    useEffect(() => {
        callbacks.current = { onBlur, onChange, onDateChange };
    }, [onBlur, onChange, onDateChange]);

    // Integrate with AG Grid date helpers so grid can set placeholder
    useGridDate({
        setInputPlaceholder: (p) =>
            targetRef?.current?.setAttribute("placeholder", placeholder || p),
    });

    // Imperative API
    useImperativeHandle(ref, () => ({
        open: () => fp.current?.open(),
        close: () => fp.current?.close(),
        isOpen: () => fp.current?.isOpen ?? false,
        getDate: () => resetTime(fp.current?.selectedDates?.[0], dateOnly),
        setDate: (date) => fp.current?.setDate(date, false),
        isPopup: () => true,
    }));

    useEffect(() => {
        if (!targetRef.current) return;

        fp.current = flatpickr(targetRef.current, {
            locale: i18n.language === "ar" ? Arabic : "default",
            disableMobile: true,
            closeOnSelect: false,
            clickOpens: !isDateInput,
            allowInput: !isDateInput,

            // --- Configuration ---
            noCalendar: timeOnly, // Hides the date grid if it's time only
            enableTime: !dateOnly, // Enable time if it's not date only
            time_24hr: is24Hour,
            defaultDate: value || null,
            dateFormat: getDateFormat(is24Hour, dateOnly, timeOnly),

            formatDate: (date, format) => {
                const formatted = flatpickr.formatDate(date, format);

                if (!is24Hour && i18n.language === "ar")
                    return formatted.replace("ص", "AM").replace("م", "PM");
                return formatted;
            },

            // --- Date Limits ---
            minDate: min,
            maxDate: max,

            // --- Event Handling ---
            onOpen: (selectedDates, dateStr, instance) => {
                const isDark = document.documentElement.classList.contains("dark");
                instance.calendarContainer.classList.toggle("dark", isDark);

                instance.calendarContainer.classList.add("ag-custom-component-popup");
            },
            onChange: (selectedDates, dateStr) => {
                const { onChange, onDateChange } = callbacks.current;
                onDateChange?.(selectedDates[0]);
                onChange?.({ target: { value: dateStr } });
            },
            onClose: () => {
                callbacks.current.onBlur?.();
            },
        });
        return () => fp.current?.destroy();
    }, [i18n.language, timeOnly, dateOnly, is24Hour, min, max, isDateInput]);

    // Add this useEffect below your main Flatpickr initialization useEffect
    useEffect(() => {
        if (!fp.current) return;

        if (!value) {
            fp.current.clear();
        } else {
            // This ensures that when 'value' changes (e.g., clicking Edit),
            // Flatpickr jumps to that date. 'true' means don't trigger onChange.
            fp.current.setDate(value, false);
        }
    }, [value]);

    return (
        <>
            {!inputRef && (
                <div className="ag-input-wrapper ag-date-field-input-wrapper min-w-45!">
                    <input
                        ref={targetRef}
                        className="ag-input-field-input ag-text-field-input pl-2!"
                        dir="ltr"
                        placeholder={placeholder}
                        readOnly={true}
                    />
                </div>
            )}
        </>
    );
});

export default DateTimePicker;
