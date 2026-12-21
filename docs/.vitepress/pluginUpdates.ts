import { execFileSync } from 'node:child_process';
import { relative, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { BUILD_BASE_DIR, DEPLOY_BASE_DIR, RELEASE_BASE_DIR, VELOCITY_BASE_DIR } from './constants';

// Repository root, resolved from this file's location so the Git lookups
// below work regardless of the process's current working directory.
const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');

const PRODUCT_BASE_DIRS = [BUILD_BASE_DIR, DEPLOY_BASE_DIR, RELEASE_BASE_DIR, VELOCITY_BASE_DIR];

// A Git log line for a plugin folder with no history yet (e.g. just added
// and not committed) falls back to this label instead of throwing.
const UNKNOWN_DATE_LABEL = 'unknown';

const updatedDates = new Map<string, string>();

const LAST_UPDATED_PATTERN = /(?:<br>)?(?:<span class="plugin-last-updated">)?Last updated: .+$/;

type PluginDetailTag = '#sourceconfig' | '#automation' | '#partner' | '#community' | '#utility';

const PLUGIN_DETAIL_TAGS: Record<PluginDetailTag, string> = {
  '#sourceconfig': '<span class="plugin-source-config">Source Config Plugin</span>',
  '#automation': '<span class="plugin-automation">Automation Plugin</span>',
  '#partner': '<span class="plugin-partner">Partner Plugin</span>',
  '#community': '<span class="plugin-community">Community Plugin</span>',
  '#utility': '<span class="plugin-utility">Utility</span>'
};

const DATE_FORMATTER = new Intl.DateTimeFormat('en-US', {
  year: 'numeric',
  month: 'long',
  day: 'numeric'
});

// Converts a Git "%cs" date (YYYY-MM-DD) into a human-readable form, e.g.
// "March 2, 2025". Non-date labels (e.g. the "unknown" fallback) pass through.
function formatDisplayDate(isoDate: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return isoDate;
  const [year, month, day] = isoDate.split('-').map(Number);
  return DATE_FORMATTER.format(new Date(Date.UTC(year, month - 1, day)));
}

function isPluginDetailTag(tag: string): tag is PluginDetailTag {
  return Object.prototype.hasOwnProperty.call(PLUGIN_DETAIL_TAGS, tag);
}

function formatPluginDetails(details: string | undefined): string | undefined {
  if (!details) return details;

  const normalizedDetails = Object.entries(PLUGIN_DETAIL_TAGS).reduce(
    (text, [tag, markup]) => text.split(markup).join(tag),
    details
  );

  return normalizedDetails.split(/(?:\r?\n|<br>)+/i).map((tag) => {
    const trimmedTag = tag.trim();
    if (isPluginDetailTag(trimmedTag)) return PLUGIN_DETAIL_TAGS[trimmedTag];
    if (trimmedTag.startsWith('#')) {
      throw new Error(`Unknown plug-in detail tag: ${trimmedTag}`);
    }
    return trimmedTag;
  }).join('<br>');
}

type PluginFeature = {
  details?: string;
  link?: string;
};

type ProductPageData = {
  relativePath: string;
  frontmatter: {
    features?: PluginFeature[];
  };
};

export function addPluginUpdatedDates(pageData: ProductPageData): void {
  const { frontmatter, relativePath } = pageData;
  const productDirectory = PRODUCT_BASE_DIRS.find(
    (dir) => relativePath === `${dir}/index.md`
  );

  if (!productDirectory || !frontmatter.features) return;

  const gitPaths = frontmatter.features.map((feature) => {
    if (!feature.link) {
      throw new Error(`Missing plugin link in ${productDirectory} product page.`);
    }

    const pluginDirectory = resolve(REPO_ROOT, 'docs', productDirectory, feature.link);
    return `${relative(REPO_ROOT, pluginDirectory).replace(/\\/g, '/')}/`;
  });

  const unresolvedPaths = gitPaths.filter((gitPath) => !updatedDates.has(gitPath));
  if (unresolvedPaths.length > 0) {
    const gitLog = execFileSync(
      'git',
      ['log', '--format=%cs%x09', '--name-only', '--', ...unresolvedPaths],
      {
        cwd: REPO_ROOT,
        encoding: 'utf8',
        maxBuffer: 1024 * 1024 * 64 // 64 MB; the default 1 MB can be exceeded by long histories.
      }
    );
    let currentDate = '';

    for (const line of gitLog.split(/\r?\n/)) {
      const dateMatch = /^(\d{4}-\d{2}-\d{2})\t$/.exec(line);
      if (dateMatch) {
        currentDate = dateMatch[1];
      } else if (currentDate) {
        const pluginDirectory = unresolvedPaths.find((gitPath) => line.startsWith(gitPath));
        if (pluginDirectory && !updatedDates.has(pluginDirectory)) {
          updatedDates.set(pluginDirectory, currentDate);
        }
      }
    }

    // Plugin folders with no commit history (e.g. newly added, uncommitted)
    // won't produce any log lines above; fall back instead of throwing so
    // one missing folder doesn't break the whole product page build.
    for (const gitPath of unresolvedPaths) {
      if (!updatedDates.has(gitPath)) {
        updatedDates.set(gitPath, UNKNOWN_DATE_LABEL);
      }
    }
  }

  for (const [feature, gitPath] of frontmatter.features.map((feature, index) => [feature, gitPaths[index]] as const)) {
    const updatedDate = updatedDates.get(gitPath)!;
    // Strip any previously appended date before re-appending, so re-running
    // this function for the same page data (e.g. dev server rebuilds) stays
    // idempotent instead of accumulating duplicate "Last updated" entries.
    const baseDetails = feature.details?.replace(LAST_UPDATED_PATTERN, '').trim();
    const detailsWithPluginType = productDirectory === DEPLOY_BASE_DIR
      ? formatPluginDetails(baseDetails)
      : baseDetails;
    feature.details = [detailsWithPluginType, `<span class="plugin-last-updated">Last updated: ${formatDisplayDate(updatedDate)}</span>`]
      .filter(Boolean)
      .join('<br>');
  }
}
