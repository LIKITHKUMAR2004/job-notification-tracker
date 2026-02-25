import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { JOBS } from '../data/jobs';
import { Button } from '../components/ui';
import { hasPreferencesSet } from '../utils/preferences';
import { getOrCreateTodayDigest, getDigestKey, getStoredDigest } from '../utils/digest';
import { getStatusHistory } from '../utils/jobStatus';
import styles from './DigestPage.module.css';

function formatToday() {
  const d = new Date();
  return d.toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
}

function digestToPlainText(digest) {
  if (!digest || !digest.jobs || digest.jobs.length === 0) return '';
  const lines = [
    'Top 10 Jobs For You — 9AM Digest',
    digest.date || '',
    '',
    ...digest.jobs.map((job, i) => {
      return [
        `${i + 1}. ${job.title} | ${job.company}`,
        `   ${job.location} · ${job.experience} · ${job.matchScore}% match`,
        job.applyUrl ? `   Apply: ${job.applyUrl}` : '',
      ].filter(Boolean).join('\n');
    }),
    '',
    'This digest was generated based on your preferences.',
  ];
  return lines.join('\n');
}

function digestToMailtoBody(digest) {
  return encodeURIComponent(digestToPlainText(digest));
}

function formatStatusDate(iso) {
  try {
    const d = new Date(iso);
    return d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  } catch {
    return iso || '';
  }
}

/**
 * Digest — generate today's 9AM digest (simulated), email-style layout, Copy / Email Draft.
 */
export function DigestPage() {
  const [digest, setDigest] = useState(null);
  const [generating, setGenerating] = useState(false);

  const hasPrefs = hasPreferencesSet();

  const todayKey = useMemo(() => getDigestKey(new Date()), []);

  useEffect(() => {
    if (hasPrefs) {
      const stored = getStoredDigest(todayKey);
      if (stored) setDigest(stored);
    }
  }, [hasPrefs, todayKey]);

  const currentDigest = digest;
  const digestJobs = currentDigest?.jobs ?? [];
  const hasNoMatches = currentDigest && Array.isArray(currentDigest.jobs) && currentDigest.jobs.length === 0;

  const handleGenerate = () => {
    if (!hasPrefs) return;
    setGenerating(true);
    try {
      const { digest: result } = getOrCreateTodayDigest(JOBS);
      setDigest(result);
    } finally {
      setGenerating(false);
    }
  };

  const handleCopy = () => {
    if (!currentDigest) return;
    const text = digestToPlainText(currentDigest);
    navigator.clipboard.writeText(text).catch(() => {});
  };

  const handleEmailDraft = () => {
    if (!currentDigest) return;
    const subject = encodeURIComponent('My 9AM Job Digest');
    const body = digestToMailtoBody(currentDigest);
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  };

  if (!hasPrefs) {
    return (
      <div className={styles.wrapper}>
        <h1 className={styles.title}>Digest</h1>
        <div className={styles.blocking}>
          <p className={styles.blockingText}>Set preferences to generate a personalized digest.</p>
          <Link to="/settings" className={styles.blockingLink}>
            <Button variant="primary">Go to Settings</Button>
          </Link>
        </div>
      </div>
    );
  }

  const statusHistory = getStatusHistory();

  return (
    <div className={styles.wrapper}>
      <h1 className={styles.title}>Digest</h1>

      <p className={styles.simNote}>Demo Mode: Daily 9AM trigger simulated manually.</p>

      {statusHistory.length > 0 && (
        <div className={styles.card}>
          <h2 className={styles.sectionTitle}>Recent Status Updates</h2>
          <ul className={styles.statusList}>
            {statusHistory.slice(0, 10).map((entry, i) => (
              <li key={`${entry.jobId}-${entry.dateChanged}-${i}`} className={styles.statusItem}>
                <span className={styles.statusJobTitle}>{entry.title}</span>
                <span className={styles.statusCompany}>{entry.company}</span>
                <span className={styles.statusValue}>{entry.status}</span>
                <span className={styles.statusDate}>{formatStatusDate(entry.dateChanged)}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className={styles.actions}>
        <Button
          variant="primary"
          onClick={handleGenerate}
          disabled={generating}
        >
          {generating ? 'Generating…' : "Generate Today's 9AM Digest (Simulated)"}
        </Button>
      </div>

      {currentDigest && hasNoMatches && (
        <div className={styles.card}>
          <p className={styles.noMatchText}>No matching roles today. Check again tomorrow.</p>
        </div>
      )}

      {currentDigest && digestJobs.length > 0 && (
        <div className={styles.card}>
          <header className={styles.cardHeader}>
            <h2 className={styles.cardTitle}>Top 10 Jobs For You — 9AM Digest</h2>
            <p className={styles.cardSubtext}>{formatToday()}</p>
          </header>

          <ul className={styles.jobList}>
            {digestJobs.map((job) => (
              <li key={job.id} className={styles.jobRow}>
                <div className={styles.jobMain}>
                  <span className={styles.jobTitle}>{job.title}</span>
                  <span className={styles.jobCompany}>{job.company}</span>
                  <span className={styles.jobMeta}>
                    {job.location} · {job.experience} · <strong>{job.matchScore}% match</strong>
                  </span>
                </div>
                <Button
                  variant="primary"
                  onClick={() => job.applyUrl && window.open(job.applyUrl, '_blank', 'noopener,noreferrer')}
                >
                  Apply
                </Button>
              </li>
            ))}
          </ul>

          <footer className={styles.cardFooter}>
            <p className={styles.footerText}>This digest was generated based on your preferences.</p>
          </footer>

          <div className={styles.cardActions}>
            <Button variant="secondary" onClick={handleCopy}>
              Copy Digest to Clipboard
            </Button>
            <Button variant="secondary" onClick={handleEmailDraft}>
              Create Email Draft
            </Button>
          </div>
        </div>
      )}

      {!currentDigest && (
        <p className={styles.hint}>Click the button above to generate today&apos;s digest.</p>
      )}
    </div>
  );
}
