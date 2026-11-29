import { STATUSES, STATUS_LABELS } from '../schemas/book.js';
import '../styles/StatusFilter.css';

const OPTIONS = ['all', ...STATUSES];

function StatusFilter({ value, onChange }) {
  return (
    <div className="status-filter" role="group" aria-label="Filter by status">
      {OPTIONS.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={value === option}
          onClick={() => onChange(option)}
        >
          {option === 'all' ? 'All' : STATUS_LABELS[option]}
        </button>
      ))}
    </div>
  );
}

export default StatusFilter;
