# ZincBank Website Requirements

## 1. Document Control

| Field           | Value                                                                                      |
| --------------- | ------------------------------------------------------------------------------------------ |
| Product         | ZincBank                                                                                   |
| Target          | <https://zincbank.cydeo.io/>                                                               |
| Document status | Draft - exploratory, derived from public site content                                      |
| Assessment date | 2026-11-28                                                                                 |
| Authoring basis | Public landing page, account-application flow through step 2, and empty sign-in submission |
| Approval        | Product owner approval required before treating inferred requirements as release criteria  |

## 2. Purpose and Evidence Rules

This document provides an initial, test-oriented description of ZincBank based on externally
observable behavior. It is not an authoritative product specification. The site describes itself as
a simulated bank intended for software-testing education.

Requirement evidence labels:

- **Observed:** Directly seen in the public interface or during a non-destructive interaction.
- **Site-stated:** Described on the public landing page but not verified in the authenticated product.
- **Inferred:** A reasonable testable interpretation of a site claim; requires confirmation.
- **Unknown:** Not inspected or not determinable without credentials, further workflow steps, or an
  approved test account.

Only Observed behavior is suitable for immediate exploratory regression checks. Site-stated and
Inferred requirements must be confirmed before being used as acceptance criteria.

## 3. Product Summary and Actors

The public website advertises checking and savings accounts, internal transfers, scheduled bill pay,
a ZincBank card with an instant decision, and transaction history with PDF statements.

Actors:

- **Visitor:** Views the public site, begins an application, or navigates to sign-in.
- **Applicant:** Completes the multi-step account application. Remaining steps and final submission
  were not inspected.
- **Account holder:** Uses banking functions after authentication. Authenticated behavior is unknown.
- **System:** Validates input, manages account access, processes eligible actions, and presents
  balances, decisions, history, and statements.

## 4. Scope

### In scope

- Public home page and navigation.
- First two observed steps of the account application.
- Required-field feedback on the personal-details step.
- Empty sign-in submission feedback.
- Publicly advertised banking capabilities as unverified requirements to investigate.
- Security, privacy, accessibility, and reliability expectations for subsequent approved testing.

### Out of scope until specifically authorized

- Creating or submitting a real or persistent account application.
- Signing in with a real user's credentials.
- Transfers, bill payments, card applications, or any other financial transaction.
- Changes to account, customer, or financial data.
- Production-impacting security scans or load tests.
- Assertions about authenticated behavior without an approved synthetic test account and expected
  outcomes.

## 5. Functional Requirements

### 5.1 Public site

| ID         | Priority | Requirement                                                                                                                                            | Evidence/status                                                         |
| ---------- | -------: | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------- |
| ZB-WEB-001 |       P1 | The public home page shall describe the product's advertised checking, savings, transfers, card, and statement/history capabilities.                   | Site-stated; visible headings verified, underlying functions unverified |
| ZB-WEB-002 |       P1 | The home page shall provide navigation to account application and sign-in.                                                                             | Observed; links target `/apply` and `/login`                            |
| ZB-WEB-003 |       P2 | Public marketing claims such as “no fees” and “$0.00 to start” shall match the actual terms and behavior presented during application and account use. | Site-stated; exact terms and applicable conditions unknown              |

### 5.2 Account application

| ID         | Priority | Requirement                                                                                                                                        | Evidence/status                                                                                       |
| ---------- | -------: | -------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| ZB-APP-001 |       P1 | The application shall identify the first step as account selection and indicate progress through a six-step flow.                                  | Observed: step 1 of 6                                                                                 |
| ZB-APP-002 |       P1 | Checking shall be included by default and identified as always included.                                                                           | Observed: checked on step 1; whether users can change it is not confirmed                             |
| ZB-APP-003 |       P2 | Savings shall be offered as an optional account selection alongside checking.                                                                      | Observed: checkbox can be selected and cleared on step 1                                              |
| ZB-APP-004 |       P2 | Joint account shall be identified as coming soon and unavailable for selection.                                                                    | Observed: disabled checkbox on step 1                                                                 |
| ZB-APP-005 |       P1 | Continuing from account selection shall advance the applicant to the personal-details step.                                                        | Observed                                                                                              |
| ZB-APP-006 |       P1 | The personal-details step shall require first name, last name, and a valid email address.                                                          | Observed: empty submission showed errors for all three                                                |
| ZB-APP-007 |       P2 | Phone number and date of birth shall be optional on the observed personal-details step.                                                            | Observed: each field is marked optional; acceptance behavior not submitted                            |
| ZB-APP-008 |       P1 | When required personal details are absent or invalid, the application shall remain on the current step and provide actionable validation feedback. | Observed for empty required fields and malformed email; broader validation and focus behavior unknown |
| ZB-APP-009 |       P1 | The application shall provide a way to move backward and forward between steps without silently losing valid data.                                 | Back navigation and selected savings state observed; preservation of personal details not tested      |
| ZB-APP-010 |       P0 | A submitted application shall clearly communicate its result and shall not create duplicate applications from repeated submissions.                | Inferred; final step and submission were not inspected                                                |

The remaining four application steps, eligibility rules, validation formats, persistence behavior,
and final submission outcome are **Unknown**. Do not invent expected values for them.

### 5.3 Sign-in

| ID          | Priority | Requirement                                                                                              | Evidence/status                                                          |
| ----------- | -------: | -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| ZB-AUTH-001 |       P1 | The sign-in page shall provide email and password inputs and a sign-in action.                           | Observed                                                                 |
| ZB-AUTH-002 |       P1 | Submitting the sign-in form with both fields empty shall provide feedback requesting both values.        | Observed: “Enter your email and password.”                               |
| ZB-AUTH-003 |       P0 | Invalid credentials shall not authenticate a user or reveal sensitive account information.               | Inferred security requirement; invalid credentials were not tested       |
| ZB-AUTH-004 |       P0 | Authenticated account information and actions shall be accessible only to the authorized account holder. | Site-stated as “owner-only access”; authorization behavior is unverified |
| ZB-AUTH-005 |       P1 | Successful sign-in, sign-out, session expiration, and recovery behavior shall be specified and verified. | Unknown; requires approved synthetic credentials and expected outcomes   |

### 5.4 Banking capabilities advertised on the site

The following are candidate requirements derived from the public landing page. They are **not
verified** and require product-owner confirmation and an approved test account before testing.

| ID          | Priority | Candidate requirement                                                                                     | Evidence/status                                                            |
| ----------- | -------: | --------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| ZB-BANK-001 |       P0 | An account holder can view checking and savings accounts and their balances.                              | Site-stated; authenticated screens unknown                                 |
| ZB-BANK-002 |       P0 | The system supports internal transfers and reconciles the debit and credit amounts.                       | Site-stated; transaction behavior, limits, and atomicity unknown           |
| ZB-BANK-003 |       P1 | An account holder can schedule bill payments to configured payees.                                        | Site-stated; scheduling rules, cancellation, and payment execution unknown |
| ZB-CARD-001 |       P1 | A card application returns a deterministic decision and explains the offered tier, credit line, and rate. | Site-stated; eligibility and decision data unknown                         |
| ZB-HIST-001 |       P1 | Transaction history can be filtered.                                                                      | Site-stated; filter fields and semantics unknown                           |
| ZB-HIST-002 |       P1 | An account holder can request a server-generated PDF statement.                                           | Site-stated; date ranges, content, and PDF validation rules unknown        |

No transaction, bill payment, card application, or statement download has been executed in this
assessment.

## 6. Non-Functional and Quality Requirements

These are recommended quality expectations, not measured service-level commitments.

| ID         | Priority | Requirement                                                                                                                                            | Status                                                                                                                      |
| ---------- | -------: | ------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------- |
| ZB-NFR-001 |       P0 | Protected account and financial data shall not be exposed to unauthenticated or unauthorized users.                                                    | Inferred; security controls unverified                                                                                      |
| ZB-NFR-002 |       P0 | Passwords, authentication tokens, and sensitive personal or financial data shall not be exposed in URLs, client-visible errors, logs, or test reports. | Inferred security/privacy requirement                                                                                       |
| ZB-NFR-003 |       P1 | Form controls and validation feedback shall be accessible by keyboard and have programmatic labels and meaningful error associations.                  | Partially checked: observed controls have accessible names; keyboard flow and error associations not comprehensively tested |
| ZB-NFR-004 |       P1 | Account and payment operations shall provide clear outcome feedback and avoid accidental duplicate execution.                                          | Inferred; operations not exercised                                                                                          |
| ZB-NFR-005 |       P2 | Public pages and application steps shall render without unhandled errors on supported browsers.                                                        | Recommended; only Chromium exploratory checks run                                                                           |
| ZB-NFR-006 |       P2 | Performance targets, browser support, and availability objectives shall be defined by the product owner before being used as release gates.            | Unknown                                                                                                                     |

## 7. Initial Test Scenarios

| Test ID   | Requirement IDs  | Scenario                                                                                                      | Priority | Current status                                                                   |
| --------- | ---------------- | ------------------------------------------------------------------------------------------------------------- | -------: | -------------------------------------------------------------------------------- |
| ZB-TC-001 | ZB-WEB-002       | Home page account-application and sign-in links have the expected destinations.                               |       P1 | Headed Chromium test passed                                                      |
| ZB-TC-002 | ZB-APP-001–004   | Application step 1 shows account options, included checking, optional savings, and unavailable joint account. |       P1 | Headed Chromium test passed; optional selection toggled and restored             |
| ZB-TC-003 | ZB-APP-005, 007  | Continue advances to personal details; expected fields and optional indicators are present.                   |       P1 | Headed Chromium test passed                                                      |
| ZB-TC-004 | ZB-APP-006, 008  | Empty personal-details submission shows required-name and email validation.                                   |       P1 | Headed Chromium test passed                                                      |
| ZB-TC-005 | ZB-AUTH-001, 002 | Empty sign-in submission shows a message requesting email and password.                                       |       P1 | Headed Chromium test passed                                                      |
| ZB-TC-006 | ZB-AUTH-003–005  | Invalid credentials, successful authentication, logout, and session handling.                                 |    P0/P1 | Blocked: approved synthetic account and expected behavior needed                 |
| ZB-TC-007 | ZB-APP-010       | Complete application once with approved synthetic data; verify outcome and duplicate-submit behavior.         |       P0 | Blocked: full flow and side effects require authorization                        |
| ZB-TC-008 | ZB-BANK-001–003  | Verify balances, internal transfer, and bill-pay rules.                                                       |       P0 | Blocked: authenticated access and explicit transaction test authorization needed |
| ZB-TC-009 | ZB-CARD-001      | Verify deterministic card decision and displayed terms against approved test cases.                           |       P1 | Blocked: decision fixtures and expected outcomes unknown                         |
| ZB-TC-010 | ZB-HIST-001, 002 | Filter history and validate generated statement content and download.                                         |       P1 | Blocked: account data, filters, and statement expectations unknown               |
| ZB-TC-011 | ZB-NFR-001–003   | Review access control, sensitive-data handling, and accessibility behavior.                                   |    P0/P1 | Not performed                                                                    |
| ZB-TC-012 | ZB-WEB-001       | Public home page displays advertised checking/savings, transfer, card, and statements/history sections.       |       P1 | Headed Chromium test passed; content presence only, not feature verification     |
| ZB-TC-013 | ZB-APP-006, 008  | Malformed email is rejected and the applicant remains on the personal-details step.                           |       P1 | Headed Chromium test passed                                                      |
| ZB-TC-014 | ZB-APP-009       | Back navigation returns to account selection and retains the selected savings option.                         |       P1 | Headed Chromium test passed; personal-detail retention remains unknown           |

## 8. Test Data and Safety

- Use synthetic identities only.
- Do not use real personal, banking, or payment information.
- Do not store passwords or tokens in this document, source code, screenshots, traces, or Allure
  metadata.
- Use a test account explicitly designated for automation.
- Confirm application data cleanup and reset behavior before creating persistent records.
- Do not execute transfers, bill payments, or card applications without explicit authorization and
  approved test data.

## 9. Environment and Execution

The current exploratory suite is in
[`tests/sites/zincbank/navigation.spec.ts`](../tests/sites/zincbank/navigation.spec.ts).

Configure an authorized target:

```env
TARGET_MODE=external
BASE_URL=https://zincbank.cydeo.io
```

Run the current non-destructive exploratory checks:

```bash
npm run test:zincbank -- --project=chromium
```

Add `--headed` to display the browser while tests run:

```bash
npm run test:zincbank -- --project=chromium --headed
```

The current automated checks cover public claims' presence, navigation, account-selection state,
the first application transition, observed validation, and empty sign-in feedback. They do not
establish that advertised banking features, security properties, or the full application flow meet
these draft requirements.

## 10. Open Questions for Product Owner

1. Are the public claims in this draft intended to be binding acceptance criteria?
2. What are the steps, required fields, validation rules, and final outcome for all six application
   steps?
3. Is application submission persistent, and how should automation clean up test applications?
4. Is there a synthetic account specifically approved for testing? What roles and balances does it
   have?
5. What are the expected rules and limits for transfers, scheduled payments, and card decisions?
6. Which transaction-history filters and statement formats are supported?
7. What are the expected behaviors for invalid credentials, logout, session expiration, and account
   recovery?
8. Which browsers, accessibility standard, and performance targets are supported?
9. Which operations are explicitly permitted in this environment, and which must remain read-only?
