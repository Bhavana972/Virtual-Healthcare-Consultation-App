# Virtual Health Consultation App - Requirement Analysis Tool

A comprehensive web-based requirement analysis application for managing requirements of a Virtual Health Consultation App. This tool implements various requirement engineering techniques including questionnaires, use case brainstorming, requirement validation, conflict detection, and change management.

## Features

### 1. 📋 Requirement Elicitation Questionnaire
- Structured form to collect requirements from different stakeholders
- Categorization by stakeholder type (Patient, Doctor, Admin, Developer)
- Priority assignment (High, Medium, Low)
- Requirement categorization (Functional, Non-Functional, Security, Usability, Performance)
- Rationale and business value documentation

### 2. 💡 Use Case Brainstorming
- Create and document use cases
- Define actors, preconditions, main flow, and postconditions
- Visual representation of use case scenarios

### 3. 📝 Requirements Management
- View all collected requirements in a grid layout
- Filter requirements by category, priority, and status
- Validate or reject requirements
- Track requirement status (Pending, Validated, Rejected)
- Display requirement metadata (stakeholder, source, date)

### 4. ⚠️ Conflict & Ambiguity Detection
- Automatic analysis of requirements for conflicts
- Detection of ambiguous or vague requirements
- Identification of missing information
- Visual highlighting of issues

### 5. 🔄 Requirement Change Management
- Submit change requests (Add, Modify, Delete, Prioritize)
- Track change history with timestamps
- Document change reasons and impact analysis
- Maintain audit trail of all changes

## Technologies Used

- **HTML5**: Structure and semantic markup
- **CSS3**: Modern styling with CSS variables, flexbox, and grid
- **JavaScript (ES6+)**: Interactive functionality and data management
- **LocalStorage**: Persistent data storage

## Getting Started

1. Open `index.html` in a modern web browser (Chrome, Firefox, Edge, Safari)
2. No installation or build process required - it's a pure client-side application
3. Start adding requirements through the Questionnaire section
4. Create use cases in the Use Cases section
5. Manage and analyze requirements in the Requirements section
6. Detect conflicts and ambiguities using the Conflicts section
7. Track changes in the Change Management section

## Usage Guide

### Adding Requirements
1. Navigate to the **Questionnaire** section
2. Fill in the stakeholder type, priority, description, category, and rationale
3. Click "Submit Requirement"
4. The requirement will appear in the Requirements Management section

### Creating Use Cases
1. Go to the **Use Cases** section
2. Enter use case title, actor, preconditions, main flow, and postconditions
3. Click "Add Use Case"
4. Use cases will be displayed with all details

### Managing Requirements
1. In the **Requirements** section, use filters to find specific requirements
2. Click "Validate" to mark a requirement as validated
3. Click "Reject" to mark a requirement as rejected
4. View requirement details including stakeholder, category, and priority

### Detecting Conflicts
1. Navigate to the **Conflicts** section
2. Click "Analyze Requirements for Conflicts"
3. Review detected conflicts and ambiguities
4. Address issues by updating requirements

### Change Management
1. Go to the **Change Management** section
2. Select a requirement from the dropdown
3. Choose change type (Add, Modify, Delete, Prioritize)
4. Provide reason and impact analysis
5. Submit the change request
6. View change history below the form

## Data Persistence

All data is stored in the browser's LocalStorage, so your requirements, use cases, and change history will persist between sessions.

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Edge
- Safari
- Opera

## Project Structure

```
SE/
├── index.html          # Main HTML file
├── styles.css          # CSS styling
├── script.js           # JavaScript functionality
└── README.md          # This file
```

## Key Features Implementation

### Requirement Elicitation Techniques
- ✅ Questionnaires: Structured form-based requirement collection
- ✅ Use Case Brainstorming: Interactive use case creation interface

### Requirement Validation & Prioritization
- ✅ Status management (Pending, Validated, Rejected)
- ✅ Priority levels (High, Medium, Low)
- ✅ Filtering and sorting capabilities

### Conflict & Ambiguity Detection
- ✅ Automatic conflict detection between requirements
- ✅ Ambiguity detection for vague requirements
- ✅ Missing information identification

### Change Management
- ✅ Change request tracking
- ✅ Change history with timestamps
- ✅ Impact analysis documentation
- ✅ Audit trail maintenance

## Future Enhancements

Potential improvements:
- Export requirements to PDF/Excel
- Import requirements from CSV
- Requirement traceability matrix
- Stakeholder collaboration features
- Version control for requirements
- Advanced conflict resolution suggestions

## License

This project is created for educational purposes as part of a Software Engineering requirement analysis project.

