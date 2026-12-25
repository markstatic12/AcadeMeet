import { useMemo } from 'react';
import { to12Hour } from '../../utils/timeUtils';
import { Select } from './Select';

const QUARTER_HOURS = Array.from({ length: 96 }, (_, i) => {
  const hours = String(Math.floor(i / 4)).padStart(2, '0');
  const minutes = String((i % 4) * 15).padStart(2, '0');
  return `${hours}:${minutes}`;
});

/** Time dropdown in 15 minute steps. `value` is 24-hour 'HH:mm'. */
export const TimeSelect = ({ value, placeholder = 'Pick a time', scrollTo = '09:00', ...props }) => {
  const options = useMemo(() => {
    // Keep an existing time that falls between steps, so editing never changes it.
    const times = value && !QUARTER_HOURS.includes(value) ? [...QUARTER_HOURS, value].sort() : QUARTER_HOURS;
    return times.map((time) => ({ value: time, label: to12Hour(time) }));
  }, [value]);

  return <Select value={value} options={options} placeholder={placeholder} scrollTo={scrollTo} {...props} />;
};
