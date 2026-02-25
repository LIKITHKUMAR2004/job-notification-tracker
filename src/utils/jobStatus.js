/**
 * Job status: jobTrackerStatus[jobId] = status.
 * History for digest: jobTrackerStatusHistory = [ { jobId, title, company, status, dateChanged } ].
 */

const STATUS_KEY = 'jobTrackerStatus';
const HISTORY_KEY = 'jobTrackerStatusHistory';
const VALID = ['Not Applied', 'Applied', 'Rejected', 'Selected'];

export function getStatus(jobId) {
  try {
    const raw = localStorage.getItem(STATUS_KEY);
    if (!raw) return 'Not Applied';
    const obj = JSON.parse(raw);
    const s = obj && obj[jobId];
    return VALID.includes(s) ? s : 'Not Applied';
  } catch {
    return 'Not Applied';
  }
}

export function setStatus(jobId, status) {
  if (!VALID.includes(status)) return;
  try {
    const raw = localStorage.getItem(STATUS_KEY);
    const obj = raw ? JSON.parse(raw) : {};
    obj[jobId] = status;
    localStorage.setItem(STATUS_KEY, JSON.stringify(obj));
  } catch {
    // ignore
  }
}

export function pushStatusUpdate(job, status) {
  if (!job || !VALID.includes(status) || status === 'Not Applied') return;
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    const list = raw ? JSON.parse(raw) : [];
    list.unshift({
      jobId: job.id,
      title: job.title || '',
      company: job.company || '',
      status,
      dateChanged: new Date().toISOString(),
    });
    localStorage.setItem(HISTORY_KEY, JSON.stringify(list.slice(0, 50)));
  } catch {
    // ignore
  }
}

export function getStatusHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const list = JSON.parse(raw);
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}
