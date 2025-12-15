// Conflicts page specific functionality

document.addEventListener('DOMContentLoaded', function() {
    const analyzeBtn = document.getElementById('analyzeConflicts');
    if (analyzeBtn) {
        analyzeBtn.addEventListener('click', analyzeConflicts);
    }
});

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
                    reason: 'Requirement description is too vague or incomplete (less than 10 words)'
                });
            }
            if (req2.description.split(' ').length < 10) {
                ambiguities.push({
                    req: req2,
                    reason: 'Requirement description is too vague or incomplete (less than 10 words)'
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
    if (!container) return;
    
    if (conflicts.length === 0) {
        container.innerHTML = '<div class="no-issues"><p>✅ No conflicts detected.</p></div>';
        return;
    }
    
    container.innerHTML = '<h3 style="margin-bottom: 1rem; color: var(--danger-color);">⚠️ Detected Conflicts:</h3>' + 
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
    if (!container) return;
    
    const uniqueAmbiguities = [];
    const seenIds = new Set();
    
    ambiguities.forEach(amb => {
        if (!seenIds.has(amb.req.id)) {
            uniqueAmbiguities.push(amb);
            seenIds.add(amb.req.id);
        }
    });
    
    if (uniqueAmbiguities.length === 0) {
        container.innerHTML = '<div class="no-issues"><p>✅ No ambiguities detected.</p></div>';
        return;
    }
    
    container.innerHTML = '<h3 style="margin-bottom: 1rem; color: var(--warning-color);">⚠️ Detected Ambiguities:</h3>' + 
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

