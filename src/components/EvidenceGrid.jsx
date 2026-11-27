import { useMemo, useState } from 'react';
import { evidenceSeed } from '../data/evidenceSeed.js';
import './EvidenceGrid.css';

const PAGE_SIZE = 6;

export default function EvidenceGrid({ items = evidenceSeed }) {
  const [tag, setTag] = useState('');
  const [page, setPage] = useState(1);
  const tags = useMemo(() => [...new Set(items.map((item) => item.tag))], [items]);
  const filtered = useMemo(() => items.filter((item) => !tag || item.tag === tag), [items, tag]);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const visibleItems = useMemo(
    () => filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE),
    [filtered, currentPage],
  );

  return (
    <section className="evidence-container" aria-labelledby="evidence-heading">
      <div className="evidence-content">
        <h2 id="evidence-heading">Evidence</h2>
        <label htmlFor="evidence-filter">Filter by tag</label>
        <select id="evidence-filter" value={tag} onChange={(event) => { setTag(event.target.value); setPage(1); }}>
          <option value="">All tags</option>
          {tags.map((value) => <option key={value} value={value}>{value}</option>)}
        </select>
        {visibleItems.length ? (
          <ul className="evidence-grid" aria-label="Evidence">
            {visibleItems.map((item) => <li key={item._id}><strong>{item.title}</strong><span>{item.tag}</span></li>)}
          </ul>
        ) : <p role="status">No evidence found.</p>}
        <nav className="evidence-pager" aria-label="Evidence pages">
          <button type="button" aria-label="Previous page" disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)}>Previous</button>
          <span aria-live="polite">Page {currentPage} of {totalPages}</span>
          <button type="button" aria-label="Next page" disabled={currentPage === totalPages} onClick={() => setPage(currentPage + 1)}>Next</button>
        </nav>
      </div>
    </section>
  );
}
