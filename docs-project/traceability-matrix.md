# Traceability Matrix — مصفوفة التتبّع
> Links business goals → features → requirements → data/APIs → tests → roadmap phase.
> Ensures every business goal is delivered and every feature is testable. IDs are stable across all pages.

## Business Goal → Features
| Business Goal | Features |
|---------------|----------|
| BG-001 Direct digital sales channel | FEAT-002, FEAT-003, FEAT-004, FEAT-005, FEAT-020 |
| BG-002 Centralize operations, reduce manual work | FEAT-011, FEAT-012, FEAT-013, FEAT-014, FEAT-015 |
| BG-003 Improve customer trust | FEAT-005, FEAT-007, FEAT-009, FEAT-017 |
| BG-004 Recurring revenue (IoT & services) | FEAT-006, FEAT-008, FEAT-016, FEAT-019, subscriptions (ENT-016) |
| BG-005 Management dashboards & visibility | FEAT-011, FEAT-018 |

## Feature → FR/NFR → ENT/API → TC → Phase
| Feature | FR | NFR | ENT | API | TC | Phase |
|---------|----|----|-----|-----|----|-------|
| FEAT-001 Authentication & Profile | FR-001..004 | NFR-004,005 | ENT-001,002 | API-001 | TC-001..003 | RM-003 (MVP) |
| FEAT-002 Home & Discovery | FR-005,006 | NFR-001,005 | ENT-003,004 | API-003,004 | TC-004 | RM-003 (MVP) |
| FEAT-003 Product Catalog & Search | FR-006..010 | NFR-001,005 | ENT-004,005 | API-004,005 | TC-004..006 | RM-003 (MVP) |
| FEAT-004 Cart & Checkout | FR-011..014 | NFR-001,006 | ENT-007,008,017 | API-006,007,008 | TC-007..010 | RM-003 (MVP) |
| FEAT-005 Order Tracking | FR-015..017 | NFR-005 | ENT-007,010 | API-007 | TC-011,012 | RM-003 (MVP) |
| FEAT-006 Service Booking | FR-018,019 | NFR-005 | ENT-011 | API-011 | TC-013 | RM-003/RM-004 (Ph2) |
| FEAT-007 Support Center & Tickets | FR-021 | NFR-005 | ENT-015 | API-015 | TC-015 | RM-003 (MVP/Ph2) |
| FEAT-008 Customer IoT Dashboard | FR-026 | NFR-002,008 | ENT-012,013,014 | API-013,014 | TC-020 | RM-004 (Ph3) |
| FEAT-009 Notifications | FR-022 | NFR-005 | ENT-019 | API-016 | TC-016 | RM-003 (MVP/Ph3) |
| FEAT-010 Loyalty & Wallet | — | NFR-005 | ENT-017 | — | — | Future |
| FEAT-011 Admin Ops Dashboard | FR-027 | NFR-009 | ENT-007,006,010 | API-019 | TC-025 | RM-003 (MVP) |
| FEAT-012 Catalog & Product Mgmt | FR-028,037 | NFR-007 | ENT-003,004,005,017 | API-003,004,017 | TC-021 | RM-003 (MVP) |
| FEAT-013 Order Management | FR-029 | NFR-006 | ENT-007,008,009 | API-007 | TC-022 | RM-003 (MVP) |
| FEAT-014 Inventory Management | FR-030 | NFR-006 | ENT-006 | API-009 | TC-023 | RM-003 (MVP) |
| FEAT-015 Logistics & Delivery Mgmt | FR-031 | NFR-005 | ENT-010 | API-010 | TC-024 | RM-003 (MVP) |
| FEAT-016 Service & Technician Mgmt | FR-020 | NFR-005 | ENT-011 | API-011,012 | TC-014 | RM-003 (Ph2) |
| FEAT-017 Customer & Support Mgmt | FR-032 | NFR-005 | ENT-001,015 | API-002,015 | TC-015 | RM-003 (MVP) |
| FEAT-018 Reporting & Analytics | FR-033 | NFR-009 | all | API-019 | TC-025 | RM-003 (MVP) |
| FEAT-019 IoT Device Mgmt (Admin) | FR-023..025 | NFR-002,008 | ENT-012,013,014 | API-013,014 | TC-017..019 | RM-004 (Ph3 Pilot) |
| FEAT-020 Payments & Finance | FR-035 | NFR-006 | ENT-009 | API-008 | TC-027 | RM-003 (MVP) |
| FEAT-021 User & Role Mgmt (RBAC) | FR-034,036 | NFR-004 | ENT-001,018 | API-002 | TC-026,028 | RM-003 (MVP) |

## Security Coverage
| SEC | Covered by |
|-----|-----------|
| SEC-001 RBAC | FEAT-021, FR-034, TC-026 |
| SEC-002 MFA (admin) | FEAT-021, FR-034 |
| SEC-003 TLS | NFR-004, all APIs |
| SEC-004 Hashing + OTP limit | FR-001,002 |
| SEC-005 PCI gateway | BR-015, FR-035, API-008 |
| SEC-006 Audit logs | FR-036, ENT-018, TC-028 |
| SEC-007 Backup/RPO/RTO | NFR-011 |
| SEC-008 IoT device auth | FR-024, API-014 |
| SEC-009 Privacy/minimization | NFR-005, NFR-010 |
| SEC-010 OWASP controls | all APIs |

## Gap Check
- Every BG maps to ≥1 FEAT. ✔
- Every MVP FEAT maps to FR + ENT + API + TC. ✔
- IoT features gated to RM-004 pilot (scope risk mitigated). ✔
- Loyalty/Wallet (FEAT-010) intentionally deferred to Future. ✔
