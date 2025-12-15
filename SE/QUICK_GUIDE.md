# 🚀 QUICK PROJECT GUIDE - Virtual Health Consultation App

## 📌 WHAT IS THIS PROJECT?

A **web-based tool** to collect, analyze, and manage software requirements for building a Virtual Health Consultation App (like telemedicine platform).

---

## 🎯 SIMPLE EXPLANATION

**Think of it like this:**
- Before building a house, you need a blueprint and list of requirements
- Before building software, you need requirements (what it should do)
- This tool helps you **collect** and **organize** those requirements

---

## 📥 INPUTS (What You Put In)

### 1️⃣ QUESTIONNAIRE PAGE
**You Enter:**
```
┌─────────────────────────────────────┐
│ Stakeholder: Doctor                 │
│ Priority: High                      │
│ Description: "Video call feature"   │
│ Category: Functional                │
│ Rationale: "For remote consultations"│
└─────────────────────────────────────┘
```

**System Creates:**
```
✅ Requirement REQ-1
   Status: Pending
   Saved to database
```

---

### 2️⃣ USE CASES PAGE
**You Enter:**
```
┌─────────────────────────────────────┐
│ Title: Schedule Appointment         │
│ Actor: Patient                      │
│ Steps:                              │
│   1. Login                          │
│   2. Select doctor                  │
│   3. Choose time                    │
│   4. Confirm                        │
└─────────────────────────────────────┘
```

**System Creates:**
```
✅ Use Case UC-1
   Documented and saved
```

---

### 3️⃣ CHANGE MANAGEMENT PAGE
**You Enter:**
```
┌─────────────────────────────────────┐
│ Requirement: REQ-5                   │
│ Change: Modify                       │
│ Reason: "Add file upload"           │
│ Impact: "Need storage space"        │
└─────────────────────────────────────┘
```

**System Creates:**
```
✅ Change Request CHG-1
   Logged in history
   Requirement updated
```

---

## 📤 OUTPUTS (What You Get Out)

### 1️⃣ REQUIREMENTS LIST
```
┌──────────────────────────────────────┐
│ REQ-1 | High | Functional | Pending │
│ "Video call feature"                 │
│ Stakeholder: Doctor                  │
│ [Validate] [Reject]                  │
└──────────────────────────────────────┘
```

### 2️⃣ STATISTICS DASHBOARD
```
Total Requirements: 15
Use Cases: 8
Validated: 10
Pending: 5
```

### 3️⃣ CONFLICT REPORT
```
⚠️ CONFLICT FOUND:
   REQ-5: "Free service"
   REQ-8: "Paid service"
   → These contradict each other!
```

### 4️⃣ CHANGE HISTORY
```
CHG-1: Modified REQ-5
Date: Jan 15, 2024
Reason: Add file upload
Status: Pending
```

---

## 🔄 HOW IT WORKS (Simple Flow)

```
┌─────────────┐
│   USER      │
│  Fills Form │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│  JavaScript │
│  Processes  │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│ LocalStorage│
│   Saves     │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│   Display   │
│   Results   │
└─────────────┘
```

---

## 📊 REAL EXAMPLE

### Scenario: Adding a Requirement

**STEP 1: Go to Questionnaire Page**
- Fill form with: "System must send appointment reminders via SMS"
- Click Submit

**STEP 2: System Processes**
- Creates: REQ-12
- Saves to database
- Shows notification: "Requirement added!"

**STEP 3: View in Requirements Page**
- See REQ-12 in list
- Can validate or reject it
- Can filter by category/priority

**STEP 4: Check for Conflicts**
- Go to Conflicts page
- Click "Analyze"
- System checks if REQ-12 conflicts with others

---

## 🎨 VISUAL FEATURES

### Color Coding:
- 🔴 **Red Badge** = High Priority
- 🟡 **Yellow Badge** = Medium Priority  
- 🟢 **Green Badge** = Low Priority
- 🔵 **Blue Badge** = Functional Category
- 🟣 **Purple Badge** = Non-Functional Category

### Pages:
1. **Home** → Overview & Statistics
2. **Questionnaire** → Add Requirements
3. **Use Cases** → Document Scenarios
4. **Requirements** → View & Manage All
5. **Conflicts** → Find Problems
6. **Change Management** → Track Changes

---

## 💡 KEY CONCEPTS

### Requirement Elicitation
**What:** Collecting requirements from stakeholders
**How:** Through questionnaires and forms
**Why:** To understand what the system should do

### Validation
**What:** Checking if requirements are correct
**How:** Review and approve/reject
**Why:** Ensure quality requirements

### Prioritization
**What:** Ranking requirements by importance
**How:** High/Medium/Low labels
**Why:** Focus on important features first

### Conflict Detection
**What:** Finding contradictory requirements
**How:** Automatic analysis algorithm
**Why:** Prevent problems before building

### Change Management
**What:** Tracking requirement changes
**How:** Change request log
**Why:** Keep track of what changed and why

---

## 🎓 FOR YOUR PROJECT REPORT

### What to Include:

1. **Introduction**
   - Purpose: Requirement analysis for Virtual Health Consultation App
   - Tools used: HTML, CSS, JavaScript

2. **Features Implemented**
   - ✅ Requirement Elicitation (Questionnaires)
   - ✅ Use Case Documentation
   - ✅ Requirement Validation
   - ✅ Prioritization
   - ✅ Conflict Detection
   - ✅ Change Management

3. **Inputs/Outputs**
   - Inputs: Forms, use cases, change requests
   - Outputs: Requirements list, reports, statistics

4. **Screenshots**
   - Home page
   - Questionnaire form
   - Requirements list
   - Conflict detection results

5. **Conclusion**
   - Successfully implemented requirement engineering techniques
   - Tool helps organize and manage requirements

---

## 🚀 QUICK START

1. Open `index.html` in browser
2. Click "Questionnaire" → Add a requirement
3. Click "Use Cases" → Add a use case
4. Click "Requirements" → See all requirements
5. Click "Conflicts" → Analyze for problems
6. Click "Change Management" → Track changes

**That's it!** Your data is automatically saved.

---

## 📝 SUMMARY TABLE

| Component | Input | Output |
|-----------|-------|--------|
| **Questionnaire** | Form data | Requirement object (REQ-X) |
| **Use Cases** | Scenario details | Use case document (UC-X) |
| **Requirements** | Filters | Filtered requirement list |
| **Conflicts** | Analyze button | Conflict/ambiguity report |
| **Change Management** | Change request | Change log entry (CHG-X) |

---

**Need Help?** Check `PROJECT_EXPLANATION.md` for detailed documentation!

