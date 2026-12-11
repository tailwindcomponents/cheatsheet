import React from "react";
import classNames from "classnames";
import { CheckIcon, WarningIcon } from "./icons";

export const Toast = ({ text, isError = false }: { text: string; isError?: boolean }) => (
    <div
        className={classNames(
            "fixed z-50 flex items-center max-w-[calc(100vw-2rem)] gap-2 px-4 py-2.5 text-sm font-medium rounded-lg shadow-lg bottom-6 left-1/2 -translate-x-1/2 animate-toast-in",
            isError
                ? "bg-red-600 text-white"
                : "bg-gray-900 text-white ring-1 ring-white/10 dark:bg-white dark:text-gray-900 dark:ring-gray-900/10"
        )}
        role="alert"
    >
        {isError
            ? <WarningIcon className="size-4 shrink-0" />
            : <CheckIcon className="size-4 shrink-0 text-emerald-400 dark:text-emerald-600" />}
        <p className="truncate">{text}</p>
    </div>
);
