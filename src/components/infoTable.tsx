import React, { useState, useEffect } from 'react';
import classNames from "classnames";
import { copyTextToClipboard } from '../utils/copyTextToClipboard';
import { Toast } from "./toast";
import Highlight from './highlight';
import { CheckIcon, CopyIcon } from './icons';

// Turns the data's raw keys ("column_name:", "example value:") into readable labels.
const LABELS: Record<string, string> = {
    'parameter': 'Parameter',
    'type': 'Type',
    'column_name': 'Column',
    'example value': 'Example',
    'allowed values': 'Allowed values',
    'header': 'Header',
};

const toLabel = (key: string): string => {
    const clean = key.replace(/:\s*$/, '').trim();
    return LABELS[clean] ?? clean.replace(/_/g, ' ').replace(/^./, c => c.toUpperCase());
};

// Keeps the toast short for long Base64 / URL-encoded examples.
const preview = (text: string): string => text.length > 40 ? text.slice(0, 37) + '…' : text;

const InfoTable = ({ table, query = '' }: { table: string[][]; query?: string }) => {
    const [showToast, setShowToast] = useState(false);
    const [toastText, setToastText] = useState("");
    const [isError, setIsError] = useState(false);
    const [toastCount, setToastCount] = useState(0);
    const [copiedRow, setCopiedRow] = useState<string | null>(null);

    useEffect(() => {
        if (!showToast) return;
        const timer = setTimeout(() => setShowToast(false), 5000);
        return () => clearTimeout(timer);
    }, [showToast, toastCount]);

    function showMessage(text: string, error: boolean) {
        setToastText(text);
        setIsError(error);
        setShowToast(true);
        setToastCount((c) => c + 1);
    }

    async function copy(value: string, row: string) {
        try {
            await copyTextToClipboard(value);
            setCopiedRow(row);
            showMessage(`Copied "${preview(value)}" to clipboard`, false);
        } catch (err) {
            setCopiedRow(null);
            showMessage(`Failed to copy "${preview(value)}" to clipboard`, true);
        }
    }

    return (
        <>
            {showToast && <Toast text={toastText} isError={isError} />}
            <ul className="overflow-hidden bg-white border border-gray-200 divide-y divide-gray-100 rounded-lg dark:bg-gray-950 dark:border-gray-800 dark:divide-gray-800/70">
                {table.map(([key, value]: string[], index: number) => {
                    const copied = showToast && !isError && copiedRow === key;
                    return (
                        <li key={key + index}>
                            <button
                                type="button"
                                onClick={() => copy(value, key)}
                                title="Click to copy"
                                aria-label={`Copy ${toLabel(key)}: ${value}`}
                                className="grid w-full grid-cols-[6.5rem_1fr_1rem] items-baseline gap-3 px-3 py-2 text-left transition-colors cursor-copy group hover:bg-primary-50 dark:hover:bg-primary-400/10 focus-visible:ring-inset focus-visible:ring-offset-0"
                            >
                                <span className="text-xs text-gray-500 dark:text-gray-400">{toLabel(key)}</span>
                                {/* break-all: long Base64 / URL-encoded examples must wrap, otherwise they widen the whole layout */}
                                <span className="font-mono text-[0.8125rem] leading-5 text-gray-900 break-all dark:text-gray-100">
                                    <Highlight text={value} query={query} />
                                </span>
                                <span className={classNames('self-center transition-opacity', copied
                                    ? 'text-emerald-600 dark:text-emerald-400'
                                    : 'text-gray-400 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100')}>
                                    {copied ? <CheckIcon className="size-4" /> : <CopyIcon className="size-4" />}
                                </span>
                            </button>
                        </li>
                    );
                })}
            </ul>
        </>
    );
}

export default InfoTable;
