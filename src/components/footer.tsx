import React from 'react';

const link = "font-medium text-gray-700 hover:text-primary-700 dark:text-gray-300 dark:hover:text-primary-300 hover:underline";

const Footer = () => (
    <footer className="mt-12 border-t border-gray-200 dark:border-gray-800">
        <div className="px-4 py-6 mx-auto text-xs text-center text-gray-500 max-w-screen-2xl sm:text-left sm:px-6 dark:text-gray-400">
            <p>
                Built {new Date().getFullYear()} by <a href="https://www.hermann.digital" target="_blank" rel="noopener noreferrer" className={link}>hermann.digital</a>
                {' · '}
                Template by <a href="https://github.com/tailwindcomponents" target="_blank" rel="noopener noreferrer" className={link}>Tailwind Components</a>
            </p>
        </div>
    </footer>
);

export default Footer;
