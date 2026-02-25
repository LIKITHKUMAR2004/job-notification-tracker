import React from 'react';
import { Input, Select } from '../ui';
import styles from './FilterBar.module.css';

const MODE_OPTIONS = [
  { value: '', label: 'All modes' },
  { value: 'Remote', label: 'Remote' },
  { value: 'Hybrid', label: 'Hybrid' },
  { value: 'Onsite', label: 'Onsite' },
];

const EXPERIENCE_OPTIONS = [
  { value: '', label: 'All experience' },
  { value: 'Fresher', label: 'Fresher' },
  { value: '0-1', label: '0-1' },
  { value: '1-3', label: '1-3' },
  { value: '3-5', label: '3-5' },
];

const SORT_OPTIONS = [
  { value: 'latest', label: 'Latest' },
  { value: 'oldest', label: 'Oldest' },
  { value: 'match', label: 'Match Score' },
  { value: 'salary', label: 'Salary' },
];

const STATUS_OPTIONS = [
  { value: '', label: 'All' },
  { value: 'Not Applied', label: 'Not Applied' },
  { value: 'Applied', label: 'Applied' },
  { value: 'Rejected', label: 'Rejected' },
  { value: 'Selected', label: 'Selected' },
];

/**
 * Filter bar: keyword, location, mode, experience, source, status, sort. Toggle above threshold.
 */
export function FilterBar({
  keyword,
  onKeywordChange,
  locationOptions,
  location,
  onLocationChange,
  mode,
  onModeChange,
  experience,
  onExperienceChange,
  sourceOptions,
  source,
  onSourceChange,
  status,
  onStatusChange,
  sort,
  onSortChange,
  onlyAboveThreshold,
  onOnlyAboveThresholdChange,
}) {
  return (
    <div className={styles.bar}>
      <Input
        label="Keyword"
        placeholder="Title or company"
        value={keyword}
        onChange={(e) => onKeywordChange(e.target.value)}
      />
      <Select
        label="Location"
        options={locationOptions}
        value={location}
        onChange={(e) => onLocationChange(e.target.value)}
      />
      <Select
        label="Mode"
        options={MODE_OPTIONS}
        value={mode}
        onChange={(e) => onModeChange(e.target.value)}
      />
      <Select
        label="Experience"
        options={EXPERIENCE_OPTIONS}
        value={experience}
        onChange={(e) => onExperienceChange(e.target.value)}
      />
      <Select
        label="Source"
        options={sourceOptions}
        value={source}
        onChange={(e) => onSourceChange(e.target.value)}
      />
      {onStatusChange != null && (
        <Select
          label="Status"
          options={STATUS_OPTIONS}
          value={status}
          onChange={(e) => onStatusChange(e.target.value)}
        />
      )}
      <Select
        label="Sort"
        options={SORT_OPTIONS}
        value={sort}
        onChange={(e) => onSortChange(e.target.value)}
      />
      {onOnlyAboveThresholdChange != null && (
        <label className={styles.toggleWrap}>
          <input
            type="checkbox"
            checked={!!onlyAboveThreshold}
            onChange={(e) => onOnlyAboveThresholdChange(e.target.checked)}
            className={styles.toggleInput}
          />
          <span className={styles.toggleLabel}>Show only jobs above my threshold</span>
        </label>
      )}
    </div>
  );
}
