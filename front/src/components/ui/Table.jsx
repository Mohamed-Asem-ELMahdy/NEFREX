import { useMemo, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { AgGridReact } from "ag-grid-react";
import { AG_GRID_LOCALE_EG } from "@ag-grid-community/locale";
import { Pencil, Trash2 } from "lucide-react";
import { AllCommunityModule, ModuleRegistry, themeQuartz } from "ag-grid-community";
import "ag-grid-community/styles/ag-theme-quartz.css";
import DateTimePicker from "./DateTimePicker";
import { Power, PowerOff } from "lucide-react";

const myTheme = themeQuartz.withParams({
    backgroundColor: "var(--color-white)",

    foregroundColor: "var(--color-brand-text-main)",

    headerBackgroundColor: "var(--color-brand-table-header)",
    headerColumnResizeHandleColor: "var(--color-brand-text-main)",
    headerIconColor: "var(--color-brand-text-main)",
    headerTextColor: "var(--color-brand-text-main)",

    wrapperBorder: true,
    wrapperBorderColor: `var(--color-neutral-300)`,

    rowBorder: true,
    rowHoverColor: `var(--color-slate-100)`,

    accentColor: "var(--color-primary-500)",
});

const gridStyleOverride = `
    /* 1. Removes the thick blue pinned divider line */
    .ag-pinned-left-header, 
    .ag-pinned-left-cols-container,
    .ag-pinned-right-header,
    .ag-pinned-right-cols-container {
        border-inline-end: none !important;
        border-inline-start: none !important;
    }

    /* 2. Removes the thin vertical line between Actions and other cells */
    /* We target the [col-id="actions"] specifically */
    .ag-cell[col-id="actions"] {
        border-inline-start: none !important;
        border-inline-end: none !important;
    }

    /* 3. Actions stay centered */
    .ag-cell[col-id="actions"] {
        justify-content: center !important;
    }

    /* 4. Standard text stays at the start */
    .ag-cell:not([col-id="actions"]) {
        justify-content: flex-start; 
    }
    
    /* For Arabic: Keep English order but push to the Right */
    .ag-cell.date-rtl-container {
        direction: ltr !important;
        justify-content: flex-end !important;
    }

    /* For English: Keep English order and stay on the Left */
    .ag-cell.date-ltr-container {
        justify-content: flex-start !important;
    }

    /* Remove the focus border from the actions cell specifically */
    .ag-cell[col-id="actions"]:focus,
    .ag-cell[col-id="actions"].ag-cell-focus {
        outline: none !important;
        border: none !important;
        box-shadow: none !important;
    }
`;

const STATUS_CONFIG = {
    AC: { label: "activate", color: "text-green-500", hover: "hover:text-green-600", icon: Power },
    NA: {
        label: "deactivate",
        color: "text-gray-500",
        hover: "hover:text-gray-600",
        icon: PowerOff,
    },
};

// For 2026-04-10
const formatDate = (value) => {
    if (!value) return "";
    const date = new Date(value); // Automatically converts UTC to Local

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
};

// For 15:11:44
const formatTime = (value) => {
    if (!value) return "";
    const date = new Date(value); // Automatically converts UTC to Local

    let hours = date.getHours();
    const minutes = date.getMinutes();
    const ampm = hours >= 12 ? "PM" : "AM";

    const displayHours = hours % 12 || 12;
    const displayMinutes = String(minutes).padStart(2, "0");

    return `${displayHours}:${displayMinutes} ${ampm}`;
};

// Combines both for 2026-04-10T15:11:44Z
const formatDateTime = (value) => {
    if (!value) return "";
    return `${formatDate(value)} ${formatTime(value)}`;
};

// Registering all community features
ModuleRegistry.registerModules([AllCommunityModule]);

export default function Table({
    rowData, // The data to display in the table
    columnDefinitions, // The column definitions (headers, field mappings, etc.)
    onEdit, // function to handle editing
    onDelete, // function to handle deleting
    height = 450, // Optional height for the grid, defaulting to 400px
    filter = true, // Enable filtering by default
    floatingFilter = false, // Shows the filter input below the header by default
    sortable = true, // Enable sorting by default
    resizable = true, // Enable column resizing by default
    pagination = false, // Enable pagination
    rowDrag = true, // Enable rowDrag
    pageSize = 10, // Size of the page
    pageSizeSelector = [10, 20, 50], // Options for Size of the page
    noDataText, // Text to display when there's no data
    allowStatusButton = false, // Whether to show status change buttons
    statusTransitions, // The allowed status transitions for the status change buttons
    onStatusChange, // function to handle status changes
}) {
    const { t: _, i18n } = useTranslation();
    const isRtl = i18n.language === "ar";

    // Define the Action Buttons Cell Renderer
    const ActionsRenderer = useCallback(
        (params) => {
            // Get the current status of the task (e.g., "NA")
            const currentStatus = params.data.status;

            // 2. Get the list of allowed transitions for this status
            const possibleNextStatuses = statusTransitions[currentStatus] || [];

            return (
                <div className="flex items-center justify-center gap-3 h-full cursor-default">
                    {/* edit button */}
                    <button
                        onClick={(e) => {
                            e.stopPropagation(); // Prevents row selection when clicking button
                            onEdit?.(params.data);
                        }}
                        className="text-blue-500 hover:text-blue-600 pt-2.5 cursor-pointer hover:scale-110"
                        title={_("edit")}
                    >
                        <Pencil size={18} />
                    </button>
                    {/* status button */}
                    {allowStatusButton &&
                        possibleNextStatuses.map((nextStatus) => {
                            const config = STATUS_CONFIG[nextStatus];

                            if (!config) return null; // Safety check: only render if we have a config for this status code

                            return (
                                <button
                                    key={nextStatus}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        onStatusChange?.(params.data, nextStatus);
                                    }}
                                    className={`${config.color} ${config.hover} pt-2.5 cursor-pointer hover:scale-110`}
                                    title={_(config.label)}
                                >
                                    <config.icon size={18} />
                                </button>
                            );
                        })}
                    {/* delete button */}
                    <button
                        onClick={(e) => {
                            e.stopPropagation(); // Prevents row selection when clicking button
                            onDelete?.(params.data);
                        }}
                        className="text-red-500 hover:text-red-600 pt-2.5 cursor-pointer hover:scale-110"
                        title={_("delete")}
                    >
                        <Trash2 size={18} />
                    </button>
                </div>
            );
        },
        [onEdit, onDelete, onStatusChange, allowStatusButton, statusTransitions, _]
    ); // Only recreates if these change

    // Automatically inject the Actions column into the definitions
    const finalColumnDefinitions = useMemo(() => {
        const actionsCol = {
            headerName: _("actions"),
            field: "actions",
            cellRenderer: ActionsRenderer,
            maxWidth: 100,
            filter: false,
            sortable: false,
            resizable: false,
            pinned: isRtl ? "left" : "right", // Pin it to the side
            // --- THE LOCKDOWN ---
            suppressMovable: true, // Can't move this column
            lockPosition: "left", // Lock it to the far edge of its container
            lockPinned: true, // Can't unpin this column
            suppressPinned: false, // OVERRIDE: Allow this specific column to stay pinned
            // --------------------
        };
        return isRtl ? [actionsCol, ...columnDefinitions] : [...columnDefinitions, actionsCol];
    }, [columnDefinitions, isRtl, ActionsRenderer, _]);

    const columnTypes = {
        date: {
            filter: "agDateColumnFilter",
            cellClass: isRtl ? "date-rtl-container" : "date-ltr-container",
            valueFormatter: ({ value }) => formatDate(value),
            filterValueGetter: (params) => {
                return formatDate(params.data[params.colDef.field]);
            },
        },

        time: {
            filter: "agDateColumnFilter",
            cellClass: isRtl ? "date-rtl-container" : "date-ltr-container",
            valueFormatter: ({ value }) => formatTime(value),
            filterValueGetter: (params) => {
                return formatTime(params.data[params.colDef.field]);
            },
        },

        dateTime: {
            filter: "agDateColumnFilter",
            cellClass: isRtl ? "date-rtl-container" : "date-ltr-container",
            valueFormatter: ({ value }) => formatDateTime(value),
            filterValueGetter: (params) => {
                return formatDateTime(params.data[params.colDef.field]);
            },
        },

        number: {
            filter: "agNumberColumnFilter",
        },

        text: {
            filter: "agTextColumnFilter",
        },

        translated_text: {
            filter: "agTextColumnFilter",
            valueFormatter: (params) => {
                const value = params.value;
                return value ? _(String(value).toLowerCase()) : "";
            },
            filterValueGetter: (params) => {
                const field = params.colDef.field;
                const value = params.data?.[field];
                return value ? _(String(value).toLowerCase()) : "";
            },
        },
    };

    // Default configurations for all columns
    const defaultColDef = useMemo(
        () => ({
            flex: 1,
            filter: filter,
            floatingFilter: floatingFilter,
            sortable: sortable,
            resizable: resizable,
            // wrapText: true, // Essential for auto-height
            // autoHeight: true, // Allows the row to grow based on content
        }),
        [filter, floatingFilter, sortable, resizable]
    );

    return (
        <div style={{ height: height, width: "100%" }}>
            {/* Injecting the CSS fix manually */}
            <style>{gridStyleOverride}</style>

            <AgGridReact
                rowData={rowData}
                columnDefs={finalColumnDefinitions}
                columnTypes={columnTypes}
                defaultColDef={defaultColDef}
                enableRtl={isRtl}
                pagination={pagination}
                paginationPageSize={pageSize}
                paginationPageSizeSelector={pageSizeSelector}
                localeText={isRtl ? AG_GRID_LOCALE_EG : undefined}
                theme={myTheme}
                rowDragManaged={rowDrag}
                rowDragEntireRow={rowDrag}
                rowDragMultiRow={rowDrag}
                rowSelection={{
                    mode: "multiRow",
                    headerCheckbox: true,
                    checkboxes: true,
                }}
                components={{
                    agDateInput: DateTimePicker,
                }}
                animateRows={true}
                overlayNoRowsTemplate={`<span class="ag-overlay-no-rows-center">${noDataText}</span>`}
                getRowId={(params) => params.data.id} // Essential for tracking deletions!
            />
        </div>
    );
}
