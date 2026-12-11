import React from 'react';
import { Link } from 'react-router-dom';
import { ReactComponent as Logo } from '../images/logo.svg';
import SearchBar from './searchBar';
import { ExternalLinkIcon, GitHubIcon, MoonIcon, SunIcon } from './icons';
import { Theme } from '../utils/theme';

// Shown in the header badge; version of this cheat sheet.
const CHEATSHEET_VERSION = "1.0.0";

type Props = {
    search: string;
    onSearch: (text: string) => void;
    onClearSearch: () => void;
    theme: Theme;
    onToggleTheme: () => void;
};

const iconButton = "inline-flex items-center justify-center rounded-lg size-9 text-gray-500 hover:text-gray-900 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-white dark:hover:bg-gray-800 transition-colors";

const Header = ({ search, onSearch, onClearSearch, theme, onToggleTheme }: Props) => (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/85 backdrop-blur dark:bg-gray-950/85 dark:border-gray-800">
        <div className="grid items-center max-w-screen-2xl grid-cols-[1fr_auto] gap-x-4 gap-y-3 px-4 py-3 mx-auto sm:px-6 lg:grid-cols-[1fr_minmax(0,28rem)_1fr]">
            <Link to="/" className="flex items-center min-w-0 gap-3 rounded-md justify-self-start" aria-label="Snowplow Tracker Protocol cheat sheet, home">
                <Logo className="w-auto h-6 text-gray-900 shrink-0 dark:text-white" aria-hidden="true" />
                <span className="hidden h-5 border-l border-gray-300 sm:block dark:border-gray-700" />
                <span className="items-center hidden gap-2 text-sm font-medium text-gray-600 sm:flex dark:text-gray-300 whitespace-nowrap">
                    Cheat sheet
                    <span className="px-1.5 py-px text-[0.6875rem] font-semibold rounded-md text-primary-700 bg-primary-50 dark:text-primary-200 dark:bg-primary-400/15 tabular-nums">
                        v{CHEATSHEET_VERSION}
                    </span>
                </span>
            </Link>

            <div className="col-span-2 row-start-2 lg:col-span-1 lg:row-start-1 lg:col-start-2">
                <SearchBar value={search} onChange={onSearch} onClear={onClearSearch} />
            </div>

            <nav className="flex items-center gap-1 justify-self-end" aria-label="External links">
                <a
                    href="https://docs.snowplow.io/docs/fundamentals/canonical-event/"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Official Snowplow canonical event documentation"
                    className="items-center hidden h-9 gap-1.5 px-3 mr-1 text-sm font-medium text-gray-600 rounded-lg sm:inline-flex hover:text-gray-900 hover:bg-gray-100 dark:text-gray-300 dark:hover:text-white dark:hover:bg-gray-800 transition-colors"
                >
                    Official docs
                    <ExternalLinkIcon className="size-3.5" />
                </a>
                <a
                    href="https://github.com/davidher-mann/cheatsheet"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Source code on GitHub"
                    aria-label="Source code on GitHub"
                    className={iconButton}
                >
                    <GitHubIcon className="size-5" />
                </a>
                <button
                    type="button"
                    onClick={onToggleTheme}
                    title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                    aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                    className={iconButton}
                >
                    {theme === 'dark' ? <SunIcon className="size-5" /> : <MoonIcon className="size-5" />}
                </button>
            </nav>
        </div>
    </header>
);

export default Header;
