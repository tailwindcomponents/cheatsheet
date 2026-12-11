import React from 'react';
import { Link } from 'react-router-dom';

const NoMatch = () => (
    <main className="flex flex-col items-center justify-center min-h-screen px-4 font-sans text-center">
        <p className="text-sm font-semibold text-primary-700 dark:text-primary-300">404</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 dark:text-white">Page not found</h1>
        <p className="mt-3 text-gray-600 dark:text-gray-400">This page doesn't exist. The cheat sheet lives on the home page.</p>
        <Link to="/" className="px-4 py-2 mt-6 text-sm font-medium text-white rounded-lg bg-primary hover:bg-primary-700">
            Go to the cheat sheet
        </Link>
    </main>
);

export default NoMatch;
