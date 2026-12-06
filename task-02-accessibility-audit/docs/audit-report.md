# Accessibility Baseline Audit Report

## 1. Target and scope
- **Website:** National Portal of India
- **URL:** https://www.india.gov.in/
- **Page(s):** Homepage and Services page (`/services/`)
- **Purpose:** Public information and discovery of government services.
- **Audit date:** 2026-12-06
- **Standard reference:** WCAG 2.1 AA success criteria as a review baseline.
- **Tools required:** Chrome Lighthouse (Accessibility category), browser keyboard-only pass, and manual inspection.

The portal's Services page describes access to government services and lists important services and service categories. The audit must be limited to the pages and interactions actually tested.

## 2. Method (perform and record)
### Lighthouse
1. Open the target page in Chrome on a laptop/desktop.
2. Press `F12` (or `Ctrl+Shift+I`) and select **Lighthouse**.
3. Select **Accessibility** only; choose Desktop or Mobile and keep the choice consistent.
4. Click **Analyze page load**.
5. Save a screenshot showing the score and the audit opportunities/failing items.
6. Repeat for the second page if it is included in scope.
7. Record browser version, device mode, date, URL, and score below.

### Keyboard-only pass
1. Reload the page and do not use the mouse.
2. Press `Tab` repeatedly; use `Shift+Tab` to move backward.
3. Use `Enter` or `Space` to activate links/buttons; use arrow keys for native select controls.
4. Check that focus is visible, follows a logical order, and can reach important navigation and search controls.
5. Check whether a skip link is available and works, if present.
6. Record the exact element and what happened. Capture screenshots where useful.

## 3. Run metadata
| Field | Value |
|---|---|
| Date/time tested | Fill after test |
| Browser/version | Fill after test |
| Device/viewport | Fill after test |
| Page URL(s) | Fill after test |
| Lighthouse accessibility score | Fill from actual report |
| Keyboard pass | Pass / Fail / Partial — explain |

## 4. Findings
**Important:** The five items below are checks to perform, not confirmed defects. Convert a check into a finding only when you observe and capture evidence. If it passes, record it as passed and choose another verified issue so the final report contains five real findings.

| ID | Check area | WCAG reference | What to verify | Evidence to capture | Priority if confirmed |
|---|---|---|---|---|---|
| AUD-01 | Keyboard navigation | 2.1.1 Keyboard; 2.4.3 Focus Order | Can all important links, navigation items, and search controls be reached and operated without a mouse? | Short screen recording or screenshots showing the blocked control and URL | High |
| AUD-02 | Visible focus | 2.4.7 Focus Visible (WCAG 2.1) | Is the currently focused control visually distinguishable while tabbing? | Screenshot with focus on the affected control | Medium |
| AUD-03 | Search field name | 3.3.2 Labels or Instructions; 4.1.2 Name, Role, Value | Does the search input have a programmatic accessible name, not only placeholder text? | Lighthouse/DevTools accessibility tree screenshot showing computed name | High |
| AUD-04 | Image alternatives | 1.1.1 Non-text Content | Do informative images have useful text alternatives, and are decorative images ignored by assistive technology? | Screenshot/DOM inspection of a specific image and its alt attribute | Medium |
| AUD-05 | Heading structure | 1.3.1 Info and Relationships | Do headings describe sections and follow a meaningful hierarchy? | Screenshot of heading outline or accessibility inspection | Medium |

## 5. Findings format
For every confirmed issue, document:
- **Observed behavior:** exact steps and what happened.
- **Evidence:** screenshot filename and page URL.
- **WCAG reference:** criterion that the behavior may fail.
- **Severity:** Critical / High / Medium / Low, based on impact and scope.
- **User impact:** who is blocked or inconvenienced and how.
- **Recommendation:** smallest practical remediation.
- **Owner:** e.g. Frontend.
- **Status:** Open / In progress / Resolved.

Do not label an item a failure solely because an automated tool flags it. Manually verify the context.

## 6. Remediation priority
1. High: blocks a core service discovery task or keyboard operation.
2. Medium: causes significant friction but a workaround exists.
3. Low: minor usability or consistency issue with limited impact.

## 7. Evidence folder
Save original screenshots in `docs/evidence/` and reference their exact filenames in the CSV. Do not crop out the browser URL or test context when that context is needed to understand the evidence.
