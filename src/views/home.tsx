import React, { useEffect, useMemo, useState } from 'react';
import { dispatch } from 'use-bus';

import Category from '../modules/models/category';
import cheatsheetData from '../modules/cheatsheet.json';
import { filterCheatsheet } from '../utils/filterCheatsheet';
import { Theme, applyTheme, getInitialTheme } from '../utils/theme';

import Header from '../components/header';
import Categories from '../components/categories';
import Footer from '../components/footer';
import { CollapseIcon, ExpandIcon, InfoIcon } from '../components/icons';

const json = cheatsheetData as Category[];

const countParameters = (categories: Category[]) =>
    categories.reduce((sum, category) => sum + category.content.filter(subcategory => subcategory.table.length > 0).length, 0);

const TOTAL_PARAMETERS = countParameters(json);

const toolbarButton = "inline-flex items-center gap-1.5 px-2.5 h-8 text-sm font-medium text-gray-600 rounded-lg hover:text-gray-900 hover:bg-gray-200/70 dark:text-gray-300 dark:hover:text-white dark:hover:bg-gray-800 transition-colors";

const Home = () => {
    const [input, setInput] = useState('');
    const [query, setQuery] = useState('');
    const [theme, setTheme] = useState<Theme>(getInitialTheme);

    useEffect(() => applyTheme(theme), [theme]);

    // Filtering redraws many elements, so short queries wait for a typing pause
    // instead of re-rendering on every keystroke.
    useEffect(() => {
        const text = input.trim();
        if (text.length === 0 || text.length >= 5) {
            setQuery(text);
            return;
        }
        const timer = window.setTimeout(() => setQuery(text), 300);
        return () => window.clearTimeout(timer);
    }, [input]);

    const cheatsheet = useMemo(() => filterCheatsheet(json, query), [query]);
    const matches = useMemo(() => countParameters(cheatsheet), [cheatsheet]);
    const clearSearch = () => setInput('');

    return (
        <div className="flex flex-col min-h-screen font-sans">
            <Header
                search={input}
                onSearch={setInput}
                onClearSearch={clearSearch}
                theme={theme}
                onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            />

            <main className="flex-1 w-full px-4 mx-auto max-w-screen-2xl sm:px-6">
                <div className="max-w-3xl pt-6 pb-6 sm:pt-14 sm:pb-8">
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
                        Snowplow Tracker Protocol cheat sheet
                    </h1>
                    <p className="mt-2 text-base leading-relaxed text-gray-600 sm:mt-3 sm:text-lg dark:text-gray-400">
                        Every tracker payload parameter with its type, warehouse column and an example value. Click any value to copy it.
                    </p>
                    <div role="note" className="flex items-start gap-2.5 px-4 py-3 mt-5 text-sm leading-relaxed border rounded-xl text-primary-900 bg-primary-50 border-primary-200 dark:text-primary-100 dark:bg-primary-400/10 dark:border-primary-400/25">
                        <InfoIcon className="size-5 shrink-0 text-primary-600 dark:text-primary-300" />
                        <p>
                            <strong className="font-semibold">Non-official reference</strong> compiled from the{' '}
                            <a
                                href="https://docs.snowplow.io/docs/fundamentals/canonical-event/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-medium underline underline-offset-2 decoration-primary-400/60 hover:decoration-current"
                            >
                                official Snowplow docs
                            </a>. It may be out of date. When in doubt, the official docs are right.
                        </p>
                    </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <p className="text-sm text-gray-500 dark:text-gray-400" aria-live="polite">
                        {query
                            ? <><span className="font-medium text-gray-900 dark:text-gray-100 tabular-nums">{matches}</span> of {TOTAL_PARAMETERS} parameters match “{query}”</>
                            : <><span className="font-medium text-gray-900 dark:text-gray-100 tabular-nums">{TOTAL_PARAMETERS}</span> parameters in {json.length} categories</>}
                    </p>
                    {matches > 0 && <div className="flex items-center gap-1 -mx-2.5 sm:mx-0 sm:-mr-2.5">
                        <button type="button" onClick={() => dispatch('ui/expand')} className={toolbarButton}>
                            <ExpandIcon className="size-4" />
                            Expand all
                        </button>
                        <button type="button" onClick={() => dispatch('ui/collapse')} className={toolbarButton}>
                            <CollapseIcon className="size-4" />
                            Collapse all
                        </button>
                    </div>}
                </div>

                <Categories cheatsheet={cheatsheet} query={query} onClearSearch={clearSearch} />
            </main>

            <Footer />
        </div>
    );
}

export default Home;
