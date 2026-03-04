import React from "react";
import { Status } from "@/types/enums";
/**
 * @description statusConfig is a record of the statuses and their corresponding React nodes
 * @example
 * const statusConfig: Record<Status, React.ReactNode> = {
 *     [Status.ACTIVE]: (
 *         <>
 *             <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
 *             <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
 *         </>
 *     ),
 * };
 */
export const statusConfig: Record<Status, React.ReactNode> = {
    [Status.ACTIVE]: (
        <div className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
        </div>
    ),
    [Status.INACTIVE]: (
        <div className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
        </div>
    ),
    [Status.PENDING]: (
        <div className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-500"></span>
        </div>
    ),
};
