# ClinicCare V3.1 (portfolio demo)
Development branch: develop/v2.0. Static HTML, CSS and JavaScript; no build step.
Open index.html through GitHub Pages or a local HTTP server.
## Modules
- Dashboard
- Patients
- Verification
- Appointments
- Queue
- Triage
- Consultations
- Medical history
- Prescriptions
- Laboratory
- Procedures
- Admissions
- Immunizations
- Pharmacy
- Inventory
- Billing
- Insurance
- Referrals
- Documents
- Staff
- Reports
- Audit log
- Administration
## Suggested demo workflow
Register a fictional patient → verify → schedule appointment → check in → record triage → document SOAP consultation → record prescription → create stock batch → dispense → record service charge and payment → review medical history and reports.
## Data and safety
Uses browser localStorage, with migration of existing V2 demo records. Never enter real patient or staff information. No server-authenticated users, server-enforced access control, server database, secure document uploads, real claim processing, validated clinical decision support or immutable audit trail. Insurance amounts, clinical records and charges are manually entered. JSON export is not secure backup/recovery. No production use.
## Status
Expanded source committed. Browser and workflow QA, mobile verification, accessibility review, security architecture and production readiness remain pending.

## Demo accounts
On first launch, the browser creates a public fictional administrator account: admin / ClinicDemo2026!. Never reuse real passwords. Self-registration requires local administrator approval. Eight roles filter UI modules; account status, password changes and activity logs are stored locally. Demo passwords are salted and derived using PBKDF2 via Web Crypto. This is NOT a security boundary: local storage and session state are editable, permissions are not server-enforced, and accounts are not shared between browsers. Requires HTTPS or localhost and browser storage. Full functional testing remains pending.

## Phase 3 integration
Adds encounters, doctor orders workspace, catalog services, bed occupancy, assistance, approvals, notifications, scoped search, operation restrictions, patient record tabs and filtered reports. New clinical entries require a matching open encounter. Catalog rates are optional for automated billing; existing records are retained and not retroactively billed. Load fictional sample catalog from Administration. All pricing and benefits are demo values. Document references are metadata only. Full linked sample dataset, document-specific print layouts, production access enforcement and browser QA remain pending.

## V3.1 interface and checks
Grouped role-filtered navigation, status labels, improved responsive styling and selected patient record tabs. Source integrity tests: `node --check clinic.js` and `node tests/source-check.mjs`. The GitHub Actions workflow runs on development pushes. These checks do not replace browser QA. Comprehensive linked fictional dataset and specialized document print layouts remain pending.
