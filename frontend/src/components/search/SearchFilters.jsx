import { PROGRAMS, YEAR_LEVELS } from '../../lib/people';
import { Button } from '../ui/Button';
import { DatePicker } from '../ui/DatePicker';
import { Field } from '../ui/Field';
import { Select } from '../ui/Select';

const SORTS = {
  session: [
    { value: 'relevance', label: 'Best match' },
    { value: 'newest', label: 'Newest' },
    { value: 'oldest', label: 'Oldest' },
  ],
  users: [
    { value: 'relevance', label: 'Best match' },
    { value: 'name', label: 'Name' },
  ],
};

const TIMES = [
  { value: 'Any Time', label: 'Any time' },
  { value: 'morning', label: 'Morning, 6 AM to 12 PM' },
  { value: 'afternoon', label: 'Afternoon, 12 to 6 PM' },
  { value: 'evening', label: 'Evening, 6 PM to 12 AM' },
  { value: 'night', label: 'Night, 12 to 6 AM' },
];

const PRIVACY = [
  { value: 'All Sessions', label: 'All sessions' },
  { value: 'public', label: 'Public' },
  { value: 'private', label: 'Private' },
];

/** Filters for the People and Sessions tabs. Changes apply straight away. */
export const SearchFilters = ({ tab, filters, onChange, onClear }) => {
  const select = (key, label, options) => (
    <Field label={label}>
      <Select size="sm" value={filters[key]} onChange={(value) => onChange({ [key]: value })} options={options} />
    </Field>
  );

  return (
    <div className="mb-6">
      <div className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4">
        {tab === 'session' ? (
          <>
            <Field label="Date">
              <DatePicker size="sm" placeholder="Any date" clearable value={filters.date} onChange={(date) => onChange({ date })} />
            </Field>
            {select('timeOfDay', 'Time', TIMES)}
            {select('privacy', 'Privacy', PRIVACY)}
          </>
        ) : (
          <>
            {select('program', 'Program', [{ value: 'All Programs', label: 'All programs' }, ...PROGRAMS])}
            {select('yearLevel', 'Year level', [{ value: 'All Year Levels', label: 'All years' }, ...YEAR_LEVELS])}
          </>
        )}
        {select('sortBy', 'Sort by', SORTS[tab])}
      </div>
      {onClear && (
        <Button variant="ghost" size="sm" className="-ml-3 mt-2 text-brand-600" onClick={onClear}>
          Clear filters
        </Button>
      )}
    </div>
  );
};
