<div align="center">

# 🧾 Vendor Bill Control Center

**Automated 3-way match between purchase orders, item receipts and vendor bills in NetSuite**

<img src="https://img.shields.io/badge/NetSuite-SuiteScript%202.1-0F4C81?style=flat-square"/>
<img src="https://img.shields.io/badge/Suitelet-0F4C81?style=flat-square"/>
<img src="https://img.shields.io/badge/Client%20Script-0F4C81?style=flat-square"/>
<img src="https://img.shields.io/badge/PDF%20Reporting-0F4C81?style=flat-square"/>

</div>

## Overview

Accounts payable teams lose time chasing mismatches between what was ordered, what was received and what the vendor billed. The Vendor Bill Control Center brings all three documents onto one screen, flags every difference in quantity or price, and lets the team resolve each exception without leaving the dashboard.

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
| **Exception handling** | Flags mismatches and routes them to buying or receiving for a response |
| **Approval workflow** | Approve matched lines and create the vendor bill in one click |
| **Match comments** | Keeps a running comment history on each exception |
| **PDF export** | Exports the filtered view, one row per purchase order, for review and audit |

## Business Impact

- One screen in place of three separate record lookups
- Faster, more accurate bill approval with fewer payment errors
- A clear audit trail for every exception and decision

## Sample Code

[`src/SL_ThreeWayMatchSample.js`](src/SL_ThreeWayMatchSample.js) is a small Suitelet that shows the core match logic on sample data.

> The production solution is private. The sample uses synthetic data only.
