// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    // Get all navigation links and pages
    const navLinks = document.querySelectorAll('.nav-link');
    const pages = document.querySelectorAll('.page');
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');

    // Navigation functionality
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links and pages
            navLinks.forEach(l => l.classList.remove('active'));
            pages.forEach(p => p.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Show corresponding page
            const targetPage = this.getAttribute('data-page');
            const targetPageElement = document.getElementById(`${targetPage}-page`);
            if (targetPageElement) {
                targetPageElement.classList.add('active');
            }
        });
    });

    // Tab functionality for profile page
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // Remove active class from all tabs and panels
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanels.forEach(p => p.classList.remove('active'));
            
            // Add active class to clicked tab
            this.classList.add('active');
            
            // Show corresponding panel
            const targetPanel = document.getElementById(`${targetTab}-tab`);
            if (targetPanel) {
                targetPanel.classList.add('active');
            }
        });
    });

    // Betting functionality
    const betButtons = document.querySelectorAll('.btn-bet');
    betButtons.forEach(button => {
        button.addEventListener('click', function() {
            const isYes = this.classList.contains('btn-bet-yes');
            const betType = isYes ? 'YES' : 'NO';
            const betAmount = prompt(`How much do you want to bet on ${betType}? (Enter amount in $)`);
            
            if (betAmount && !isNaN(betAmount) && parseFloat(betAmount) > 0) {
                // Simulate betting process
                this.style.opacity = '0.6';
                this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Placing Bet...';
                
                setTimeout(() => {
                    this.style.opacity = '1';
                    this.innerHTML = `<i class="fas fa-check"></i> Bet Placed: $${betAmount}`;
                    this.style.background = 'linear-gradient(135deg, #4CAF50 0%, #45a049 100%)';
                    
                    // Show success message
                    showNotification(`Successfully placed $${betAmount} bet on ${betType}!`, 'success');
                }, 2000);
            } else if (betAmount !== null) {
                showNotification('Please enter a valid bet amount!', 'error');
            }
        });
    });

    // Camera functionality for verification
    const captureBtn = document.querySelector('.btn-capture');
    if (captureBtn) {
        captureBtn.addEventListener('click', function() {
            // Simulate camera capture
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Capturing...';
            this.disabled = true;
            
            setTimeout(() => {
                this.innerHTML = '<i class="fas fa-check"></i> Photo Captured!';
                this.style.background = 'linear-gradient(135deg, #4CAF50 0%, #45a049 100%)';
                
                // Simulate AI verification
                setTimeout(() => {
                    showNotification('✅ AI Verification Complete! Your gym session has been verified.', 'success');
                    
                    // Update progress
                    const currentProgress = document.querySelector('.progress-item.current');
                    if (currentProgress) {
                        currentProgress.classList.remove('current');
                        currentProgress.classList.add('completed');
                        currentProgress.querySelector('i').className = 'fas fa-check-circle';
                        currentProgress.querySelector('i').style.color = '#4CAF50';
                        currentProgress.querySelector('small').textContent = 'Verified just now';
                    }
                }, 3000);
            }, 2000);
        });
    }

    // Filter functionality
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const filter = this.textContent.toLowerCase();
            filterFeed(filter);
        });
    });

    // New Bet button functionality
    const newBetBtn = document.querySelector('.btn-primary');
    if (newBetBtn) {
        newBetBtn.addEventListener('click', function() {
            showNewBetModal();
        });
    }

    // Add some interactive animations
    addInteractiveEffects();
});

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add notification styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#667eea'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
        z-index: 1000;
        animation: slideInRight 0.3s ease-out;
        max-width: 400px;
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 5000);
}

// Filter feed function
function filterFeed(filter) {
    const betCards = document.querySelectorAll('.bet-card');
    
    betCards.forEach(card => {
        const cardText = card.textContent.toLowerCase();
        let shouldShow = true;
        
        switch(filter) {
            case 'my bets':
                shouldShow = cardText.includes('alex chen') || cardText.includes('your');
                break;
            case 'friends':
                shouldShow = cardText.includes('sophie') || cardText.includes('mike');
                break;
            case 'trending':
                shouldShow = cardText.includes('sophie') || cardText.includes('alex');
                break;
            default:
                shouldShow = true;
        }
        
        card.style.display = shouldShow ? 'block' : 'none';
        if (shouldShow) {
            card.style.animation = 'fadeIn 0.6s ease-out';
        }
    });
}

// New Bet Modal
function showNewBetModal() {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>Create New Bet</h2>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-body">
                <form id="newBetForm">
                    <div class="form-group">
                        <label for="betTitle">What's your commitment?</label>
                        <input type="text" id="betTitle" placeholder="e.g., Will I go to the gym 5 days this week?" required>
                    </div>
                    <div class="form-group">
                        <label for="betDescription">Describe your goal:</label>
                        <textarea id="betDescription" placeholder="Add more details about your commitment..." rows="3"></textarea>
                    </div>
                    <div class="form-group">
                        <label for="betCategory">Category:</label>
                        <select id="betCategory" required>
                            <option value="">Select a category</option>
                            <option value="fitness">Fitness</option>
                            <option value="health">Health</option>
                            <option value="learning">Learning</option>
                            <option value="productivity">Productivity</option>
                            <option value="personal">Personal</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="betDeadline">Deadline:</label>
                        <input type="date" id="betDeadline" required>
                    </div>
                    <div class="form-group">
                        <label for="betAmount">Initial bet amount ($):</label>
                        <input type="number" id="betAmount" placeholder="0" min="1" required>
                    </div>
                </form>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn-secondary modal-cancel">Cancel</button>
                <button type="submit" class="btn-primary" form="newBetForm">Create Bet</button>
            </div>
        </div>
    `;
    
    // Add modal styles
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
        animation: fadeIn 0.3s ease-out;
    `;
    
    const modalContent = modal.querySelector('.modal-content');
    modalContent.style.cssText = `
        background: white;
        border-radius: 20px;
        padding: 2rem;
        max-width: 500px;
        width: 90%;
        max-height: 90vh;
        overflow-y: auto;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        animation: slideInUp 0.3s ease-out;
    `;
    
    document.body.appendChild(modal);
    
    // Modal functionality
    const closeModal = () => {
        modal.style.animation = 'fadeOut 0.3s ease-out';
        setTimeout(() => {
            if (modal.parentNode) {
                modal.parentNode.removeChild(modal);
            }
        }, 300);
    };
    
    modal.querySelector('.modal-close').addEventListener('click', closeModal);
    modal.querySelector('.modal-cancel').addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
    
    // Form submission
    modal.querySelector('#newBetForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = {
            title: document.getElementById('betTitle').value,
            description: document.getElementById('betDescription').value,
            category: document.getElementById('betCategory').value,
            deadline: document.getElementById('betDeadline').value,
            amount: document.getElementById('betAmount').value
        };
        
        // Simulate creating bet
        showNotification('Creating your bet...', 'info');
        closeModal();
        
        setTimeout(() => {
            showNotification('✅ Your bet has been created and published to the feed!', 'success');
        }, 2000);
    });
}

// Add interactive effects
function addInteractiveEffects() {
    // Add hover effects to bet cards
    const betCards = document.querySelectorAll('.bet-card');
    betCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Add click effects to buttons
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });
    
    // Add ripple effect to cards
    betCards.forEach(card => {
        card.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(102, 126, 234, 0.1);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    @keyframes slideInUp {
        from {
            transform: translateY(50px);
            opacity: 0;
        }
        to {
            transform: translateY(0);
            opacity: 1;
        }
    }
    
    @keyframes fadeOut {
        from {
            opacity: 1;
        }
        to {
            opacity: 0;
        }
    }
    
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    
    .modal-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 1.5rem;
        padding-bottom: 1rem;
        border-bottom: 1px solid #eee;
    }
    
    .modal-close {
        background: none;
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
        color: #999;
        padding: 0;
        width: 30px;
        height: 30px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        transition: all 0.3s ease;
    }
    
    .modal-close:hover {
        background: #f5f5f5;
        color: #333;
    }
    
    .form-group {
        margin-bottom: 1.5rem;
    }
    
    .form-group label {
        display: block;
        margin-bottom: 0.5rem;
        font-weight: 600;
        color: #333;
    }
    
    .form-group input,
    .form-group textarea,
    .form-group select {
        width: 100%;
        padding: 0.75rem;
        border: 1px solid #ddd;
        border-radius: 8px;
        font-size: 1rem;
        transition: border-color 0.3s ease;
    }
    
    .form-group input:focus,
    .form-group textarea:focus,
    .form-group select:focus {
        outline: none;
        border-color: #667eea;
        box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }
    
    .modal-footer {
        display: flex;
        gap: 1rem;
        justify-content: flex-end;
        margin-top: 2rem;
        padding-top: 1rem;
        border-top: 1px solid #eee;
    }
    
    .btn-secondary {
        background: #f5f5f5;
        color: #666;
        border: none;
        padding: 0.75rem 1.5rem;
        border-radius: 25px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
    }
    
    .btn-secondary:hover {
        background: #eee;
        color: #333;
    }
`;
document.head.appendChild(style);
