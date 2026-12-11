import React from 'react';
import CategoryModel from '../modules/models/category';
import Subcategory from '../modules/models/subcategory';
import SubcategoryComponent from './subcategory';
import { ExternalLinkIcon } from './icons';

const Category = ({ category, query = '' }: { category: CategoryModel; query?: string }) => {
  const visible = category.content.filter((el: Subcategory) => el.table.length > 0);
  if (visible.length === 0) return null;

  return (
    <section className="mb-4 overflow-hidden bg-white border border-gray-200 shadow-sm rounded-xl dark:bg-gray-900 dark:border-gray-800 dark:shadow-none">
      <header className="flex items-center gap-2 px-4 py-3 border-b border-gray-100 dark:border-gray-800">
        <h2 className="flex-1 text-sm font-semibold text-gray-900 dark:text-gray-100">
          <a
            href={category.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded group hover:text-primary-700 dark:hover:text-primary-300"
          >
            {category.title}
            <ExternalLinkIcon className="text-gray-400 transition-opacity opacity-0 size-3.5 group-hover:opacity-100 group-focus-visible:opacity-100" />
          </a>
        </h2>
        <span className="px-2 text-xs font-medium tabular-nums text-gray-500 bg-gray-100 rounded-full py-0.5 dark:bg-gray-800 dark:text-gray-400" title={`${visible.length} parameters`}>
          {visible.length}
        </span>
      </header>
      {category.note && (
        <p className="px-4 py-2.5 text-xs leading-relaxed text-gray-600 border-b border-gray-100 dark:text-gray-400 dark:border-gray-800">
          {category.note}
        </p>
      )}
      <div className="divide-y divide-gray-100 dark:divide-gray-800">
        {visible.map((subcategory: Subcategory) => (
          <SubcategoryComponent key={subcategory.parameter} subcategory={subcategory} query={query} />
        ))}
      </div>
    </section>
  );
};

export default Category;
