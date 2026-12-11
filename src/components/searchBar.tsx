import React, { useRef, useEffect } from 'react';
import { SearchIcon, XIcon } from './icons';

type Props = {
    value: string;
    onChange: (text: string) => void;
    onClear: () => void;
};

const isTyping = (target: EventTarget | null) =>
    target instanceof HTMLElement && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName));

const SearchBar = ({ value, onChange, onClear }: Props) => {
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        // Focus on wide screens only; on phones it would pop up the keyboard.
        if (window.matchMedia?.('(min-width: 1024px)').matches) inputRef.current?.focus();

        // "/" jumps to the search field from anywhere on the page.
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === '/' && !event.metaKey && !event.ctrlKey && !event.altKey && !isTyping(event.target)) {
                event.preventDefault();
                inputRef.current?.focus();
                inputRef.current?.select();
            }
        };
        document.addEventListener('keydown', onKeyDown);
        return () => document.removeEventListener('keydown', onKeyDown);
    }, []);

    const clear = () => {
        onClear();
        inputRef.current?.focus();
    };

    return (
        <div className="relative w-full">
            <SearchIcon className="absolute text-gray-400 -translate-y-1/2 pointer-events-none size-4 left-3 top-1/2" />
            <input
                ref={inputRef}
                type="search"
                name="search"
                aria-label="Search parameters"
                placeholder="Search parameters, columns, examples…"
                autoComplete="off"
                spellCheck={false}
                value={value}
                onChange={event => onChange(event.target.value)}
                onKeyDown={event => {
                    if (event.key === 'Escape' && value) {
                        event.preventDefault();
                        clear();
                    }
                }}
                className="w-full h-10 text-sm text-gray-900 placeholder-gray-400 bg-gray-100 border-transparent rounded-lg pl-9 pr-10 dark:bg-gray-900 dark:text-gray-100 dark:placeholder-gray-500 dark:border-gray-800 focus:bg-white dark:focus:bg-gray-950 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 focus-visible:ring-offset-0"
            />
            {value ? (
                <button
                    type="button"
                    onClick={clear}
                    aria-label="Clear search"
                    className="absolute p-1 text-gray-400 -translate-y-1/2 rounded-md right-2 top-1/2 hover:text-gray-700 hover:bg-gray-200 dark:hover:text-gray-200 dark:hover:bg-gray-800"
                >
                    <XIcon className="size-4" />
                </button>
            ) : (
                <kbd className="absolute hidden px-1.5 font-sans text-xs text-gray-400 -translate-y-1/2 border border-gray-300 rounded pointer-events-none sm:block right-3 top-1/2 dark:border-gray-700 dark:text-gray-500" title="Press / to search">
                    /
                </kbd>
            )}
        </div>
    );
};

export default SearchBar;
