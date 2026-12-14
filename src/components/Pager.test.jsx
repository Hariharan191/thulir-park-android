import {fireEvent, render, screen} from '@testing-library/react';
import {describe, expect, it, vi} from 'vitest';
import Pager from './Pager';

describe('Pager', () => {
  it('hides when there is one page', () => {
    const {container} = render(<Pager result={{page: 1, totalPages: 1}} onPage={() => {}} />);
    expect(container).toBeEmptyDOMElement();
  });

  it('moves between pages', () => {
    const onPage = vi.fn();
    render(<Pager result={{page: 2, totalPages: 3, hasNext: true, hasPrevious: true}} onPage={onPage} />);
    expect(screen.getByText('Page 2 of 3')).toBeInTheDocument();
    fireEvent.click(screen.getByText(/Next/));
    fireEvent.click(screen.getByText(/Back/));
    expect(onPage.mock.calls).toEqual([[3], [1]]);
  });
});
