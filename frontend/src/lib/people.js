export const PROGRAMS = [
  { value: 'BSCS', label: 'BSCS', name: 'Computer Science' },
  { value: 'BSIT', label: 'BSIT', name: 'Information Technology' },
  { value: 'BSCE', label: 'BSCE', name: 'Civil Engineering' },
  { value: 'BSCPE', label: 'BSCpE', name: 'Computer Engineering' },
  { value: 'BSEE', label: 'BSEE', name: 'Electrical Engineering' },
  { value: 'BSME', label: 'BSME', name: 'Mechanical Engineering' },
  { value: 'BSA', label: 'BSA', name: 'Accountancy' },
  { value: 'BSBA', label: 'BSBA', name: 'Business Administration' },
];

/** Options that spell the program out, for wider dropdowns. */
export const PROGRAM_OPTIONS = PROGRAMS.map(({ value, label, name }) => ({ value, label: `${label}, ${name}` }));

export const YEAR_LEVELS = [
  { value: '1', label: '1st year' },
  { value: '2', label: '2nd year' },
  { value: '3', label: '3rd year' },
  { value: '4', label: '4th year' },
];

const ordinal = (n) => ({ 1: '1st', 2: '2nd', 3: '3rd' })[n] ?? `${n}th`;

/** 'BSCpE, 3rd year', using only what the person has filled in. */
export const describeStudent = ({ program, yearLevel }) =>
  [PROGRAMS.find((p) => p.value === program)?.label ?? program, yearLevel ? `${ordinal(Number(yearLevel))} year` : null]
    .filter(Boolean)
    .join(', ');
