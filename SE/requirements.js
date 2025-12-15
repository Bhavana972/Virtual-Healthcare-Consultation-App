// Requirements page specific functionality

document.addEventListener('DOMContentLoaded', function() {
    const categoryFilter = document.getElementById('filterCategory');
    const priorityFilter = document.getElementById('filterPriority');
    const statusFilter = document.getElementById('filterStatus');
    
    if (categoryFilter) {
        categoryFilter.addEventListener('change', renderAllRequirements);
    }
    if (priorityFilter) {
        priorityFilter.addEventListener('change', renderAllRequirements);
    }
    if (statusFilter) {
        statusFilter.addEventListener('change', renderAllRequirements);
    }
    
    renderAllRequirements();
});

function renderAllRequirements() {
    const container = document.getElementById('requirementsList');
    if (!container) return;
    
    const categoryFilter = document.getElementById('filterCategory')?.value || 'all';
    const priorityFilter = document.getElementById('filterPriority')?.value || 'all';
    const statusFilter = document.getElementById('filterStatus')?.value || 'all';
    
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
                <span><strong>Stakeholder:</strong> ${req.stakeholder}</span>
                <span><strong>Source:</strong> ${req.source || 'manual'}</span>
                <span><strong>Date:</strong> ${new Date(req.dateAdded).toLocaleDateString()}</span>
            </div>
        </div>
    `).join('');
}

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

