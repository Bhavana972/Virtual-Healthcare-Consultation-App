// Data Storage
let requirements = [];
let useCases = [];
let changeHistory = [];
let requirementIdCounter = 1;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    loadFromLocalStorage();
    initializeEventListeners();
    updateRequirementDropdown();
    renderAllRequirements();
    renderUseCases();
    renderChangeHistory();
});

// Event Listeners
function initializeEventListeners() {
    // Questionnaire form
    document.getElementById('questionnaireForm').addEventListener('submit', handleQuestionnaireSubmit);
    
    // Use case form
    document.getElementById('useCaseForm').addEventListener('submit', handleUseCaseSubmit);
    
    // Change management form
    document.getElementById('changeRequestForm').addEventListener('submit', handleChangeRequest);
    
    // Conflict analysis
    document.getElementById('analyzeConflicts').addEventListener('click', analyzeConflicts);
    
    // Filters
    document.getElementById('filterCategory').addEventListener('change', renderAllRequirements);
    document.getElementById('filterPriority').addEventListener('change', renderAllRequirements);
    document.getElementById('filterStatus').addEventListener('change', renderAllRequirements);
    
    // Smooth scrolling
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            document.getElementById(targetId).scrollIntoView({ behavior: 'smooth' });
        });
    });
}

// Questionnaire Handler
function handleQuestionnaireSubmit(e) {
    e.preventDefault();
    
    const requirement = {
        id: `REQ-${requirementIdCounter++}`,
        stakeholder: document.getElementById('stakeholder').value,
        priority: document.getElementById('priority').value,
        description: document.getElementById('requirement-text').value,
        category: document.getElementById('category').value,
        rationale: document.getElementById('rationale').value,
        status: 'pending',
        dateAdded: new Date().toISOString(),
        source: 'questionnaire'
    };
    
    requirements.push(requirement);
    saveToLocalStorage();
    renderAllRequirements();
    updateRequirementDropdown();
    renderQuestionnaireResults();
    document.getElementById('questionnaireForm').reset();
    
    showNotification('Requirement added successfully!', 'success');
}

// Use Case Handler
function handleUseCaseSubmit(e) {
    e.preventDefault();
    
    const useCase = {
        id: `UC-${useCases.length + 1}`,
        title: document.getElementById('useCaseTitle').value,
        actor: document.getElementById('actor').value,
        preconditions: document.getElementById('preconditions').value,
        mainFlow: document.getElementById('mainFlow').value,
        postconditions: document.getElementById('postconditions').value,
        dateAdded: new Date().toISOString()
    };
    
    useCases.push(useCase);
    saveToLocalStorage();
    renderUseCases();
    document.getElementById('useCaseForm').reset();
    
    showNotification('Use case added successfully!', 'success');
}

// Change Request Handler
function handleChangeRequest(e) {
    e.preventDefault();
    
    const reqId = document.getElementById('reqId').value;
    const changeType = document.getElementById('changeType').value;
    const reason = document.getElementById('changeReason').value;
    const impact = document.getElementById('changeImpact').value;
    const requestedBy = document.getElementById('changeRequestedBy').value;
    
    const change = {
        id: `CHG-${changeHistory.length + 1}`,
        requirementId: reqId,
        changeType: changeType,
        reason: reason,
        impact: impact,
        requestedBy: requestedBy,
        date: new Date().toISOString(),
        status: 'pending'
    };
    
    // Apply change based on type
    if (changeType === 'delete') {
        requirements = requirements.filter(req => req.id !== reqId);
        showNotification('Requirement deleted', 'success');
    } else if (changeType === 'prioritize') {
        const req = requirements.find(r => r.id === reqId);
        if (req) {
            const newPriority = req.priority === 'high' ? 'medium' : req.priority === 'medium' ? 'low' : 'high';
            req.priority = newPriority;
            showNotification('Priority updated', 'success');
        }
    }
    
    changeHistory.push(change);
    saveToLocalStorage();
    renderChangeHistory();
    renderAllRequirements();
    updateRequirementDropdown();
    document.getElementById('changeRequestForm').reset();
    
    showNotification('Change request submitted!', 'success');
}

// Render Functions
function renderAllRequirements() {
    const container = document.getElementById('requirementsList');
    const categoryFilter = document.getElementById('filterCategory').value;
    const priorityFilter = document.getElementById('filterPriority').value;
    const statusFilter = document.getElementById('filterStatus').value;
    
    let filteredRequirements = requirements;
    
    if (categoryFilter !== 'all') {
        filteredRequirements = filteredRequirements.filter(req => req.category === categoryFilter);
    }
    if (priorityFilter !== 'all') {
        filteredRequirements = filteredRequirements.filter(req => req.priority === priorityFilter);
    }
    if (statusFilter !== 'all') {
        filteredRequirements = filteredRequirements.filter(req => req.status === statusFilter);
    }
    
    if (filteredRequirements.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--text-secondary); padding: 2rem;">No requirements found matching the filters.</p>';
        return;
    }
    
    container.innerHTML = filteredRequirements.map(req => `
        <div class="requirement-item">
            <div class="requirement-header">
                <div>
                    <span class="requirement-id">${req.id}</span>
                    <span class="badge badge-${req.priority}">${req.priority}</span>
                    <span class="badge badge-${req.category}">${req.category}</span>
                    <span class="badge badge-${req.status}">${req.status}</span>
                </div>
                <div class="requirement-actions">
                    <button class="btn btn-success btn-small" onclick="validateRequirement('${req.id}')">Validate</button>
                    <button class="btn btn-danger btn-small" onclick="rejectRequirement('${req.id}')">Reject</button>
                </div>
            </div>
            <div class="requirement-description">
                <strong>Description:</strong> ${req.description}
            </div>
            ${req.rationale ? `<div class="requirement-description"><strong>Rationale:</strong> ${req.rationale}</div>` : ''}
            <div class="requirement-meta">
                <span><strong>Stakeholder:</strong> ${req.stakeholder}</strong></span>
                <span><strong>Source:</strong> ${req.source || 'manual'}</span>
                <span><strong>Date:</strong> ${new Date(req.dateAdded).toLocaleDateString()}</span>
            </div>
        </div>
    `).join('');
}

function renderUseCases() {
    const container = document.getElementById('useCasesList');
    
    if (useCases.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--text-secondary); padding: 2rem;">No use cases added yet.</p>';
        return;
    }
    
    container.innerHTML = useCases.map(uc => `
        <div class="use-case-card">
            <div class="use-case-title">${uc.title}</div>
            <div class="use-case-actor"><strong>Actor:</strong> ${uc.actor}</div>
            ${uc.preconditions ? `
                <div class="use-case-section">
                    <h4>Preconditions:</h4>
                    <p>${uc.preconditions}</p>
                </div>
            ` : ''}
            <div class="use-case-section">
                <h4>Main Flow:</h4>
                <p>${uc.mainFlow}</p>
            </div>
            ${uc.postconditions ? `
                <div class="use-case-section">
                    <h4>Postconditions:</h4>
                    <p>${uc.postconditions}</p>
                </div>
            ` : ''}
        </div>
    `).join('');
}

function renderQuestionnaireResults() {
    const container = document.getElementById('questionnaireList');
    const questionnaireReqs = requirements.filter(req => req.source === 'questionnaire');
    
    if (questionnaireReqs.length === 0) {
        container.innerHTML = '<p style="color: var(--text-secondary);">No requirements submitted yet.</p>';
        return;
    }
    
    container.innerHTML = questionnaireReqs.map(req => `
        <div class="card">
            <div class="card-header">
                <span class="card-title">${req.id}</span>
                <span class="badge badge-${req.priority}">${req.priority}</span>
            </div>
            <p>${req.description}</p>
            <div class="requirement-meta">
                <span><strong>Category:</strong> ${req.category}</span>
                <span><strong>Stakeholder:</strong> ${req.stakeholder}</span>
            </div>
        </div>
    `).join('');
}

function renderChangeHistory() {
    const container = document.getElementById('changeHistoryList');
    
    if (changeHistory.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--text-secondary); padding: 2rem;">No change requests yet.</p>';
        return;
    }
    
    container.innerHTML = changeHistory.slice().reverse().map(change => `
        <div class="change-item">
            <div class="change-header">
                <div>
                    <span class="change-type">${change.changeType.toUpperCase()}</span>
                    <span style="margin-left: 1rem; color: var(--text-secondary);">Requirement: ${change.requirementId}</span>
                </div>
                <div class="change-date">${new Date(change.date).toLocaleString()}</div>
            </div>
            <div class="change-details">
                <p><strong>Requested By:</strong> ${change.requestedBy}</p>
                <p><strong>Reason:</strong> ${change.reason}</p>
                ${change.impact ? `<p><strong>Impact:</strong> ${change.impact}</p>` : ''}
                <p><strong>Status:</strong> <span class="badge badge-${change.status}">${change.status}</span></p>
            </div>
        </div>
    `).join('');
}

// Requirement Actions
function validateRequirement(id) {
    const req = requirements.find(r => r.id === id);
    if (req) {
        req.status = 'validated';
        saveToLocalStorage();
        renderAllRequirements();
        showNotification('Requirement validated!', 'success');
    }
}

function rejectRequirement(id) {
    const req = requirements.find(r => r.id === id);
    if (req) {
        req.status = 'rejected';
        saveToLocalStorage();
        renderAllRequirements();
        showNotification('Requirement rejected!', 'warning');
    }
}

// Conflict Analysis
function analyzeConflicts() {
    const conflicts = [];
    const ambiguities = [];
    
    // Check for conflicting requirements
    for (let i = 0; i < requirements.length; i++) {
        for (let j = i + 1; j < requirements.length; j++) {
            const req1 = requirements[i];
            const req2 = requirements[j];
            
            // Check for direct conflicts (same feature, opposite requirements)
            if (req1.category === req2.category && 
                req1.description.toLowerCase() !== req2.description.toLowerCase()) {
                const keywords1 = extractKeywords(req1.description);
                const keywords2 = extractKeywords(req2.description);
                
                if (hasOverlap(keywords1, keywords2) && 
                    (req1.priority === 'high' && req2.priority === 'high')) {
                    conflicts.push({
                        req1: req1,
                        req2: req2,
                        reason: 'High priority requirements with overlapping scope but different descriptions'
                    });
                }
            }
            
            // Check for ambiguous requirements (vague descriptions)
            if (req1.description.split(' ').length < 10) {
                ambiguities.push({
                    req: req1,
                    reason: 'Requirement description is too vague or incomplete'
                });
            }
            if (req2.description.split(' ').length < 10) {
                ambiguities.push({
                    req: req2,
                    reason: 'Requirement description is too vague or incomplete'
                });
            }
        }
    }
    
    // Check for missing information
    requirements.forEach(req => {
        if (!req.rationale || req.rationale.trim() === '') {
            ambiguities.push({
                req: req,
                reason: 'Missing rationale or business value'
            });
        }
    });
    
    renderConflicts(conflicts);
    renderAmbiguities(ambiguities);
    
    if (conflicts.length === 0 && ambiguities.length === 0) {
        showNotification('No conflicts or ambiguities found!', 'success');
    } else {
        showNotification(`Found ${conflicts.length} conflicts and ${ambiguities.length} ambiguities`, 'warning');
    }
}

function extractKeywords(text) {
    const stopWords = ['the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'is', 'are', 'was', 'were'];
    return text.toLowerCase()
        .split(/\s+/)
        .filter(word => word.length > 3 && !stopWords.includes(word));
}

function hasOverlap(arr1, arr2) {
    return arr1.some(item => arr2.includes(item));
}

function renderConflicts(conflicts) {
    const container = document.getElementById('conflictsList');
    
    if (conflicts.length === 0) {
        container.innerHTML = '<p style="color: var(--text-secondary); padding: 1rem;">No conflicts detected.</p>';
        return;
    }
    
    container.innerHTML = '<h3 style="margin-bottom: 1rem;">Detected Conflicts:</h3>' + 
        conflicts.map(conflict => `
            <div class="conflict-item">
                <div class="conflict-title">⚠️ Conflict Detected</div>
                <div class="conflict-details">
                    <p><strong>Requirement 1:</strong> ${conflict.req1.id} - ${conflict.req1.description}</p>
                    <p><strong>Requirement 2:</strong> ${conflict.req2.id} - ${conflict.req2.description}</p>
                    <p><strong>Reason:</strong> ${conflict.reason}</p>
                </div>
            </div>
        `).join('');
}

function renderAmbiguities(ambiguities) {
    const container = document.getElementById('ambiguitiesList');
    const uniqueAmbiguities = [];
    const seenIds = new Set();
    
    ambiguities.forEach(amb => {
        if (!seenIds.has(amb.req.id)) {
            uniqueAmbiguities.push(amb);
            seenIds.add(amb.req.id);
        }
    });
    
    if (uniqueAmbiguities.length === 0) {
        container.innerHTML = '<p style="color: var(--text-secondary); padding: 1rem;">No ambiguities detected.</p>';
        return;
    }
    
    container.innerHTML = '<h3 style="margin-bottom: 1rem;">Detected Ambiguities:</h3>' + 
        uniqueAmbiguities.map(ambiguity => `
            <div class="ambiguity-item">
                <div class="ambiguity-title">⚠️ Ambiguity Detected</div>
                <div class="ambiguity-details">
                    <p><strong>Requirement:</strong> ${ambiguity.req.id} - ${ambiguity.req.description}</p>
                    <p><strong>Issue:</strong> ${ambiguity.reason}</p>
                </div>
            </div>
        `).join('');
}

// Utility Functions
function updateRequirementDropdown() {
    const dropdown = document.getElementById('reqId');
    dropdown.innerHTML = '<option value="">Select requirement</option>' + 
        requirements.map(req => `<option value="${req.id}">${req.id} - ${req.description.substring(0, 50)}...</option>`).join('');
}

function showNotification(message, type) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? 'var(--secondary-color)' : type === 'warning' ? 'var(--warning-color)' : 'var(--danger-color)'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        box-shadow: var(--shadow-lg);
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Local Storage
function saveToLocalStorage() {
    localStorage.setItem('requirements', JSON.stringify(requirements));
    localStorage.setItem('useCases', JSON.stringify(useCases));
    localStorage.setItem('changeHistory', JSON.stringify(changeHistory));
    localStorage.setItem('requirementIdCounter', requirementIdCounter.toString());
}

function loadFromLocalStorage() {
    const savedRequirements = localStorage.getItem('requirements');
    const savedUseCases = localStorage.getItem('useCases');
    const savedChangeHistory = localStorage.getItem('changeHistory');
    const savedCounter = localStorage.getItem('requirementIdCounter');
    
    if (savedRequirements) {
        requirements = JSON.parse(savedRequirements);
    }
    if (savedUseCases) {
        useCases = JSON.parse(savedUseCases);
    }
    if (savedChangeHistory) {
        changeHistory = JSON.parse(savedChangeHistory);
    }
    if (savedCounter) {
        requirementIdCounter = parseInt(savedCounter);
    }
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

