# ClinicCare V2.1 (portfolio demo)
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
Uses browser localStorage, with migration of existing V2 demo records. Never enter real patient or staff information. No authenticated users, enforced access control, server database, secure document uploads, real claim processing, validated clinical decision support or immutable audit trail. Insurance amounts, clinical records and charges are manually entered. JSON export is not secure backup/recovery. No production use.
## Status
Expanded source committed. Browser and workflow QA, mobile verification, accessibility review, security architecture and production readiness remain pending.
