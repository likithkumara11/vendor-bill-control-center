<div align="center">

# 🧾 Vendor Bill Control Center

**Automated 3-way match between purchase orders, item receipts and vendor bills in NetSuite**

<img src="https://img.shields.io/badge/NetSuite-SuiteScript%202.1-0F4C81?style=flat-square"/>
<img src="https://img.shields.io/badge/Suitelet-0F4C81?style=flat-square"/>
<img src="https://img.shields.io/badge/Client%20Script-0F4C81?style=flat-square"/>
<img src="https://img.shields.io/badge/PDF%20Reporting-0F4C81?style=flat-square"/>

</div>

![Vendor Bill Control Center](docs/vendor-bill-control-center.png)

<sub>Screens are recreated with fictional sample data. The production solution is private.</sub>

## Overview

Before a vendor bill is paid, accounts payable has to confirm three things: what was ordered on the purchase order, what actually arrived on the item receipt, and what the vendor billed. In standard NetSuite that means opening three separate records for every line, comparing quantities and prices by hand, and chasing buying or receiving by email when something does not match.

The Vendor Bill Control Center puts all three documents on one screen. It compares every purchase order line automatically, flags each quantity or price difference with the dollar impact, and lets the team approve clean lines, route exceptions to the right department and create the vendor bill without leaving the dashboard.

## Walkthrough

![Filtering to price mismatches, then approving matched lines](docs/vendor-bill-control-center.gif)

Filter to the exceptions that need attention, then approve every matched line and create the vendor bills in one step.

## How It Works

```mermaid
flowchart LR
  PO[Purchase Order] --> M{3-Way Match}
  IR[Item Receipt] --> M
  VB[Vendor Bill] --> M
  M -->|Matched| A[Approve and Create Bill]
  M -->|Mismatch| E[Exception Queue]
  E --> R[Buying and Receiving Response]
  R --> A
  A --> P[PDF Report]
```

## Key Capabilities

| Capability | What it does |
|---|---|
| **3-way match** | Compares ordered, received and billed quantity and rate for every PO line |
| **Variance in dollars** | Shows the amount at stake on each mismatch, not just the difference in units |
| **Exception handling** | Flags mismatches and routes them to buying (price) or receiving (quantity) for a response |
| **Approval workflow** | Approve matched lines and create the vendor bill in one click |
| **Match comments** | Keeps a running comment history on each exception, so nobody re-asks the same question |
| **Summary tiles** | Counts matched, mismatched and awaiting-bill lines for the current filter |
| **PDF export** | Exports the filtered view, one row per purchase order, for review and audit |

## Benefits

**Saves time for accounts payable**
- One screen replaces three separate record lookups per bill line
- Matched lines are approved in bulk instead of one at a time
- Exceptions go straight to the right team from the dashboard, instead of through email threads

**Prevents payment errors**
- Short shipments and price increases are caught before the bill is paid, not after
- Every variance shows its dollar amount, so the team works on the costly exceptions first
- Bills are created from matched data, which removes manual re-entry mistakes

**Improves control and audit readiness**
- Every exception keeps its comments and outcome on the record
- The PDF report gives auditors and managers a clear view of what was approved and why
- Approval stays a human decision. The tool prepares the match and the person signs off

**Better teamwork between departments**
- Buying sees price questions, receiving sees quantity questions, and accounts payable sees the full picture
- Everyone works from the same numbers instead of their own spreadsheets

## Who Uses It

Accounts payable for daily bill processing, buyers for price exceptions, receiving for quantity exceptions, and the controller for month-end review.

## Sample Code

[`src/SL_ThreeWayMatchSample.js`](src/SL_ThreeWayMatchSample.js) is a small Suitelet that shows the core match logic on sample data.

> The production solution is private. The sample uses synthetic data only.
