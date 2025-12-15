// Change Management page specific functionality

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('changeRequestForm');
    if (form) {
        form.addEventListener('submit', handleChangeRequest);
    }
    updateRequirementDropdown();
    renderChangeHistory();
});

function updateRequirementDropdown() {
    const dropdown = document.getElementById('reqId');
    if (!dropdown) return;
    
    dropdown.innerHTML = '<option value="">Select requirement</option>' + 
        requirements.map(req => `<option value="${req.id}">${req.id} - ${req.description.substring(0, 50)}...</option>`).join('');
}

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
    updateRequirementDropdown();
    document.getElementById('changeRequestForm').reset();
    
    showNotification('Change request submitted!', 'success');
}

function renderChangeHistory() {
    const container = document.getElementById('changeHistoryList');
    if (!container) return;
    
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

