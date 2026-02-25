import React from 'react';
import { TopBar } from './TopBar';
import { ContextHeader } from './ContextHeader';
import { PageLayout, Workspace, Panel } from './PageLayout';
import { ProofFooter } from './ProofFooter';
import styles from './PageShell.module.css';

/**
 * Every page must follow: [Top Bar] → [Context Header] → [Primary Workspace (70%)] + [Secondary Panel (30%)] → [Proof Footer]
 */
export function PageShell({
  step = 1,
  totalSteps = 4,
  status = 'In Progress',
  title,
  subtitle,
  workspace,
  panel,
  proofItems,
}) {
  return (
    <div className={styles.shell}>
      <TopBar step={step} totalSteps={totalSteps} status={status} />
      <ContextHeader title={title} subtitle={subtitle} />
      <PageLayout>
        <Workspace>{workspace}</Workspace>
        <Panel>{panel}</Panel>
      </PageLayout>
      <ProofFooter items={proofItems} />
    </div>
  );
}
