// Questionnaire page specific functionality

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('questionnaireForm');
    if (form) {
        form.addEventListener('submit', handleQuestionnaireSubmit);
    }
    renderQuestionnaireResults();
});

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
    renderQuestionnaireResults();
    document.getElementById('questionnaireForm').reset();
    
    showNotification('Requirement added successfully!', 'success');
}

function renderQuestionnaireResults() {
    const container = document.getElementById('questionnaireList');
    if (!container) return;
    
    const questionnaireReqs = requirements.filter(req => req.source === 'questionnaire');
    
    if (questionnaireReqs.length === 0) {
        container.innerHTML = '<p style="color: var(--text-secondary); text-align: center; padding: 2rem;">No requirements submitted yet.</p>';
        return;
    }
    
    container.innerHTML = questionnaireReqs.slice().reverse().map(req => `
        <div class="card">
            <div class="card-header">
                <span class="card-title">${req.id}</span>
                <div>
                    <span class="badge badge-${req.priority}">${req.priority}</span>
                    <span class="badge badge-${req.category}">${req.category}</span>
                </div>
            </div>
            <p>${req.description}</p>
            ${req.rationale ? `<p style="margin-top: 0.5rem; color: var(--text-secondary);"><strong>Rationale:</strong> ${req.rationale}</p>` : ''}
            <div class="requirement-meta">
                <span><strong>Stakeholder:</strong> ${req.stakeholder}</span>
                <span><strong>Date:</strong> ${new Date(req.dateAdded).toLocaleDateString()}</span>
            </div>
        </div>
    `).join('');
}

