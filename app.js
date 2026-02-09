// Håndverkere - Craftsmen Marketplace Demo
// United DigiArt Vision

// Sample data
const craftsmenDatabase = [
    {
        id: 1,
        name: "Lars Johansen",
        trade: "Carpenter (Tømrer)",
        rating: 4.9,
        reviews: 127,
        skills: ["Kitchen Cabinets", "Flooring", "Custom Furniture", "Decking"],
        availability: "Available now",
        location: "Oslo",
        hourlyRate: 650,
        avatar: "LJ"
    },
    {
        id: 2,
        name: "Erik Hansen",
        trade: "Electrician (Elektriker)",
        rating: 4.8,
        reviews: 95,
        skills: ["Residential Wiring", "Smart Home", "Solar Installation", "Lighting"],
        availability: "Available in 1 week",
        location: "Bergen",
        hourlyRate: 700,
        avatar: "EH"
    },
    {
        id: 3,
        name: "Anna Svensen",
        trade: "Plumber (Rørlegger)",
        rating: 5.0,
        reviews: 143,
        skills: ["Bathroom Renovation", "Heating Systems", "Pipe Installation", "Water Heaters"],
        availability: "Available now",
        location: "Oslo",
        hourlyRate: 680,
        avatar: "AS"
    },
    {
        id: 4,
        name: "Ole Nordstrom",
        trade: "Painter (Maler)",
        rating: 4.7,
        reviews: 78,
        skills: ["Interior Painting", "Exterior Painting", "Wallpapering", "Color Consultation"],
        availability: "Available in 2 weeks",
        location: "Trondheim",
        hourlyRate: 550,
        avatar: "ON"
    },
    {
        id: 5,
        name: "Kristian Berg",
        trade: "Mason (Murer)",
        rating: 4.9,
        reviews: 112,
        skills: ["Brickwork", "Stone Walls", "Fireplaces", "Foundations"],
        availability: "Available now",
        location: "Stavanger",
        hourlyRate: 720,
        avatar: "KB"
    },
    {
        id: 6,
        name: "Sofia Andersen",
        trade: "HVAC Technician",
        rating: 4.8,
        reviews: 89,
        skills: ["AC Installation", "Heating Systems", "Ventilation", "Energy Efficiency"],
        availability: "Available in 3 days",
        location: "Bergen",
        hourlyRate: 690,
        avatar: "SA"
    }
];

// Navigation
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.style.display = 'none';
    });
    
    // Show selected section
    const section = document.getElementById(sectionId);
    if (section) {
        section.style.display = 'block';
        
        // Update nav active state
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + sectionId) {
                link.classList.add('active');
            }
        });

        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// Initialize navigation
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const sectionId = link.getAttribute('href').substring(1);
        showSection(sectionId);
    });
});

// Search Craftsmen
function searchCraftsmen() {
    const trade = document.getElementById('tradeSearch').value.toLowerCase();
    const location = document.getElementById('locationSearch').value.toLowerCase();

    let results = craftsmenDatabase;

    if (trade) {
        results = results.filter(c => 
            c.trade.toLowerCase().includes(trade) || 
            c.skills.some(s => s.toLowerCase().includes(trade))
        );
    }

    if (location) {
        results = results.filter(c => c.location.toLowerCase().includes(location));
    }

    displayCraftsmen(results);
    showSection('craftsmen');
}

// Display Craftsmen
function displayCraftsmen(craftsmen) {
    const container = document.getElementById('craftsmenResults');
    
    if (craftsmen.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--gray-600); font-size: 1.125rem;">No craftsmen found. Try different search terms.</p>';
        return;
    }

    container.innerHTML = craftsmen.map(c => `
        <div class="craftsman-card">
            <div class="craftsman-header">
                <div class="craftsman-avatar">${c.avatar}</div>
                <div class="craftsman-info">
                    <h3>${c.name}</h3>
                    <div class="craftsman-trade">${c.trade}</div>
                </div>
            </div>
            
            <div class="rating">
                <span class="stars">★★★★★</span>
                <span>${c.rating}</span>
                <span class="rating-count">(${c.reviews} reviews)</span>
            </div>

            <div class="skills">
                ${c.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
            </div>

            <div class="availability">
                <span>⏰</span> ${c.availability}
            </div>

            <div class="location">
                <span>📍</span> ${c.location}
            </div>

            <div style="font-weight: 600; color: var(--deep-blue); margin-bottom: 1rem;">
                ${c.hourlyRate} NOK/hour
            </div>

            <button onclick="bookCraftsman(${c.id})" class="btn btn-primary" style="width: 100%;">
                Book Consultation
            </button>
        </div>
    `).join('');
}

// AI Project Wizard
function analyzeProject() {
    const description = document.getElementById('projectDescription').value.trim();
    
    if (!description) {
        alert('Please describe your project first!');
        return;
    }

    // Simulate AI analysis
    const analysisContent = document.getElementById('analysisContent');
    const wizardResults = document.getElementById('wizardResults');

    // Show loading state
    analysisContent.innerHTML = '<p style="text-align: center; padding: 2rem;">🤖 Analyzing your project with AI...</p>';
    wizardResults.style.display = 'block';

    // Simulate API call delay
    setTimeout(() => {
        const analysis = generateProjectAnalysis(description);
        displayAnalysis(analysis);
    }, 1500);
}

function generateProjectAnalysis(description) {
    // Simple keyword-based analysis (in production, this would use real AI)
    const keywords = description.toLowerCase();
    const trades = [];
    const tasks = [];
    let estimatedCost = 0;
    let timeline = '';

    // Detect trades needed
    if (keywords.includes('kitchen') || keywords.includes('cabinet')) {
        trades.push({ name: 'Carpenter (Tømrer)', reason: 'For cabinet installation and woodwork' });
        tasks.push('Custom cabinet installation');
        estimatedCost += 50000;
    }

    if (keywords.includes('electric') || keywords.includes('light') || keywords.includes('wiring')) {
        trades.push({ name: 'Electrician (Elektriker)', reason: 'For electrical work and lighting' });
        tasks.push('Electrical wiring and fixtures');
        estimatedCost += 35000;
    }

    if (keywords.includes('plumb') || keywords.includes('water') || keywords.includes('bathroom') || keywords.includes('sink')) {
        trades.push({ name: 'Plumber (Rørlegger)', reason: 'For plumbing and water systems' });
        tasks.push('Plumbing installation');
        estimatedCost += 40000;
    }

    if (keywords.includes('paint') || keywords.includes('wall') || keywords.includes('color')) {
        trades.push({ name: 'Painter (Maler)', reason: 'For painting and finishing' });
        tasks.push('Interior painting and finishing');
        estimatedCost += 25000;
    }

    if (keywords.includes('tile') || keywords.includes('brick') || keywords.includes('stone')) {
        trades.push({ name: 'Mason (Murer)', reason: 'For masonry work' });
        tasks.push('Tile or stone work');
        estimatedCost += 45000;
    }

    // Default if nothing specific detected
    if (trades.length === 0) {
        trades.push({ name: 'General Contractor', reason: 'For project coordination' });
        estimatedCost = 75000;
    }

    // Calculate timeline
    const weeks = Math.ceil(trades.length * 1.5);
    timeline = `${weeks}-${weeks + 2} weeks`;

    return {
        trades,
        tasks,
        estimatedCost,
        timeline,
        projectType: detectProjectType(keywords)
    };
}

function detectProjectType(keywords) {
    if (keywords.includes('kitchen')) return 'Kitchen Renovation';
    if (keywords.includes('bathroom')) return 'Bathroom Renovation';
    if (keywords.includes('renovation') || keywords.includes('remodel')) return 'Home Renovation';
    if (keywords.includes('build') || keywords.includes('construct')) return 'Construction Project';
    return 'Custom Project';
}

function displayAnalysis(analysis) {
    const analysisContent = document.getElementById('analysisContent');
    
    analysisContent.innerHTML = `
        <div class="analysis-section">
            <h4>📋 Project Type</h4>
            <p><strong>${analysis.projectType}</strong></p>
        </div>

        <div class="analysis-section">
            <h4>👷 Trades Required</h4>
            <ul class="trades-list">
                ${analysis.trades.map(t => `
                    <li>
                        <strong>${t.name}</strong><br>
                        <span style="color: var(--gray-600); font-size: 0.875rem;">${t.reason}</span>
                    </li>
                `).join('')}
            </ul>
        </div>

        <div class="analysis-section">
            <h4>💰 Estimated Cost</h4>
            <div class="cost-estimate">
                <div class="amount">${analysis.estimatedCost.toLocaleString('no-NO')} - ${(analysis.estimatedCost * 1.3).toLocaleString('no-NO')} NOK</div>
                <p style="margin-top: 0.5rem; color: var(--gray-600);">Based on average market rates in Norway</p>
            </div>
        </div>

        <div class="analysis-section">
            <h4>⏱️ Estimated Timeline</h4>
            <ul class="timeline-list">
                <li><strong>Planning & Permits:</strong> 1-2 weeks</li>
                <li><strong>Construction:</strong> ${analysis.timeline}</li>
                <li><strong>Final Inspection:</strong> 3-5 days</li>
            </ul>
        </div>
    `;
}

function findMatchingCraftsmen() {
    // Get all unique trades from analysis
    const analysisText = document.getElementById('analysisContent').innerText.toLowerCase();
    const matchingCraftsmen = craftsmenDatabase.filter(c => 
        analysisText.includes(c.trade.toLowerCase().split('(')[0].trim().toLowerCase())
    );

    displayCraftsmen(matchingCraftsmen);
    showSection('craftsmen');
}

// Post Job
function postJob() {
    const title = document.getElementById('jobTitle').value.trim();
    const trade = document.getElementById('jobTrade').value;
    const location = document.getElementById('jobLocation').value.trim();
    const description = document.getElementById('jobDescription').value.trim();
    const budget = document.getElementById('jobBudget').value.trim();
    const timeline = document.getElementById('jobTimeline').value.trim();

    if (!title || !trade || !location || !description) {
        alert('Please fill in all required fields!');
        return;
    }

    // Hide form, show success
    document.querySelector('.job-form').style.display = 'none';
    document.getElementById('jobPosted').style.display = 'block';

    // Find matching craftsmen
    setTimeout(() => {
        const matches = craftsmenDatabase.filter(c => 
            c.trade.toLowerCase().includes(trade) ||
            c.location.toLowerCase().includes(location.toLowerCase())
        );

        const matchedContainer = document.getElementById('matchedCraftsmen');
        matchedContainer.innerHTML = `
            <h3 style="color: var(--deep-blue); margin: 2rem 0 1rem;">Matched Craftsmen (${matches.length})</h3>
            <div class="craftsmen-grid">
                ${matches.map(c => `
                    <div class="craftsman-card">
                        <div class="craftsman-header">
                            <div class="craftsman-avatar">${c.avatar}</div>
                            <div class="craftsman-info">
                                <h3>${c.name}</h3>
                                <div class="craftsman-trade">${c.trade}</div>
                            </div>
                        </div>
                        <div class="rating">
                            <span class="stars">★★★★★</span>
                            <span>${c.rating}</span>
                            <span class="rating-count">(${c.reviews} reviews)</span>
                        </div>
                        <div class="skills">
                            ${c.skills.slice(0, 3).map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                        </div>
                        <div class="availability">
                            <span>⏰</span> ${c.availability}
                        </div>
                        <button onclick="bookCraftsman(${c.id})" class="btn btn-primary" style="width: 100%; margin-top: 1rem;">
                            Contact ${c.name.split(' ')[0]}
                        </button>
                    </div>
                `).join('')}
            </div>
        `;
    }, 1000);
}

// Booking
function bookCraftsman(craftsmanId) {
    const craftsman = craftsmenDatabase.find(c => c.id === craftsmanId);
    
    if (!craftsman) return;

    const modal = document.getElementById('bookingModal');
    const content = document.getElementById('bookingContent');

    content.innerHTML = `
        <div style="text-align: center; margin-bottom: 1.5rem;">
            <div class="craftsman-avatar" style="margin: 0 auto 1rem; width: 80px; height: 80px; font-size: 2rem;">
                ${craftsman.avatar}
            </div>
            <h3 style="color: var(--deep-blue);">${craftsman.name}</h3>
            <p style="color: var(--gray-600);">${craftsman.trade}</p>
            <div class="rating" style="justify-content: center;">
                <span class="stars">★★★★★</span>
                <span>${craftsman.rating}</span>
            </div>
        </div>

        <div class="booking-form">
            <div class="form-group">
                <label>Your Name</label>
                <input type="text" id="bookingName" placeholder="Enter your name">
            </div>

            <div class="form-group">
                <label>Email</label>
                <input type="email" id="bookingEmail" placeholder="your.email@example.com">
            </div>

            <div class="form-group">
                <label>Phone</label>
                <input type="tel" id="bookingPhone" placeholder="+47 123 45 678">
            </div>

            <div class="form-group">
                <label>Preferred Date</label>
                <input type="date" id="bookingDate">
            </div>

            <div class="form-group">
                <label>Message</label>
                <textarea id="bookingMessage" rows="4" placeholder="Tell ${craftsman.name.split(' ')[0]} about your project..."></textarea>
            </div>

            <button onclick="submitBooking(${craftsmanId})" class="btn btn-primary" style="width: 100%;">
                Send Consultation Request
            </button>
        </div>
    `;

    modal.style.display = 'flex';
}

function closeBooking() {
    document.getElementById('bookingModal').style.display = 'none';
}

function submitBooking(craftsmanId) {
    const name = document.getElementById('bookingName').value.trim();
    const email = document.getElementById('bookingEmail').value.trim();
    
    if (!name || !email) {
        alert('Please fill in your name and email!');
        return;
    }

    const craftsman = craftsmenDatabase.find(c => c.id === craftsmanId);
    
    alert(`✅ Booking request sent to ${craftsman.name}!\n\nThey will contact you within 24 hours to discuss your project.`);
    closeBooking();
}

// Close modal on outside click
window.onclick = function(event) {
    const modal = document.getElementById('bookingModal');
    if (event.target === modal) {
        closeBooking();
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Show all craftsmen by default if visiting craftsmen section
    if (window.location.hash === '#craftsmen') {
        displayCraftsmen(craftsmenDatabase);
    }
});
