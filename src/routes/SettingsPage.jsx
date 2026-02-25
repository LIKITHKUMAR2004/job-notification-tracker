import React, { useEffect, useState } from 'react';
import { Card, CardHeader, CardBody, Input, Select, Button, Checkbox, Slider } from '../components/ui';
import { getPreferences, savePreferences } from '../utils/preferences';
import { JOBS } from '../data/jobs';
import styles from './SettingsPage.module.css';

const MODES = ['Remote', 'Hybrid', 'Onsite'];

const EXPERIENCE_OPTIONS = [
  { value: '', label: 'Any' },
  { value: 'Fresher', label: 'Fresher' },
  { value: '0-1', label: '0-1' },
  { value: '1-3', label: '1-3' },
  { value: '3-5', label: '3-5' },
];

function getUniqueLocations() {
  return [...new Set(JOBS.map((j) => j.location).filter(Boolean))].sort();
}

/**
 * Settings — preferences form. Save to jobTrackerPreferences, prefill on load.
 */
export function SettingsPage() {
  const [roleKeywords, setRoleKeywords] = useState('');
  const [preferredLocations, setPreferredLocations] = useState([]);
  const [preferredMode, setPreferredMode] = useState([]);
  const [experienceLevel, setExperienceLevel] = useState('');
  const [skills, setSkills] = useState('');
  const [minMatchScore, setMinMatchScore] = useState(40);
  const [saved, setSaved] = useState(false);

  const locationList = getUniqueLocations();

  useEffect(() => {
    const p = getPreferences();
    setRoleKeywords(p.roleKeywords);
    setPreferredLocations(p.preferredLocations);
    setPreferredMode(p.preferredMode);
    setExperienceLevel(p.experienceLevel);
    setSkills(p.skills);
    setMinMatchScore(p.minMatchScore);
  }, []);

  const handleLocationToggle = (loc) => {
    setPreferredLocations((prev) =>
      prev.includes(loc) ? prev.filter((l) => l !== loc) : [...prev, loc]
    );
  };

  const handleModeToggle = (mode) => {
    setPreferredMode((prev) =>
      prev.includes(mode) ? prev.filter((m) => m !== mode) : [...prev, mode]
    );
  };

  const handleSave = () => {
    savePreferences({
      roleKeywords,
      preferredLocations,
      preferredMode,
      experienceLevel,
      skills,
      minMatchScore,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className={styles.wrapper}>
      <h1 className={styles.title}>Settings</h1>
      <p className={styles.subtext}>Configure your job preferences. Saved to this device.</p>

      <Card className={styles.card}>
        <CardHeader>
          <h2 className={styles.cardTitle}>Preferences</h2>
        </CardHeader>
        <CardBody>
          <div className={styles.fields}>
            <Input
              label="Role keywords (comma-separated)"
              placeholder="e.g. Frontend, React, SDE"
              value={roleKeywords}
              onChange={(e) => setRoleKeywords(e.target.value)}
            />
            <div className={styles.field}>
              <span className={styles.fieldLabel}>Preferred locations (multi-select)</span>
              <div className={styles.checkboxGroup}>
                {locationList.map((loc) => (
                  <Checkbox
                    key={loc}
                    label={loc}
                    checked={preferredLocations.includes(loc)}
                    onChange={() => handleLocationToggle(loc)}
                  />
                ))}
              </div>
            </div>
            <div className={styles.field}>
              <span className={styles.fieldLabel}>Preferred mode</span>
              <div className={styles.checkboxGroup}>
                {MODES.map((m) => (
                  <Checkbox
                    key={m}
                    label={m}
                    checked={preferredMode.includes(m)}
                    onChange={() => handleModeToggle(m)}
                  />
                ))}
              </div>
            </div>
            <Select
              label="Experience level"
              options={EXPERIENCE_OPTIONS}
              value={experienceLevel}
              onChange={(e) => setExperienceLevel(e.target.value)}
            />
            <Input
              label="Skills (comma-separated)"
              placeholder="e.g. Java, React, Python"
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
            />
            <Slider
              label="Minimum match score (0–100)"
              min={0}
              max={100}
              value={minMatchScore}
              onChange={setMinMatchScore}
            />
            <Button variant="primary" onClick={handleSave}>
              {saved ? 'Saved' : 'Save preferences'}
            </Button>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
