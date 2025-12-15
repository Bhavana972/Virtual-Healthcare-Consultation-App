# Virtual Health Consultation App - Requirement Analysis Tool
## Complete Project Explanation

---

## 📋 PROJECT OVERVIEW

This is a **Requirement Analysis Web Application** designed to help software engineers and project managers systematically collect, analyze, validate, and manage requirements for a Virtual Health Consultation App. It implements various requirement engineering techniques as part of a Software Engineering course project.

---

## 🎯 PROJECT PURPOSE

The main goal is to demonstrate and implement:
1. **Requirement Elicitation** - Gathering requirements from stakeholders
2. **Requirement Validation** - Verifying requirements are correct and complete
3. **Requirement Prioritization** - Ranking requirements by importance
4. **Conflict Detection** - Identifying conflicting or contradictory requirements
5. **Change Management** - Tracking requirement changes over time

---

## 🔧 TECHNICAL STACK

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Storage**: Browser LocalStorage (client-side data persistence)
- **Architecture**: Multi-page web application with shared data

---

## 📥 INPUTS (What Users Provide)

### 1. **Questionnaire Page Inputs**
- **Stakeholder Type**: Patient, Doctor/Healthcare Provider, Administrator, Developer
- **Priority Level**: High, Medium, Low
- **Requirement Description**: Detailed text describing what the system should do
- **Requirement Category**: 
  - Functional (what the system does)
  - Non-Functional (how well it performs)
  - Security (data protection)
  - Usability (user experience)
  - Performance (speed, efficiency)
- **Rationale/Business Value**: Why this requirement is important

**Example Input:**
```
Stakeholder: Doctor
Priority: High
Description: "The system must allow doctors to schedule video consultations with patients in real-time with HD video quality"
Category: Functional
Rationale: "Enables remote healthcare delivery, especially important during pandemics"
```

### 2. **Use Cases Page Inputs**
- **Use Case Title**: Name of the use case (e.g., "Schedule Video Consultation")
- **Primary Actor**: Who performs the use case (Patient, Doctor, Admin)
- **Preconditions**: Conditions that must be true before the use case starts
- **Main Flow**: Step-by-step process (Step 1, Step 2, etc.)
- **Postconditions**: State after the use case completes

**Example Input:**
```
Title: Schedule Video Consultation
Actor: Patient
Preconditions: Patient is registered and logged in
Main Flow: 
  Step 1: Patient clicks "Book Appointment"
  Step 2: Selects doctor from available list
  Step 3: Chooses date and time slot
  Step 4: Confirms booking
Postconditions: Appointment is scheduled, confirmation sent
```

### 3. **Change Management Page Inputs**
- **Requirement ID**: Select from existing requirements
- **Change Type**: Add, Modify, Delete, Change Priority
- **Reason for Change**: Why the change is needed
- **Impact Analysis**: What will be affected by this change
- **Requested By**: Name of the stakeholder requesting change

**Example Input:**
```
Requirement ID: REQ-5
Change Type: Modify
Reason: "Need to add prescription upload feature"
Impact: "Will require additional storage and file handling"
Requested By: Dr. Smith
```

---

## 📤 OUTPUTS (What the System Produces)

### 1. **Requirement Records**
Each submitted requirement generates:
- **Unique Requirement ID**: Auto-generated (REQ-1, REQ-2, etc.)
- **Requirement Card**: Display showing all requirement details
- **Status Tracking**: Pending → Validated/Rejected
- **Metadata**: Date added, stakeholder, source, category, priority

**Example Output:**
```
REQ-1
Priority: High | Category: Functional | Status: Pending
Description: "System must support video consultations"
Stakeholder: Doctor | Date: 2024-01-15
```

### 2. **Use Case Documentation**
Each use case creates:
- **Use Case Card**: Complete documentation with all details
- **Structured Format**: Preconditions, Main Flow, Postconditions clearly displayed
- **Use Case ID**: Auto-generated (UC-1, UC-2, etc.)

**Example Output:**
```
UC-1: Schedule Video Consultation
Actor: Patient
Preconditions: User logged in
Main Flow: [Step-by-step process]
Postconditions: Appointment confirmed
```

### 3. **Requirements Dashboard (Home Page)**
- **Statistics**: 
  - Total Requirements count
  - Total Use Cases count
  - Validated Requirements count
  - Pending Requirements count
- **Visual Cards**: Quick access to all features
- **Quick Actions**: Direct links to common tasks

### 4. **Filtered Requirements List**
- **Filtered Results**: Based on Category, Priority, Status
- **Requirement Cards**: Each showing full details
- **Action Buttons**: Validate/Reject options

### 5. **Conflict Detection Report**
When analyzing conflicts, the system outputs:

**Conflicts Found:**
```
⚠️ Conflict Detected
Requirement 1: REQ-5 - "System must be free"
Requirement 2: REQ-8 - "System must charge $10 per consultation"
Reason: High priority requirements with overlapping scope but different descriptions
```

**Ambiguities Found:**
```
⚠️ Ambiguity Detected
Requirement: REQ-3 - "Make it fast"
Issue: Requirement description is too vague or incomplete (less than 10 words)
```

### 6. **Change History Log**
Each change request creates:
- **Change Record**: With unique ID (CHG-1, CHG-2, etc.)
- **Change Details**: Type, reason, impact, requester
- **Timestamp**: When the change was made
- **Status**: Pending, Approved, Rejected

**Example Output:**
```
CHG-1: MODIFY
Requirement: REQ-5
Requested By: Dr. Smith
Date: 2024-01-15 10:30 AM
Reason: Need to add prescription upload feature
Impact: Will require additional storage
Status: Pending
```

---

## 🔄 HOW THE SYSTEM WORKS

### Data Flow:

1. **Input Collection** → User fills forms (Questionnaire, Use Cases)
2. **Data Storage** → Saved to browser LocalStorage
3. **Data Processing** → JavaScript processes and organizes data
4. **Data Display** → Rendered on respective pages
5. **Analysis** → Conflict detection algorithm analyzes requirements
6. **Change Tracking** → Change requests logged and applied

### Key Processes:

#### **Requirement Elicitation Process:**
```
User Input → Form Validation → Create Requirement Object → 
Save to Storage → Display in List → Available for Management
```

#### **Conflict Detection Process:**
```
Load All Requirements → Compare Descriptions → Check Keywords → 
Identify Overlaps → Flag Conflicts → Display Results
```

#### **Change Management Process:**
```
Select Requirement → Choose Change Type → Provide Reason → 
Apply Change → Log to History → Update Requirement → Save
```

---

## 📊 EXAMPLE SCENARIOS

### Scenario 1: Adding a New Requirement
**Input:**
- Stakeholder: Patient
- Priority: High
- Description: "I need to be able to upload my medical reports before consultation"
- Category: Functional
- Rationale: "Saves time during consultation and helps doctor prepare"

**Output:**
- Requirement ID: REQ-12 created
- Status: Pending
- Appears in Requirements list
- Available for validation
- Can be filtered by category/priority

### Scenario 2: Detecting Conflicts
**Input:**
- Click "Analyze Requirements for Conflicts" button

**Output:**
- System scans all requirements
- Finds: REQ-5 says "Free consultations" and REQ-8 says "Paid consultations"
- Displays conflict warning
- Lists both conflicting requirements
- Shows reason for conflict

### Scenario 3: Managing Changes
**Input:**
- Requirement: REQ-5
- Change Type: Modify
- Reason: "Update to include prescription feature"
- Impact: "Needs file upload capability"

**Output:**
- Change request CHG-3 created
- Added to change history
- Requirement updated (if applicable)
- Timestamp recorded
- Status: Pending

---

## 🎨 USER INTERFACE FEATURES

### Visual Elements:
- **Color-Coded Badges**: 
  - Priority: Red (High), Yellow (Medium), Green (Low)
  - Category: Blue (Functional), Purple (Non-Functional), etc.
  - Status: Gray (Pending), Green (Validated), Red (Rejected)

- **Interactive Cards**: Hover effects, clickable features
- **Responsive Design**: Works on desktop, tablet, mobile
- **Modern UI**: Gradient backgrounds, smooth animations

### Navigation:
- **Sticky Navbar**: Always visible at top
- **Active Page Highlighting**: Shows current page
- **Quick Access**: Home page with direct links

---

## 💾 DATA PERSISTENCE

All data is stored in **Browser LocalStorage**:
- Requirements array
- Use Cases array
- Change History array
- Requirement ID counter

**Advantages:**
- No server needed
- Data persists between sessions
- Fast access
- Works offline

**Limitations:**
- Data is browser-specific (not synced across devices)
- Limited storage capacity (~5-10MB)

---

## 📈 PROJECT DELIVERABLES

This project demonstrates:

1. ✅ **Requirement Elicitation Techniques**
   - Questionnaires (structured forms)
   - Use Case Brainstorming (scenario documentation)

2. ✅ **Requirement Validation**
   - Status management (Pending/Validated/Rejected)
   - Review and approval workflow

3. ✅ **Requirement Prioritization**
   - Priority levels (High/Medium/Low)
   - Filtering by priority

4. ✅ **Conflict Detection**
   - Automatic conflict identification
   - Ambiguity detection
   - Missing information alerts

5. ✅ **Change Management**
   - Change request tracking
   - Impact analysis documentation
   - Audit trail maintenance

---

## 🚀 HOW TO USE THE PROJECT

### Step-by-Step Workflow:

1. **Start**: Open `index.html` in browser
2. **Add Requirements**: Go to Questionnaire → Fill form → Submit
3. **Create Use Cases**: Go to Use Cases → Document scenarios → Add
4. **Manage Requirements**: Go to Requirements → Filter → Validate/Reject
5. **Check Conflicts**: Go to Conflicts → Click Analyze → Review results
6. **Track Changes**: Go to Change Management → Submit change request → View history

---

## 📝 SUMMARY

**INPUTS:**
- Requirement details (stakeholder, priority, description, category, rationale)
- Use case information (title, actor, flows, conditions)
- Change requests (type, reason, impact, requester)

**OUTPUTS:**
- Organized requirement database
- Use case documentation
- Conflict and ambiguity reports
- Change history log
- Statistics and dashboards
- Filtered and validated requirement lists

**PURPOSE:**
To provide a comprehensive tool for requirement engineering that helps teams systematically collect, analyze, validate, and manage software requirements for a Virtual Health Consultation App.

---

## 🎓 EDUCATIONAL VALUE

This project teaches:
- Requirement Engineering principles
- Software Engineering best practices
- Web development (HTML/CSS/JavaScript)
- Data management and persistence
- User interface design
- Problem-solving and analysis

---

**Project Created for Software Engineering Course**
**Virtual Health Consultation App - Requirement Analysis Tool**

