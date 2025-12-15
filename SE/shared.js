// Shared functionality across all pages

// Data Storage
let requirements = [];
let useCases = [];
let changeHistory = [];
let requirementIdCounter = 1;

// Initialize data from localStorage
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

// Save data to localStorage
function saveToLocalStorage() {
    localStorage.setItem('requirements', JSON.stringify(requirements));
    localStorage.setItem('useCases', JSON.stringify(useCases));
    localStorage.setItem('changeHistory', JSON.stringify(changeHistory));
    localStorage.setItem('requirementIdCounter', requirementIdCounter.toString());
}

// Notification system
function showNotification(message, type) {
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
        max-width: 400px;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add CSS animations if not already added
if (!document.getElementById('notification-styles')) {
    const style = document.createElement('style');
    style.id = 'notification-styles';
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
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    loadFromLocalStorage();
});

