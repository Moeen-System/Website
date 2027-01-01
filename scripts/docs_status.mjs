// Reports how far the public docs are behind the App, so docs updates can be batched.
// Usage: node scripts/docs_status.mjs [path-to-App-checkout] [--json]
// Reads content/docs/sync.json, compares it with the App's origin/main and lists the merged
// pull requests since the last docs update, with the docs pages each changed area affects.
import { execFileSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const args = process.argv.slice(2);
const json = args.includes('--json');
const app = args.find(arg => !arg.startsWith('--')) ?? root + '../Moeen';
// Ask the owner once this much has piled up: enough merged pull requests, or a week of changes.
const ASK_AFTER_PRS = 3;
const ASK_AFTER_DAYS = 7;

const git = (...command) => execFileSync('git', ['-C', app, ...command], { encoding: 'utf8' }).trim();
const sync = JSON.parse(await readFile(root + 'content/docs/sync.json', 'utf8'));
try { git('fetch', '--quiet', 'origin', 'main'); } catch { /* Offline: compare with the last fetched main. */ }
const head = git('rev-parse', 'origin/main');
const range = `${sync.app_commit}..${head}`;

// Each App area and the docs pages that describe it.
const areas = [
  [/modules\/tasks\//, ['workspace/tasks', 'connect/mcp_tools', 'developers/actions_reference']],
  [/modules\/chat\//, ['workspace/chat', 'workspace/calls', 'workspace/reminders', 'workspace/notifications']],
  [/modules\/meetings\//, ['workspace/calendar', 'workspace/booking_links', 'workspace/calls']],
  [/modules\/mail\//, ['workspace/mail']],
  [/modules\/data\//, ['workspace/files']],
  [/modules\/projects\//, ['workspace/teams']],
  [/modules\/inbox\//, ['workspace/activity', 'workspace/reminders']],
  [/modules\/home\//, ['workspace/home']],
  [/modules\/(hr|profiles)\//, ['workspace/people']],
  [/modules\/agents\//, ['ai/ai_chats']],
  [/modules\/skills\//, ['ai/skills']],
  [/modules\/integrations\//, ['connect/integrations']],
  [/modules\/mcp\//, ['connect/mcp', 'connect/mcp_tools', 'developers/api']],
  [/modules\/(settings|workspace)\//, ['admin/members_and_teams', 'admin/roles_and_permissions', 'admin/audit_log', 'admin/data_and_privacy']],
  [/modules\/(onboarding|auth)\/|apps\/api\/src\/auth/, ['get_started/quickstart', 'admin/security']],
  [/apps\/web\/src\/app\/ai\/|apps\/api\/src\/(ai|modules\/agents)/, ['ai/overview', 'ai/approvals', 'ai/usage']],
  [/billing|plans?\.ts/, ['admin/billing', 'ai/usage']],
  [/apps\/desktop\//, ['get_started/desktop_app', 'ai/on_your_mac']],
  [/apps\/mobile\//, ['get_started/mobile_app']],
  [/modules\/crm\//, ['workspace/crm', 'workspace/find_leads']],
  [/modules\/engineering\//, ['workspace/engineering']],
  [/apps\/web\/src\/app\/(shell|sidebar|command|page)/, ['get_started/navigation', 'resources/keyboard_shortcuts']],
  [/manifest\.ts$|packages\/core\/src\//, ['developers/actions_reference', 'developers/hybrid_model']],
  [/migrations\//, ['admin/data_and_privacy']],
];
const userFacing = /^(apps\/(web|api|desktop|mobile)\/src|apps\/mobile\/app|apps\/desktop|packages\/core\/src)\//;

const merges = git('log', '--first-parent', '--merges', '--format=%H%x09%cs%x09%s', range)
  .split('\n').filter(Boolean).map(line => {
    const [sha, date, subject] = line.split('\t');
    // Version bumps touch every package file; they change no documented behaviour.
    const files = git('diff', '--name-only', `${sha}^1`, sha).split('\n').filter(file => file && !/(package\.json|Cargo\.(toml|lock)|tauri\.conf\.json)$/.test(file));
    const pages = new Set();
    for (const file of files) for (const [pattern, targets] of areas) if (pattern.test(file)) targets.forEach(page => pages.add(page));
    const pr = subject.match(/#(\d+) from [^/]+\/(\S+)/);
    return { sha: sha.slice(0, 8), date, pr: pr ? Number(pr[1]) : null, branch: pr?.[2] ?? subject, userFacing: files.some(file => userFacing.test(file)), pages: [...pages].sort() };
  }).reverse();

const relevant = merges.filter(merge => merge.userFacing);
const oldest = relevant[0]?.date;
const days = oldest ? Math.floor((Date.now() - Date.parse(oldest)) / 86400000) : 0;
const version = JSON.parse(git('show', `${head}:package.json`)).version;
const pages = [...new Set(relevant.flatMap(merge => merge.pages))].sort();
const ask = relevant.length >= ASK_AFTER_PRS || (relevant.length > 0 && days >= ASK_AFTER_DAYS);
const status = { synced: sync, app: { commit: head, version }, merged: merges.length, user_facing: relevant.length, days_pending: days, ask_owner: ask, pages, merges };

if (json) console.log(JSON.stringify(status, null, 2));
else {
  console.log(`Docs reflect App ${sync.app_version} (${sync.app_commit.slice(0, 8)}, synced ${sync.synced_at}).`);
  console.log(`App main is ${version} (${head.slice(0, 8)}).`);
  if (!merges.length) console.log('No pull requests merged since. The docs are current.');
  else {
    console.log(`${merges.length} merged pull requests since, ${relevant.length} with user-facing changes, the oldest ${days} days ago.`);
    for (const merge of merges) console.log(`  ${merge.date}  ${merge.pr ? '#' + merge.pr : merge.sha}  ${merge.branch}${merge.userFacing ? '' : '  (no user-facing source)'}${merge.pages.length ? '\n      pages: ' + merge.pages.join(', ') : ''}`);
    console.log(pages.length ? `Docs pages to review: ${pages.join(', ')}` : 'No docs pages mapped; check the changes by hand.');
    console.log(ask ? 'Time to ask the owner whether to update the Docs.' : `Not yet: ask after ${ASK_AFTER_PRS} user-facing pull requests or ${ASK_AFTER_DAYS} days.`);
  }
}
