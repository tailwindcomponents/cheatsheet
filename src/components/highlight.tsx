import React from 'react';

// Wraps every case-insensitive occurrence of `query` in <mark>.
const Highlight = ({ text, query = '' }: { text: string; query?: string }) => {
    const needle = query.trim().toLowerCase();
    if (!needle) return <>{text}</>;

    const haystack = text.toLowerCase();
    const parts: React.ReactNode[] = [];
    let start = 0;
    let index = haystack.indexOf(needle);
    while (index !== -1) {
        if (index > start) parts.push(text.slice(start, index));
        parts.push(<mark key={index}>{text.slice(index, index + needle.length)}</mark>);
        start = index + needle.length;
        index = haystack.indexOf(needle, start);
    }
    parts.push(text.slice(start));
    return <>{parts}</>;
};

export default Highlight;
