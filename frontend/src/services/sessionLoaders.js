import { sortBySoonest } from '../lib/sessions';
import { sessionService } from './SessionService';

/* Loaders used by more than one screen, so that they can share what is already loaded. */

export const asList = (data) => (Array.isArray(data) ? data : []);
export const loadAllSessions = async () => sortBySoonest(asList(await sessionService.getAllSessions()));
export const loadFinishedSessions = async () => asList(await sessionService.getUserCompletedSessions());
