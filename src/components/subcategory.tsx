import React, { useState, useEffect } from 'react';
import classNames from "classnames";
import SubcategoryModel from '../modules/models/subcategory';
import InfoTable from './infoTable';
import Highlight from './highlight';
import { ChevronRightIcon, ExternalLinkIcon } from './icons';
import useBus from 'use-bus';

const Subcategory = ({ subcategory, query = '' }: { subcategory: SubcategoryModel; query?: string }) => {
    const [isVisible, setIsVisible] = useState(false);
    const panelId = `panel-${subcategory.parameter}-${subcategory.title}`.replace(/[^\w-]/g, '-');

    useBus('ui/expand', () => setIsVisible(true));
    useBus('ui/collapse', () => setIsVisible(false));

    // Search results open up so the matching rows are visible right away;
    // clearing the search returns to the collapsed overview.
    useEffect(() => {
        setIsVisible(query !== '');
    }, [query]);

    return (
        <div>
            <h3>
                <button
                    type="button"
                    onClick={() => setIsVisible(!isVisible)}
                    aria-expanded={isVisible}
                    aria-controls={panelId}
                    className="flex items-center w-full gap-2 px-4 py-2.5 text-left transition-colors group hover:bg-gray-50 dark:hover:bg-gray-800/50 focus-visible:ring-inset focus-visible:ring-offset-0"
                >
                    <ChevronRightIcon className={classNames('size-3.5 shrink-0 text-gray-400 transition-transform duration-200 group-hover:text-gray-600 dark:group-hover:text-gray-300', {
                        'rotate-90': isVisible,
                    })} />
                    <span className="flex-1 text-sm text-gray-700 dark:text-gray-300">
                        <Highlight text={subcategory.title} query={query} />
                    </span>
                    <code className="px-1.5 py-0.5 font-mono text-xs font-medium rounded-md text-primary-700 bg-primary-50 ring-1 ring-inset ring-primary-600/15 dark:text-primary-200 dark:bg-primary-400/10 dark:ring-primary-300/20">
                        <Highlight text={subcategory.parameter} query={query} />
                    </code>
                </button>
            </h3>
            <div id={panelId} hidden={!isVisible} className="px-4 pt-1 pb-4">
                <p className="mb-3 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                    <Highlight text={subcategory.description} query={query} />
                </p>
                <InfoTable table={subcategory.table} query={query} />
                <a
                    href={subcategory.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 mt-2.5 text-xs font-medium rounded text-primary-700 hover:text-primary-900 hover:underline dark:text-primary-300 dark:hover:text-primary-200"
                >
                    Snowplow docs
                    <ExternalLinkIcon className="size-3" />
                </a>
            </div>
        </div>
    );
}

export default Subcategory;
