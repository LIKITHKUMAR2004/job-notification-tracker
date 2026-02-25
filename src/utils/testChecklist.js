/**
 * Test checklist state: jobTrackerTestStatus = { [itemId]: boolean }
 */

const STORAGE_KEY = 'jobTrackerTestStatus';

export const TEST_IDS = [
  'prefPersist',
  'matchScore',
  'showMatches',
  'savePersist',
  'applyNewTab',
  'statusPersist',
  'statusFilter',
  'digestTop10',
  'digestPersist',
  'noConsoleErrors',
];

const DEFAULT_STATE = Object.fromEntries(TEST_IDS.map((id) => [id, false]));

export function getTestStatus() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATE };
    const parsed = JSON.parse(raw);
    const out = { ...DEFAULT_STATE };
    TEST_IDS.forEach((id) => {
      if (parsed[id] === true) out[id] = true;
    });
    return out;
  } catch {
    return { ...DEFAULT_STATE };
  }
}

export function setTestItem(id, checked) {
  if (!TEST_IDS.includes(id)) return;
  try {
    const current = getTestStatus();
    current[id] = !!checked;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
  } catch {
    // ignore
  }
}

export function allPassed() {
  const s = getTestStatus();
  return TEST_IDS.every((id) => s[id] === true);
}

export function getPassedCount() {
  const s = getTestStatus();
  return TEST_IDS.filter((id) => s[id] === true).length;
}

export function resetTestStatus() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_STATE));
  } catch {
    // ignore
  }
}
