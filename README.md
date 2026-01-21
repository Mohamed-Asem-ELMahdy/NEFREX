# Nefrex: A Step Towards A Smart University

Minia University, Faculty of Engineering

Computer and Systems Engineering Department

Graduation Project: 2025 - 2026

Prepared By:

- Eng. Eslam Taha
- Eng. Mahmoud Saber
- Eng. Mohamed Asem
- Eng. Mohamed Atef

Supervised By:

- Dr. Ahmed Mahmoud
- Eng. Abdelrahman Eid

## 0) Table of content

[[_TOC_]]

## 1) Project Overview

### 1.1) Problem statement

In many faculties and government institutions, paper-based transactions remain the standard method for record-keeping and administrative processes. However, this reliance on physical documents introduces significant challenges and inefficiencies:

1. **Human Errors:** Data entry mistakes, misfiling, and document loss are common, leading to inaccurate records and operational disruptions.

2. **Process and Workflow Inefficiencies:** Manual handling of papers causes delays in processing, slowing down administrative workflows.

3. **Storage and Physical Risks:** Documents are vulnerable to damage from fire, water, or natural deterioration, and long-term storage consumes substantial physical space.

4. **Communication and Traceability Issues:** Handwritten notes can be misinterpreted, and tracking document handling is difficult, resulting in inconsistent records and costly corrections.

5. **Data Aggregation Challenges:** Paper-based information is hard to summarize, analyze, and share across departments, delaying decision-making and reducing organizational efficiency.

These issues collectively hinder operational effectiveness, increase costs, and create barriers to timely and informed decision-making. Therefore, there is a need for a modern, digital system that can replace paper-based processes with a secure, efficient, and easily traceable solution.

### 1.2) Short Description

This system is designed to replace traditional paper-based processes in faculties and government institutions by providing a digital platform for managing and monitoring operations. It offers comprehensive statistics on quality management, including circuit performance and continuous monitoring, while ensuring accurate, traceable, and easily accessible records. The system enhances decision-making by presenting data clearly through interactive visualizations such as charts and graphs, reducing errors, improving workflow efficiency, and enabling timely, informed administrative actions.

### 1.3) Goals

1. **Minimize errors and inefficiencies:** Minimize human mistakes and paper-related delays by providing accurate, digital records.

2. **Monitor quality continuously:** Track circuit performance and other quality metrics in real-time for consistent oversight.

3. **Analyze data effectively:** Offer clear, actionable statisticsto evaluate performance and quality across processes.

4. **Support informed decision-making:** Present insights through intuitive visualizations such as charts and graphs, enabling timely, data-driven decisions.

5. **Enhance overall quality management:** Identify trends, detect issues early, and optimize processes to maintain high standards across operations.

6. **Governance of State and Societal Institutions:** The process of managing and regulating public, private, and civil society institutions to ensure efficiency, transparency, accountability, and compliance with laws in order to prevent corruption.

### 1.4) Objectives

1. Digitize quality management processes to reduce reliance on paper-based transactions and minimize human errors.

2. Provide continuous and real-time monitoring of circuit performance and key quality metrics.

3. Ensure data accuracy and consistency through validation logic and controlled data entry.

4. Support informed decision-making by presenting data through clear dashboards, charts, and analytical reports.

5. Enable role-based access to the system to meet the needs of different users, including quality engineers, managers, and executives.

6. Facilitate efficient reporting and data exporting to support documentation and auditing requirements.

7. Improve system accessibility and usability through responsive design and multilingual support (English/Arabic) with automatic RTL/LTR layout switching.

8. Enhance overall quality management by identifying trends, detecting issues early, and supporting continuous improvement initiatives.

### 1.5) Stakeholders

1. **Quality Control Engineers :** Professionals responsible for monitoring and maintaining quality standards across processes.

2. **Operations Managers :** Individuals making informed decisions based on performance metrics and workflow data.

3. **Process Analysts :** Users analyzing circuits, operations, and workflows to identify areas for improvement.

4. **Management & Executives** **:** Decision-makers who rely on clear, visual reports to guide strategy and policy.

5. **Technical Teams** **:** Staff implementing improvements based on monitored statistics and quality insights.

## 2) Technologies Used

### 2.1) Frameworks

1. React.js (frontend).

### 2.2) Tools

1. **Git:** Version control system to track code changes and collaborate with others.
2. **GitLab:** Platform for hosting repositories and managing code collaboration.
3. **Node.js:** Runtime environment and package managers for managing dependencies.
4. **Figma:** Design and prototyping tools for UI/UX.
5. **Mermaid:** Tool for creating diagrams using Markdown-like text.

## 3) Installation & Setup

### 3.1) Requirements

1. Node.js v18+
2. NPM
3. Git

### 3.2) Install dependencies

```
  git clone https://gitlab.com/neferx/NEFREX.git
  cd NEFREX/front
  npm install
```

### 3.3) Run frontend

```
  npm start
```

## 4) System Architecture / Design

### 4.1) Overview

This platform is designed as a modular, API-first governance and operational excellence system modeled on the Criterion → Capability → Metric → Observation → Evidence hierarchy defined in the design reports. The architecture supports bilingual UX (AR/EN), robust workflows, evidence integrity, and multi-unit governance with scoped access.

1. **Clients**

   - Web Frontend (AR/EN, RTL/LTR, React/Vue).
   - Admin Panel.
   - External Integrations (Drive Picker, Export Tools).

2. **Backend API Layer**

   - Authentication Service (RBAC, Role Binding, Scopes).
   - Criterion Service.
   - Capability Service.
   - Metric Service.
   - Observation Service (with Validation Engine).
   - Evidence Service (with Hashing).
   - Workflow Engine.
   - Export Engine (PDF / DOCX).
   - Integration Service (Google Drive / OneDrive).

3. **Database Layer**

   - Core Entities (Criterion, Capability, Metric, etc.).
   - Time-Series Data (Observations).
   - Evidence Storage and Hash Records.
   - Workflow Tables.
   - RBAC Tables.

4. **Storage**

   - Local or Bucket Storage (Evidence Files).
   - External Cloud Storage (Drive Integration).

5. **DevOps**

   - CI/CD Pipeline (GitHub Actions).
   - Dockerized Services.
   - Staging and Production Environments.

### 4.2) Modules

### 4.3) Data Flow

The system follows a hierarchical data flow where high-level governance criteria are broken down into measurable observations, which are then validated and transformed into actionable insights.

#### **Data Acquisition & Entry**

- **Source Identification:** Data Stewards identify data sources defined in the data_source table.

- **Observation Submission:** Users enter raw data into the observation table. This input is tied to a specific kpi_id and includes time-series data such as period_start and period_end.

- **Evidence Attachment:** For every observation, users upload supporting documents to the evidence table. The system generates a hash for these files to ensure data integrity.

#### **Validation & Governance Workflow**

- **State Transition:** Upon submission, an observation triggers a record in the workflow table.

- **Review Process:** Criterion Owners review the observation and its linked evidence.

- **History Tracking:** Every change in the workflow state (e.g., "Pending" to "Approved") is logged in the workflow_definition table to maintain a full audit trail.

### 4.4) Database Design

The database is designed using a Relational Schema optimized for Role-Based Access Control (RBAC) and hierarchical governance.

#### Governance Hierarchy Tables

- **Criterion:** The highest level of the quality framework (e.g., Academic Excellence).

- **Capability:** Specific sub-sections under a criterion that define organizational abilities.

- **KPI:** Key Performance Indicators with localized descriptions and formulas.

#### Operational & Transactional Tables

- **Observation**: Stores the actual measured values. It is the core of the "Time-Series" data layer.

- **Evidence**: Stores metadata and URLs for files. It includes a hash field to meet the "Evidence Integrity" requirement.

- **Target**: Defines the benchmarks (low/high tolerance) for each KPI to measure performance.

#### Identity & Access Management (RBAC)

The schema utilizes a granular permission system:

- **role & permission**: Define global capabilities.

- **object permission**: Allows for "Scoped Access," ensuring users only see data relevant to their specific entity.

#### Workflow & Audit

- **workflow**: Manages the current status of observations.

- **workflow_definition**: Acts as the immutable ledger for all
  administrative actions and approvals, satisfying the "Traceability"
  requirement.

## 5) Project Structure

### 5.1) Folder Overview

### 5.2) File Naming & Organization

## 6) Features

### 6.1) User Features

1. **The platform revolves around six persona groups aligned with governance & quality operations:**

   - **Quality Officer (QO):** Manages criteria, capabilities, evidence, workflows.
   - **Data Steward (DS):** Enters observations, ensures data integrity.
   - **Criterion Owner (CO):** Owns KPIs and approves related evidence.
   - **Reviewer / Auditor (RA):** Validates submissions and compliance.
   - **Program Coordinator (PC):** Contributes specific evidence and measurements.
   - **Administrator (Admin):** Manages roles, configuration, and system setup.

2. **Real-time monitoring of circuit performance and quality metrics.**
3. **Search and filtering of records for easy access to relevant data.**
4. **Notifications and alerts for important events or anomalies.**

### 6.2) Reporting & Visualization

- Interactive charts, dashboards, and visual analytics.
- Exporting reports in multiple formats (PDF, Excel, etc.).
- Trend analysis to support informed decision-making.

### 6.3) System Enhancements

- Multilingual support (English/Arabic) with automatic RTL/LTR layout switching.
- Fully responsive design for desktop, tablet devices.

## 7) Security Considerations

### 7.1) Authentication

### 7.2) Data Protection

### 7.3) Access Control

## 8) Testing & Quality Assurance

### 8.1) Testing Methods

### 8.2) Testing Tools

### 8.3) Test Cases

### 8.4) Bug Tracking & Fixes

## 9) Known Issues / Limitations

### 9.1) Features That Are Not Implemented Yet

### 9.2) Edge Cases

## 10) Future Enhancements/Improvement

### 10.1) Planned Features

### 10.2) Refactoring Ideas

## 11) FinOps

### 11.1) Cloud cost visibility and allocation

### 11.2) Budgeting, Forecasting, and Cost Control
