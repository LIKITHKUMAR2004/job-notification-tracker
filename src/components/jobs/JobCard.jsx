import React, { useState } from 'react';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { getSavedJobIds, saveJobId, unsaveJobId } from '../../utils/savedJobs';
import { getStatus, setStatus, pushStatusUpdate } from '../../utils/jobStatus';
import styles from './JobCard.module.css';

const STATUS_OPTIONS = ['Not Applied', 'Applied', 'Rejected', 'Selected'];

function postedLabel(days) {
  if (days === 0) return 'Today';
  if (days === 1) return '1 day ago';
  return `${days} days ago`;
}

/** Badge bands: 80–100 green, 60–79 amber, 40–59 neutral, <40 subtle grey */
function getMatchBadgeVariant(score) {
  if (score >= 80) return 'matchHigh';
  if (score >= 60) return 'matchMedium';
  if (score >= 40) return 'matchNeutral';
  return 'matchLow';
}

/** Status badge: Not Applied neutral, Applied blue, Rejected red, Selected green */
function getStatusBadgeVariant(status) {
  const v = { 'Not Applied': 'statusNeutral', Applied: 'statusApplied', Rejected: 'statusRejected', Selected: 'statusSelected' };
  return v[status] || 'statusNeutral';
}

/**
 * Premium job card. View, Save, Apply, status button group. Status persisted in localStorage.
 */
export function JobCard({ job, matchScore, onSaveChange, onStatusChange, onShowToast }) {
  const [showModal, setShowModal] = useState(false);
  const savedIds = getSavedJobIds();
  const isSaved = savedIds.includes(job.id);
  const currentStatus = getStatus(job.id);

  const handleSave = () => {
    if (isSaved) {
      unsaveJobId(job.id);
    } else {
      saveJobId(job.id);
    }
    onSaveChange?.();
  };

  const handleApply = () => {
    if (job.applyUrl) window.open(job.applyUrl, '_blank', 'noopener,noreferrer');
  };

  const handleStatusChange = (e) => {
    const next = e.target.value;
    if (!STATUS_OPTIONS.includes(next)) return;
    setStatus(job.id, next);
    if (next !== 'Not Applied') {
      pushStatusUpdate(job, next);
      onShowToast?.(`Status updated: ${next}`);
    }
    onStatusChange?.();
  };

  return (
    <>
      <article className={styles.card}>
        <div className={styles.main}>
          <h3 className={styles.title}>{job.title}</h3>
          <p className={styles.company}>{job.company}</p>
          <p className={styles.meta}>
            {job.location} · {job.mode} · {job.experience}
          </p>
          <p className={styles.salary}>{job.salaryRange}</p>
          <div className={styles.badges}>
            {matchScore != null && (
              <span className={`${styles.matchBadge} ${styles[getMatchBadgeVariant(matchScore)]}`} title="Match score">
                {matchScore}% match
              </span>
            )}
            <span className={`${styles.statusBadge} ${styles[getStatusBadgeVariant(currentStatus)]}`}>
              {currentStatus}
            </span>
            <span className={styles.sourceBadge}>{job.source}</span>
            <span className={styles.posted}>{postedLabel(job.postedDaysAgo)}</span>
          </div>
        </div>
        <div className={styles.statusGroup}>
          <label className={styles.statusLabel}>Status</label>
          <select
            className={styles.statusSelect}
            value={currentStatus}
            onChange={handleStatusChange}
            aria-label="Job status"
          >
            {STATUS_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>
        <div className={styles.actions}>
          <Button variant="secondary" onClick={() => setShowModal(true)}>
            View
          </Button>
          <Button variant="secondary" onClick={handleSave}>
            {isSaved ? 'Unsave' : 'Save'}
          </Button>
          <Button variant="primary" onClick={handleApply}>
            Apply
          </Button>
        </div>
      </article>

      {showModal && (
        <Modal title={job.title} onClose={() => setShowModal(false)}>
          <p className={styles.modalCompany}>{job.company}</p>
          <p className={styles.modalMeta}>
            {job.location} · {job.mode} · {job.experience} · {job.salaryRange}
          </p>
          <p className={styles.modalDesc}>{job.description}</p>
          <div className={styles.skillsWrap}>
            <span className={styles.skillsLabel}>Skills:</span>
            <span className={styles.skills}>{job.skills?.join(', ') || '—'}</span>
          </div>
          <Button variant="primary" onClick={handleApply} className={styles.modalApply}>
            Apply
          </Button>
        </Modal>
      )}
    </>
  );
}
