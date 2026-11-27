import { useMemo } from 'react';
import { useAppDispatch, useAppState } from '../context/AppProvider.jsx';
import './EvidenceGrid.css';

export default function EvidenceGrid({ items }) {
  const { evidenceList, filterTag: tag, currentPage: page, pageSize } = useAppState();
  const dispatch = useAppDispatch();
  const clips = items ?? evidenceList;
  const tags = useMemo(() => [...new Set(clips.map((item) => item.tag))], [clips]);
  const filtered = useMemo(() => clips.filter((item) => !tag || item.tag === tag), [clips, tag]);
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const visibleItems = useMemo(
    () => filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize),
    [filtered, currentPage, pageSize],
  );

  return (
    <section className="evidence-container" aria-labelledby="evidence-heading">
      <div className="evidence-content">
        <h2 id="evidence-heading">Evidence</h2>
        <label htmlFor="evidence-filter">Filter by tag</label>
        <select id="evidence-filter" value={tag} onChange={(event) => { dispatch({ type: 'SET_FILTER_TAG', payload: event.target.value }); dispatch({ type: 'SET_CURRENT_PAGE', payload: 1 }); }}>
          <option value="">All tags</option>
          {tags.map((value) => <option key={value} value={value}>{value}</option>)}
        </select>
        {visibleItems.length ? (
          <ul className="evidence-grid" aria-label="Evidence">
            {visibleItems.map((item) => <li key={item._id}><strong>{item.title}</strong><span>{item.tag}</span></li>)}
          </ul>
        ) : <p role="status">No evidence found.</p>}
        <nav className="evidence-pager" aria-label="Evidence pages">
          <button type="button" aria-label="Previous page" disabled={currentPage === 1} onClick={() => dispatch({ type: 'SET_CURRENT_PAGE', payload: currentPage - 1 })}>Previous</button>
          <span aria-live="polite">Page {currentPage} of {totalPages}</span>
          <button type="button" aria-label="Next page" disabled={currentPage === totalPages} onClick={() => dispatch({ type: 'SET_CURRENT_PAGE', payload: currentPage + 1 })}>Next</button>
        </nav>
      </div>
    </section>
  );
}
