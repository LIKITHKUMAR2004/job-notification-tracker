/**
 * Daily digest: top 10 jobs by matchScore desc, then postedDaysAgo asc.
 * Stored as jobTrackerDigest_{YYYY-MM-DD}.
 */

import { computeMatchScore } from './matchScore';
import { getPreferences } from './preferences';

const PREFIX = 'jobTrackerDigest_';

export function getDigestKey(date) {
  const d = date instanceof Date ? date : new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${PREFIX}${y}-${m}-${day}`;
}

export function getStoredDigest(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function saveDigest(key, payload) {
  localStorage.setItem(key, JSON.stringify(payload));
}

/**
 * Compute top 10 jobs: sort by matchScore descending, then postedDaysAgo ascending.
 * Returns array of { job, matchScore }.
 */
export function computeTop10Jobs(jobs, preferences) {
  const withScores = jobs.map((job) => ({
    job,
    matchScore: computeMatchScore(job, preferences),
  }));
  withScores.sort((a, b) => {
    if (b.matchScore !== a.matchScore) return b.matchScore - a.matchScore;
    return (a.job.postedDaysAgo ?? 999) - (b.job.postedDaysAgo ?? 999);
  });
  return withScores.slice(0, 10);
}

/**
 * Get or generate today's digest. If existing for today, return it; else compute, save, return.
 */
export function getOrCreateTodayDigest(jobs) {
  const key = getDigestKey(new Date());
  const existing = getStoredDigest(key);
  if (existing && Array.isArray(existing.jobs) && existing.jobs.length > 0) {
    return { key, digest: existing };
  }
  const preferences = getPreferences();
  const top10 = computeTop10Jobs(jobs, preferences);
  const payload = {
    date: key.replace(PREFIX, ''),
    jobs: top10.map(({ job, matchScore }) => ({ ...job, matchScore })),
  };
  saveDigest(key, payload);
  return { key, digest: payload };
}
