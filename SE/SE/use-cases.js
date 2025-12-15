// Use Cases page specific functionality

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('useCaseForm');
    if (form) {
        form.addEventListener('submit', handleUseCaseSubmit);
    }
    renderUseCases();
});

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

function renderUseCases() {
    const container = document.getElementById('useCasesList');
    if (!container) return;
    
    if (useCases.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--text-secondary); padding: 2rem;">No use cases added yet.</p>';
        return;
    }
    
    container.innerHTML = useCases.slice().reverse().map(uc => `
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
            <div style="margin-top: 1rem; color: var(--text-secondary); font-size: 0.875rem;">
                Added: ${new Date(uc.dateAdded).toLocaleString()}
            </div>
        </div>
    `).join('');
}

