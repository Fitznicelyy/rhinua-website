// Navigation functionality
function showSection(sectionName) {
    // Hide all sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.classList.remove('active');
    });

    // Show selected section
    const targetSection = document.getElementById(sectionName);
    if (targetSection) {
        targetSection.classList.add('active');
    }

    // Update navbar active state visual feedback
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.style.color = '#1f2937';
        link.style.fontWeight = '500';
    });

    // Highlight current section link
    const currentLink = document.querySelector(`[onclick="showSection('${sectionName}')"]`);
    if (currentLink && currentLink !== document.querySelector('.logo')) {
        currentLink.style.color = '#3b82f6';
        currentLink.style.fontWeight = '600';
    }

    // Smooth scroll to top when switching sections
    if (sectionName !== 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// App Store download functionality
function downloadApp() {
    // Replace this URL with your actual App Store link when available
    // For now, show an informative alert
    alert('🚀 App Store link coming soon!\n\nRhinua will be available for download once it\'s approved by Apple. Check back soon to start your custom nasal dilator journey!');
    
    // When ready, replace the alert with:
    // window.open('https://apps.apple.com/app/rhinua/idYOUR_APP_ID', '_blank');
}

// Enhanced navbar background on scroll
function updateNavbarOnScroll() {
    const navbar = document.querySelector('.navbar');
    const scrollY = window.scrollY;
    
    if (scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.borderBottom = '1px solid rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.1)';
        navbar.style.borderBottom = '1px solid rgba(255, 255, 255, 0.2)';
    }
}

// Add smooth scrolling behavior for better UX
function initializeSmoothScrolling() {
    // Add smooth scrolling to all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Add loading animation to download button
function enhanceDownloadButton() {
    const downloadButton = document.querySelector('.download-button');
    if (downloadButton) {
        downloadButton.addEventListener('click', function(e) {
            // Add click animation
            this.style.transform = 'translateY(-2px) scale(0.98)';
            setTimeout(() => {
                this.style.transform = 'translateY(-2px) scale(1)';
            }, 150);
        });
    }
}

// Add hover effects to process steps
function enhanceProcessSteps() {
    const processSteps = document.querySelectorAll('.process-step');
    processSteps.forEach(step => {
        step.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.transition = 'transform 0.3s ease';
            
            const stepNumber = this.querySelector('.step-number');
            if (stepNumber) {
                stepNumber.style.background = 'rgba(59, 130, 246, 0.8)';
                stepNumber.style.transform = 'scale(1.1)';
            }
        });
        
        step.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            
            const stepNumber = this.querySelector('.step-number');
            if (stepNumber) {
                stepNumber.style.background = 'rgba(59, 130, 246, 0.6)';
                stepNumber.style.transform = 'scale(1)';
            }
        });
    });
}

// Initialize all functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize smooth scrolling
    initializeSmoothScrolling();
    
    // Enhance download button
    enhanceDownloadButton();
    
    // Enhance process steps
    enhanceProcessSteps();
    
    // Add scroll event listener
    window.addEventListener('scroll', updateNavbarOnScroll);
    
    // Add keyboard navigation for accessibility
    document.addEventListener('keydown', function(e) {
        // Press 'h' to go home, 'p' for privacy, 't' for terms
        if (e.altKey) {
            switch(e.key.toLowerCase()) {
                case 'h':
                    showSection('home');
                    break;
                case 'p':
                    showSection('privacy');
                    break;
                case 't':
                    showSection('terms');
                    break;
            }
        }
    });
    
    console.log('🦽 Rhinua website loaded successfully!');
});

// Add some Easter eggs for developers
function showEasterEgg() {
    console.log(`
    ╔══════════════════════════════════════╗
    ║            🦽 RHINUA 🦽               ║
    ║      Breathing, engineered for you    ║
    ║                                      ║
    ║  Thanks for checking the console!    ║
    ║  The future of breathing is here.    ║
    ╚══════════════════════════════════════╝
    `);
}

// Show easter egg after page loads
setTimeout(showEasterEgg, 1000);