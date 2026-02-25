import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { JOBS } from '../data/jobs';
import { FilterBar, JobCard } from '../components/jobs';
import { EmptyState, Toast } from '../components/ui';
import { getPreferences, hasPreferencesSet } from '../utils/preferences';
import { getStatus } from '../utils/jobStatus';
import { computeMatchScore } from '../utils/matchScore';
import { extractSalaryNumber } from '../utils/salarySort';
import styles from './DashboardPage.module.css';

function getUniqueSorted(arr) {
  return [...new Set(arr)].filter(Boolean).sort();
}

function buildLocationOptions(jobs) {
  const locations = getUniqueSorted(jobs.map((j) => j.location));
  return [{ value: '', label: 'All locations' }, ...locations.map((l) => ({ value: l, label: l }))];
}

function buildSourceOptions(jobs) {
  const sources = getUniqueSorted(jobs.map((j) => j.source));
  return [{ value: '', label: 'All sources' }, ...sources.map((s) => ({ value: s, label: s }))];
}

function applyFilters(jobs, filters) {
  const { keyword, location, mode, experience, source, status } = filters;
  let out = jobs;

  if (keyword.trim()) {
    const k = keyword.trim().toLowerCase();
    out = out.filter(
      (j) =>
        j.title.toLowerCase().includes(k) || j.company.toLowerCase().includes(k)
    );
  }
  if (location) out = out.filter((j) => j.location === location);
  if (mode) out = out.filter((j) => j.mode === mode);
  if (experience) out = out.filter((j) => j.experience === experience);
  if (source) out = out.filter((j) => j.source === source);
  if (status) out = out.filter((j) => getStatus(j.id) === status);
  return out;
}

function sortJobs(jobs, sort, scoreMap) {
  const arr = [...jobs];
  if (sort === 'latest') return arr.sort((a, b) => a.postedDaysAgo - b.postedDaysAgo);
  if (sort === 'oldest') return arr.sort((a, b) => b.postedDaysAgo - a.postedDaysAgo);
  if (sort === 'match') return arr.sort((a, b) => (scoreMap.get(b.id) ?? 0) - (scoreMap.get(a.id) ?? 0));
  if (sort === 'salary') return arr.sort((a, b) => extractSalaryNumber(b.salaryRange) - extractSalaryNumber(a.salaryRange));
  return arr;
}

/**
 * Dashboard — job cards with match score, filter bar (AND), toggle above threshold, sort.
 */
export function DashboardPage() {
  const [keyword, setKeyword] = useState('');
  const [location, setLocation] = useState('');
  const [mode, setMode] = useState('');
  const [experience, setExperience] = useState('');
  const [source, setSource] = useState('');
  const [sort, setSort] = useState('latest');
  const [statusFilter, setStatusFilter] = useState('');
  const [onlyAboveThreshold, setOnlyAboveThreshold] = useState(false);
  const [saveCounter, setSaveCounter] = useState(0);
  const [toast, setToast] = useState(null);

  const preferences = getPreferences();
  const hasPrefs = hasPreferencesSet();

  const locationOptions = useMemo(() => buildLocationOptions(JOBS), []);
  const sourceOptions = useMemo(() => buildSourceOptions(JOBS), []);

  const prefsKey = `${preferences.roleKeywords}|${(preferences.preferredLocations || []).join(',')}|${(preferences.preferredMode || []).join(',')}|${preferences.experienceLevel}|${preferences.skills}`;
  const scoreMap = useMemo(() => {
    const map = new Map();
    JOBS.forEach((job) => map.set(job.id, computeMatchScore(job, preferences)));
    return map;
  }, [prefsKey]);

  const filtered = useMemo(() => {
    let list = applyFilters(JOBS, { keyword, location, mode, experience, source, status: statusFilter });
    if (onlyAboveThreshold && hasPrefs) {
      const minScore = preferences.minMatchScore ?? 40;
      list = list.filter((j) => (scoreMap.get(j.id) ?? 0) >= minScore);
    }
    return sortJobs(list, sort, scoreMap);
  }, [keyword, location, mode, experience, source, statusFilter, sort, onlyAboveThreshold, hasPrefs, preferences.minMatchScore, scoreMap]);

  return (
    <div className={styles.wrapper}>
      <h1 className={styles.title}>Dashboard</h1>

      {!hasPrefs && (
        <div className={styles.banner} role="status">
          <span className={styles.bannerText}>Set your preferences to activate intelligent matching.</span>
          <Link to="/settings" className={styles.bannerLink}>Go to Settings</Link>
        </div>
      )}

      <FilterBar
        keyword={keyword}
        onKeywordChange={setKeyword}
        locationOptions={locationOptions}
        location={location}
        onLocationChange={setLocation}
        mode={mode}
        onModeChange={setMode}
        experience={experience}
        onExperienceChange={setExperience}
        sourceOptions={sourceOptions}
        source={source}
        onSourceChange={setSource}
        status={statusFilter}
        onStatusChange={setStatusFilter}
        sort={sort}
        onSortChange={setSort}
        onlyAboveThreshold={onlyAboveThreshold}
        onOnlyAboveThresholdChange={setOnlyAboveThreshold}
      />

      {filtered.length === 0 ? (
        <div className={styles.noResults}>
          <EmptyState
            title="No roles match your criteria"
            description="Adjust filters or lower threshold."
          />
        </div>
      ) : (
        <div className={styles.list} key={saveCounter}>
          {filtered.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              matchScore={scoreMap.get(job.id)}
              onSaveChange={() => setSaveCounter((c) => c + 1)}
              onStatusChange={() => setSaveCounter((c) => c + 1)}
              onShowToast={setToast}
            />
          ))}
        </div>
      )}

      {toast && (
        <Toast message={toast} onDismiss={() => setToast(null)} />
      )}
    </div>
  );
}
