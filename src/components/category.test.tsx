import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';

jest.mock('use-bus', () => () => {});

import Category from './category';
import CategoryModel from '../modules/models/category';

describe('Category component', () => {
    test('preserves subcategory open/closed state by parameter key across filtering', () => {
        const categoryData: CategoryModel = {
            title: 'Test Category',
            link: 'https://example.com',
            content: [
                {
                    title: 'First Subcategory',
                    parameter: 'sub_one',
                    link: 'https://example.com/1',
                    description: 'Description 1',
                    table: [['col1', 'col2']],
                },
                {
                    title: 'Second Subcategory',
                    parameter: 'sub_two',
                    link: 'https://example.com/2',
                    description: 'Description 2',
                    table: [['col3', 'col4']],
                },
            ],
        };

        const { rerender } = render(<Category category={categoryData} />);

        // Expand the first subcategory
        const firstHeader = screen.getByText('First Subcategory');
        fireEvent.click(firstHeader);

        // Description 1 is expanded, Description 2 is collapsed
        expect(screen.getByText('Description 1')).toBeVisible();
        expect(screen.getByText('Description 2')).not.toBeVisible();
        expect(screen.getByRole('button', { name: /First Subcategory/ })).toHaveAttribute('aria-expanded', 'true');

        // Now simulate search filter: 'First Subcategory' has empty table, so it's filtered out
        const filteredCategoryData: CategoryModel = {
            ...categoryData,
            content: [
                {
                    ...categoryData.content[0],
                    table: [], // filtered out
                },
                categoryData.content[1],
            ],
        };

        rerender(<Category category={filteredCategoryData} />);

        // Second Subcategory is now at position 0, but it should still be collapsed
        expect(screen.getByText('Description 2')).not.toBeVisible();
        expect(screen.getByRole('button', { name: /Second Subcategory/ })).toHaveAttribute('aria-expanded', 'false');
    });

    test('renders nothing when no subcategory has visible rows', () => {
        const { container } = render(<Category category={{
            title: 'Empty',
            link: 'https://example.com',
            content: [{ title: 'Gone', parameter: 'x', link: 'https://example.com', description: '', table: [] }],
        }} />);
        expect(container).toBeEmptyDOMElement();
    });

    test('opens subcategories while searching and highlights the match', () => {
        render(<Category category={{
            title: 'Timestamps',
            link: 'https://example.com',
            content: [{ title: 'Device timestamp', parameter: 'dtm', link: 'https://example.com', description: 'When the event happened', table: [['type:', 'int']] }],
        }} query="device" />);
        expect(screen.getByText('When the event happened')).toBeVisible();
        expect(screen.getByText('Device', { selector: 'mark' })).toBeInTheDocument();
    });
});
