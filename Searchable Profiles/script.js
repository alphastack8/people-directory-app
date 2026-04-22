// ===================================
// PEOPLE DATA - Array of Person Objects
// ===================================
const peopleData = [
    {
        id: 1,
        name: "Sarah Johnson",
        role: "Product Designer",
        description: "Creative designer with 8+ years of experience in UI/UX design. Passionate about user-centered design.",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop"
    },
    {
        id: 2,
        name: "Michael Chen",
        role: "Senior Developer",
        description: "Full-stack engineer specializing in React and Node.js. Coffee enthusiast and open-source contributor.",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
    },
    {
        id: 3,
        name: "Emily Rodriguez",
        role: "Data Scientist",
        description: "Machine learning expert focused on predictive analytics. Published researcher in AI/ML field.",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop"
    },
    {
        id: 4,
        name: "David Thompson",
        role: "Marketing Manager",
        description: "Digital marketing strategist with proven track record. Expertise in brand development and growth.",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop"
    },
    {
        id: 5,
        name: "Jessica Lee",
        role: "UX Researcher",
        description: "Behavioral scientist studying user interactions. Advocate for accessible and inclusive design.",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
    },
    {
        id: 6,
        name: "James Wilson",
        role: "DevOps Engineer",
        description: "Cloud infrastructure specialist with AWS expertise. Passionate about automation and scalability.",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop"
    },
    {
        id: 7,
        name: "Amanda Martinez",
        role: "Content Creator",
        description: "Digital content strategist and storyteller. Expertise in video production and social media.",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop"
    },
    {
        id: 8,
        name: "Christopher Park",
        role: "Business Analyst",
        description: "Strategic business consultant with focus on digital transformation. 12+ years in the industry.",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
    },
    {
        id: 9,
        name: "Rachel Green",
        role: "Frontend Developer",
        description: "JavaScript specialist building modern web applications. Advocate for clean code practices.",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop"
    },
    {
        id: 10,
        name: "Kevin Brown",
        role: "Project Manager",
        description: "Agile project management expert. Successfully led 20+ complex projects to completion.",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop"
    },
    {
        id: 11,
        name: "Lisa Anderson",
        role: "Graphic Designer",
        description: "Award-winning designer with expertise in branding. Specializing in print and digital design.",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop"
    },
    {
        id: 12,
        name: "Robert Taylor",
        role: "Backend Developer",
        description: "Python and Java developer. Expertise in microservices and system architecture.",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
    },
    {
        id: 13,
        name: "Nicole White",
        role: "HR Specialist",
        description: "Talent acquisition expert and organizational development specialist. Building great teams.",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop"
    },
    {
        id: 14,
        name: "Mark Johnson",
        role: "Sales Manager",
        description: "Sales executive with track record of exceeding targets. Expert in B2B and B2C sales.",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop"
    },
    {
        id: 15,
        name: "Jennifer Black",
        role: "Security Engineer",
        description: "Cybersecurity specialist focused on threat detection and prevention. Certified in multiple security frameworks.",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop"
    },
    {
        id: 16,
        name: "Daniel Lee",
        role: "Mobile Developer",
        description: "React Native expert creating cross-platform applications. 6+ years in mobile development.",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
    },
    {
        id: 17,
        name: "Ashley Miller",
        role: "QA Engineer",
        description: "Quality assurance specialist with automation testing expertise. Ensuring product excellence.",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop"
    },
    {
        id: 18,
        name: "Brandon Davis",
        role: "SEO Specialist",
        description: "Search engine optimization expert. Helped clients improve rankings and organic traffic.",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop"
    },
    {
        id: 19,
        name: "Victoria Harris",
        role: "Architect",
        description: "Software architecture expert designing scalable systems. Microservices and cloud-native specialist.",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop"
    },
    {
        id: 20,
        name: "Nathan Garcia",
        role: "Finance Analyst",
        description: "Financial analyst with expertise in data analysis and financial planning. CFA charterholder.",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
    },
    {
        id: 21,
        name: "Sophie Turner",
        role: "Product Manager",
        description: "Product strategy expert leading cross-functional teams. Focus on user-centric product development.",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop"
    }
];

// ===================================
// DOM ELEMENTS
// ===================================
const searchInput = document.getElementById('searchInput');
const cardsContainer = document.getElementById('cardsContainer');
const noResults = document.getElementById('noResults');
const resultCount = document.getElementById('resultCount');

// ===================================
// INITIALIZE APP
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    renderCards(peopleData);
    setupSearch();
});

// ===================================
// RENDER CARDS DYNAMICALLY
// ===================================
/**
 * Renders person cards to the DOM
 * @param {Array} data - Array of person objects to render
 */
function renderCards(data) {
    // Clear existing cards
    cardsContainer.innerHTML = '';

    // Check if there are any people to display
    if (data.length === 0) {
        noResults.style.display = 'block';
        resultCount.textContent = '';
        return;
    }

    // Hide no results message
    noResults.style.display = 'none';

    // Update result count
    resultCount.textContent = `Found ${data.length} ${data.length === 1 ? 'person' : 'people'}`;

    // Create and append card elements
    data.forEach((person) => {
        const card = createPersonCard(person);
        cardsContainer.appendChild(card);
    });
}

/**
 * Creates a person card element
 * @param {Object} person - Person object with id, name, role, description, image
 * @returns {HTMLElement} - Card element
 */
function createPersonCard(person) {
    const card = document.createElement('div');
    card.className = 'person-card';
    card.setAttribute('data-person-id', person.id);

    card.innerHTML = `
        <img src="${person.image}" alt="${person.name}" class="card-image" />
        <div class="card-content">
            <h3 class="card-name">${person.name}</h3>
            <p class="card-role">${person.role}</p>
            <p class="card-description">${person.description}</p>
            <div class="card-footer">
                <button class="card-btn btn-primary" onclick="handleConnect('${person.name}')">Connect</button>
                <button class="card-btn btn-secondary" onclick="handleMessage('${person.name}')">Message</button>
            </div>
        </div>
    `;

    return card;
}

// ===================================
// SEARCH & FILTER FUNCTIONALITY
// ===================================
/**
 * Sets up search input event listener
 */
function setupSearch() {
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase().trim();

        if (searchTerm === '') {
            // Show all people if search is empty
            renderCards(peopleData);
            return;
        }

        // Filter people based on search term
        const filteredPeople = filterPeople(searchTerm);
        renderCards(filteredPeople);
    });
}

/**
 * Filters people by name (case-insensitive)
 * @param {string} searchTerm - The search term to filter by
 * @returns {Array} - Filtered array of people
 */
function filterPeople(searchTerm) {
    return peopleData.filter((person) => {
        const fullName = person.name.toLowerCase();
        const role = person.role.toLowerCase();
        const description = person.description.toLowerCase();

        // Search in name, role, and description
        return (
            fullName.includes(searchTerm) ||
            role.includes(searchTerm) ||
            description.includes(searchTerm)
        );
    });
}

// ===================================
// ACTION HANDLERS
// ===================================
/**
 * Handles connect button click
 * @param {string} name - Person's name
 */
function handleConnect(name) {
    showNotification(`Connection request sent to ${name}! 🤝`);
}

/**
 * Handles message button click
 * @param {string} name - Person's name
 */
function handleMessage(name) {
    showNotification(`Message window opened for ${name}! 💬`);
}

/**
 * Shows a temporary notification
 * @param {string} message - Message to display
 */
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        background-color: var(--primary-color);
        color: white;
        padding: 1.25rem 1.75rem;
        border-radius: 8px;
        box-shadow: var(--shadow-lg);
        font-size: 0.95rem;
        z-index: 1000;
        animation: slideInUp 0.3s ease-out;
    `;

    // Add animation keyframes if not already in stylesheet
    if (!document.querySelector('style[data-notification]')) {
        const style = document.createElement('style');
        style.setAttribute('data-notification', 'true');
        style.textContent = `
            @keyframes slideInUp {
                from {
                    opacity: 0;
                    transform: translateY(20px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            @keyframes slideOutDown {
                from {
                    opacity: 1;
                    transform: translateY(0);
                }
                to {
                    opacity: 0;
                    transform: translateY(20px);
                }
            }
        `;
        document.head.appendChild(style);
    }

    notification.textContent = message;
    document.body.appendChild(notification);

    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutDown 0.3s ease-out forwards';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// ===================================
// UTILITY FUNCTIONS
// ===================================
/**
 * Highlights matching text in cards (optional enhancement)
 * @param {string} text - Text to search in
 * @param {string} searchTerm - Search term to highlight
 * @returns {string} - Text with highlighted matches
 */
function highlightText(text, searchTerm) {
    if (!searchTerm) return text;
    const regex = new RegExp(`(${searchTerm})`, 'gi');
    return text.replace(regex, '<mark>$1</mark>');
}

// ===================================
// KEYBOARD ACCESSIBILITY
// ===================================
document.addEventListener('keydown', (e) => {
    // Close notification on Escape
    if (e.key === 'Escape') {
        const notifications = document.querySelectorAll('[style*="position: fixed"]');
        notifications.forEach((n) => n.remove());
    }

    // Focus search input on Ctrl+K or Cmd+K
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        searchInput.focus();
    }
});