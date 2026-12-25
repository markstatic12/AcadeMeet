import { MONTHS } from '../../lib/dates';

const inDays = (days) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return { month: MONTHS[date.getMonth()], day: date.getDate(), year: date.getFullYear() };
};

const example = (id, title, days, startTime, endTime, location, currentParticipants, maxParticipants, hostName, tags) => ({
  id,
  title,
  ...inDays(days),
  startTime,
  endTime,
  location,
  currentParticipants,
  maxParticipants,
  hostName,
  tags,
  status: 'SCHEDULED',
  sessionPrivacy: 'PUBLIC',
});

/** Sessions shown on the home page to explain the app. They are labelled as examples there. */
export const EXAMPLES = {
  calculus: example(
    'calculus',
    'Calculus 2: integration by parts',
    0,
    '3:00 PM',
    '5:00 PM',
    'Main library, 2nd floor',
    4,
    6,
    'Bea Santos',
    ['Calculus 2'],
  ),
  accounting: example(
    'accounting',
    'Financial accounting problem set',
    1,
    '10:30 AM',
    '12:00 PM',
    'Campus café',
    3,
    5,
    'Marco Reyes',
    ['Accounting'],
  ),
  structures: example(
    'structures',
    'Data structures: trees and graphs',
    3,
    '1:00 PM',
    '3:30 PM',
    'Engineering building, room 204',
    5,
    8,
    'Aisha Karim',
    ['Data structures'],
  ),
  thermo: example('thermo', 'Thermodynamics review', 5, '4:00 PM', '6:00 PM', 'Student center', 2, 7, 'Paolo Cruz', [
    'Thermodynamics',
  ]),
};
