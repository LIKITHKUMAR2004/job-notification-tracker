/**
 * MATCH SCORE ENGINE — exact rules per specification.
 * For each job on /dashboard, compute matchScore (0–100).
 *
 * +25 if any roleKeyword appears in job.title (case-insensitive)
 * +15 if any roleKeyword appears in job.description
 * +15 if job.location matches preferredLocations
 * +10 if job.mode matches preferredMode
 * +10 if job.experience matches experienceLevel
 * +15 if overlap between job.skills and user.skills (any match)
 * +5  if postedDaysAgo <= 2
 * +5  if source is LinkedIn
 *
 * Cap score at 100.
 */

function parseKeywords(str) {
  if (!str || typeof str !== 'string') return [];
  return str
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
}

function parseSkills(str) {
  return parseKeywords(str);
}

export function computeMatchScore(job, preferences) {
  if (!preferences) return 0;
  let score = 0;

  const roleKeywords = parseKeywords(preferences.roleKeywords);
  const userSkills = parseSkills(preferences.skills);
  const titleLower = (job.title || '').toLowerCase();
  const descLower = (job.description || '').toLowerCase();

  /* +25 if any roleKeyword appears in job.title (case-insensitive) */
  if (roleKeywords.length > 0 && roleKeywords.some((kw) => titleLower.includes(kw))) score += 25;

  /* +15 if any roleKeyword appears in job.description */
  if (roleKeywords.length > 0 && roleKeywords.some((kw) => descLower.includes(kw))) score += 15;

  /* +15 if job.location matches preferredLocations */
  const prefLocs = preferences.preferredLocations || [];
  if (prefLocs.length > 0 && job.location && prefLocs.includes(job.location)) score += 15;

  /* +10 if job.mode matches preferredMode */
  const prefMode = preferences.preferredMode || [];
  if (prefMode.length > 0 && job.mode && prefMode.includes(job.mode)) score += 10;

  /* +10 if job.experience matches experienceLevel */
  if (preferences.experienceLevel && job.experience === preferences.experienceLevel) score += 10;

  /* +15 if overlap between job.skills and user.skills (any match) */
  const jobSkills = (job.skills || []).map((s) => (typeof s === 'string' ? s.trim().toLowerCase() : ''));
  if (userSkills.length > 0 && jobSkills.some((js) => userSkills.some((us) => js.includes(us) || us.includes(js)))) score += 15;

  /* +5 if postedDaysAgo <= 2 */
  if (job.postedDaysAgo != null && job.postedDaysAgo <= 2) score += 5;

  /* +5 if source is LinkedIn */
  if (job.source === 'LinkedIn') score += 5;

  /* Cap score at 100 */
  return Math.min(100, score);
}
