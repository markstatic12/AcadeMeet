import { ExternalLinkIcon, FileIcon, ImageIcon } from '../../icons';
import { getFileName } from '../../lib/files';
import { API_BASE_URL } from '../../services/apiHelper';
import { buildSafeDownloadUrl } from '../../utils/urlValidator';
import { Panel, SectionHeader } from '../ui/Panel';

const IMAGE = /\.(jpe?g|png|gif|webp)$/i;

const getFileUrl = (path) => {
  if (!path) return '#';
  return path.startsWith('http') ? path : buildSafeDownloadUrl(path, API_BASE_URL.replace(/\/api$/, ''));
};

/** Files the host attached. Each opens in a new tab. */
export const SessionNotes = ({ notes = [] }) => {
  if (!notes?.length) return null;

  return (
    <section>
      <SectionHeader title="Notes" />
      <Panel as="ul" className="divide-y divide-line overflow-hidden">
        {notes.map((note) => {
          const path = typeof note === 'string' ? note : note.filepath;
          const Icon = IMAGE.test(path) ? ImageIcon : FileIcon;
          return (
            <li key={path}>
              <a
                href={getFileUrl(path)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 items-center gap-3 px-4 py-3 text-sm font-semibold transition-colors hover:bg-canvas focus-visible:-outline-offset-2 sm:px-5"
              >
                <Icon className="h-5 w-5 shrink-0 text-brand-600" aria-hidden />
                <span className="min-w-0 flex-1 truncate">{getFileName(path)}</span>
                <ExternalLinkIcon className="h-4 w-4 shrink-0 text-ink-faint" aria-hidden />
              </a>
            </li>
          );
        })}
      </Panel>
    </section>
  );
};
