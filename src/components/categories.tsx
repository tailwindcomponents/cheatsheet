import React from 'react';
import Masonry from 'react-masonry-css';
import Category from '../modules/models/category';
import CategoryComponent from './category';
import { SearchIcon } from './icons';

const hasMatches = (category: Category) => category.content.some(subcategory => subcategory.table.length > 0);

const Categories = ({ cheatsheet, query = '', onClearSearch }: { cheatsheet: Category[]; query?: string; onClearSearch: () => void }) => {
    const visible = cheatsheet.filter(hasMatches);

    if (visible.length === 0) {
        return (
            <div className="flex flex-col items-center px-4 py-20 text-center">
                <div className="flex items-center justify-center mb-4 text-gray-400 bg-gray-100 rounded-full size-12 dark:bg-gray-800 dark:text-gray-500">
                    <SearchIcon className="size-6" />
                </div>
                <p className="font-medium text-gray-900 dark:text-gray-100">No parameters match “{query}”</p>
                <p className="max-w-sm mt-1 text-sm text-gray-500 dark:text-gray-400">
                    Try a parameter like <code className="font-mono">dtm</code>, a column like <code className="font-mono">user_id</code>, or a word from a description.
                </p>
                <button
                    type="button"
                    onClick={onClearSearch}
                    className="px-3 py-1.5 mt-5 text-sm font-medium text-white rounded-lg bg-primary hover:bg-primary-700"
                >
                    Clear search
                </button>
            </div>
        );
    }

    return (
        <Masonry
            breakpointCols={{
                default: 4,
                1535: 3,
                1023: 2,
                639: 1,
            }}
            className="flex w-auto -ml-4"
            columnClassName="pl-4 bg-clip-padding">
            {visible.map((category: Category) => <CategoryComponent key={category.title} category={category} query={query} />)}
        </Masonry>
    );
}

export default Categories;
