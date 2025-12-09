// Data for BLACKPINK collection (Array of Objects)
const blackpinkCollection = [
    {
        id: 1,
        title: "THE ALBUM",
        type: "album",
        releaseDate: "2020-10-02",
        description: "BLACKPINK's first full-length studio album featuring collaborations with Selena Gomez and Cardi B.",
        tracks: 8,
        highlightTrack: "Lovesick Girls",
        image: "images/thealbum.jpg"
    },
    {
        id: 2,
        title: "BORN PINK",
        type: "album",
        releaseDate: "2022-09-16",
        description: "Second studio album with the global hit 'Pink Venom' and the title track 'Shut Down'.",
        tracks: 8,
        highlightTrack: "Shut Down",
        image: "images/bornpink.jpg"
    },
    {
        id: 3,
        title: "SQUARE UP",
        type: "album",
        releaseDate: "2018-06-15",
        description: "EP that includes the massive hit 'DDU-DU DDU-DU' which broke multiple YouTube records.",
        tracks: 4,
        highlightTrack: "DDU-DU DDU-DU",
        image: "images/squareup.jpg"
    },
    {
        id: 4,
        title: "KILL THIS LOVE",
        type: "album",
        releaseDate: "2019-04-05",
        description: "EP featuring the powerful title track 'Kill This Love' with its iconic trumpet intro.",
        tracks: 5,
        highlightTrack: "Kill This Love",
        image: "images/killthislove.jpg"
    },
    {
        id: 5,
        title: "How You Like That",
        type: "single",
        releaseDate: "2020-06-26",
        description: "Pre-release single for 'THE ALBUM' that broke YouTube premiere records with 1.65 million concurrent viewers.",
        tracks: 1,
        highlightTrack: "How You Like That",
        image: "images/howyoulikethat.jpg"
    },
    {
        id: 6,
        title: "Ice Cream",
        type: "single",
        releaseDate: "2020-08-28",
        description: "Collaboration with Selena Gomez, a bright summer pop track with catchy lyrics.",
        tracks: 1,
        highlightTrack: "Ice Cream (with Selena Gomez)",
        image: "images/icecream.jpg"
    },
    {
        id: 7,
        title: "Pink Venom",
        type: "single",
        releaseDate: "2022-08-19",
        description: "Pre-release single for 'BORN PINK' featuring traditional Korean instruments in a hip-hop track.",
        tracks: 1,
        highlightTrack: "Pink Venom",
        image: "images/pinkvenom.jpg"
    },
    {
        id: 8,
        title: "DDU-DU DDU-DU",
        type: "mv",
        releaseDate: "2018-06-15",
        description: "Music video that became the most viewed K-pop group video on YouTube in 24 hours at release.",
        views: "1.9B+",
        record: "Most viewed K-pop MV on YouTube",
        image: "images/ddu.jpg"
    },
    {
        id: 9,
        title: "Kill This Love",
        type: "mv",
        releaseDate: "2019-04-05",
        description: "Music video that set the record for most views in 24 hours for any video at that time.",
        views: "1.7B+",
        record: "56.7M views in 24 hours",
        image: "images/killthislove.jpg"
    },
    {
        id: 10,
        title: "How You Like That",
        type: "mv",
        releaseDate: "2020-06-26",
        description: "Music video that broke the record for most views in 24 hours for a music video.",
        views: "1.2B+",
        record: "86.3M views in 24 hours",
        image: "images/howyoulikethat.jpg"
    }
];

// DOM Elements
const darkModeToggle = document.getElementById('darkModeToggle');
const collectionGrid = document.getElementById('collectionGrid');
const sortDateBtn = document.getElementById('sortDateBtn');
const sortTitleBtn = document.getElementById('sortTitleBtn');
const filterAlbumBtn = document.getElementById('filterAlbumBtn');
const filterSingleBtn = document.getElementById('filterSingleBtn');
const showAllBtn = document.getElementById('showAllBtn');
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

// Dark Mode Toggle
if (darkModeToggle) {
    darkModeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        
        // Update button text and icon
        const icon = darkModeToggle.querySelector('i');
        if (document.body.classList.contains('dark-mode')) {
            icon.className = 'fas fa-sun';
            darkModeToggle.innerHTML = '<i class="fas fa-sun"></i> Light Mode';
        } else {
            icon.className = 'fas fa-moon';
            darkModeToggle.innerHTML = '<i class="fas fa-moon"></i> Dark Mode';
        }
        
        // Save preference to localStorage
        localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
    });
    
    // Check for saved dark mode preference
    if (localStorage.getItem('darkMode') === 'true') {
        document.body.classList.add('dark-mode');
        darkModeToggle.innerHTML = '<i class="fas fa-sun"></i> Light Mode';
    }
}

// Function to render collection items
function renderCollection(items) {
    if (!collectionGrid) return;
    
    // Clear the grid
    collectionGrid.innerHTML = '';
    
    // If no items to display
    if (items.length === 0) {
        collectionGrid.innerHTML = '<p class="loading">No items found. Try a different filter.</p>';
        return;
    }
    
    // Loop through items array and create HTML elements
    items.forEach(item => {
        const itemElement = document.createElement('div');
        itemElement.className = 'collection-item';
        itemElement.dataset.id = item.id;
        itemElement.dataset.type = item.type;
        
        // Different content based on item type
        let statsHTML = '';
        if (item.type === 'mv') {
            statsHTML = `
                <div class="item-stats">
                    <span><i class="fas fa-eye"></i> ${item.views}</span>
                    <span><i class="fas fa-trophy"></i> ${item.record}</span>
                </div>
            `;
        } else {
            statsHTML = `
                <div class="item-stats">
                    <span><i class="fas fa-music"></i> ${item.tracks} track${item.tracks > 1 ? 's' : ''}</span>
                    <span><i class="fas fa-star"></i> ${item.highlightTrack}</span>
                </div>
            `;
        }

         // Check if image is an emoji or a file path
        const imageContent = item.image.startsWith('images/') 
            ? `<img src="${item.image}" alt="${item.title}">`
            : `<div class="emoji-placeholder">${item.image}</div>`;
            
        itemElement.innerHTML = `
            <div class="item-image">
                ${imageContent}
            </div>
            <div class="item-content">
                <span class="item-type ${item.type}">${item.type.toUpperCase()}</span>
                <h3 class="item-title">${item.title}</h3>
                <p class="item-date"><i class="far fa-calendar"></i> Released: ${formatDate(item.releaseDate)}</p>
                <p class="item-desc">${item.description}</p>
                ${statsHTML}
            </div>
        `;
        
        collectionGrid.appendChild(itemElement);
    });
}

// Format date to be more readable
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Sort and filter functions
let currentItems = [...blackpinkCollection];

function sortByDate() {
    currentItems.sort((a, b) => new Date(b.releaseDate) - new Date(a.releaseDate));
    renderCollection(currentItems);
}

function sortByTitle() {
    currentItems.sort((a, b) => a.title.localeCompare(b.title));
    renderCollection(currentItems);
}

function filterByType(type) {
    currentItems = blackpinkCollection.filter(item => item.type === type);
    renderCollection(currentItems);
}

function showAll() {
    currentItems = [...blackpinkCollection];
    renderCollection(currentItems);
}

// Event listeners for collection page buttons
if (sortDateBtn) {
    sortDateBtn.addEventListener('click', sortByDate);
}

if (sortTitleBtn) {
    sortTitleBtn.addEventListener('click', sortByTitle);
}

if (filterAlbumBtn) {
    filterAlbumBtn.addEventListener('click', () => filterByType('album'));
}

if (filterSingleBtn) {
    filterSingleBtn.addEventListener('click', () => filterByType('single'));
}

if (showAllBtn) {
    showAllBtn.addEventListener('click', showAll);
}

// Form submission handler
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const bias = document.getElementById('bias').value;
        const message = document.getElementById('message').value;
        const newsletter = document.getElementById('newsletter').checked;
        
        // Simple validation
        if (!name || !email) {
            showFormMessage('Please fill in all required fields.', 'error');
            return;
        }
        
        // In a real application, you would send this data to a server
        // For this demo, we'll just show a success message
        const biasText = bias ? `Your bias: ${document.getElementById('bias').options[document.getElementById('bias').selectedIndex].text}` : 'No bias selected';
        const newsletterText = newsletter ? 'Subscribed to newsletter' : 'Not subscribed to newsletter';
        
        console.log('Form submitted:', { name, email, bias, message, newsletter });
        
        showFormMessage(`Thank you, ${name}! Welcome to the BLINK community! ${biasText}. ${newsletterText}.`, 'success');
        
        // Reset form after 3 seconds
        setTimeout(() => {
            contactForm.reset();
            formMessage.style.display = 'none';
        }, 5000);
    });
}

// Show form message
function showFormMessage(text, type) {
    formMessage.textContent = text;
    formMessage.className = `form-message ${type}`;
    formMessage.style.display = 'block';
    
    // Scroll to message
    formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Render collection on collection page
    if (collectionGrid) {
        renderCollection(blackpinkCollection);
    }
    
    // Set current year in footer if needed
    const yearElements = document.querySelectorAll('.current-year');
    if (yearElements.length > 0) {
        const currentYear = new Date().getFullYear();
        yearElements.forEach(el => {
            el.textContent = currentYear;
        });
    }
    
    // Add animation to collection items on page load
    if (collectionGrid) {
        setTimeout(() => {
            const items = document.querySelectorAll('.collection-item');
            items.forEach((item, index) => {
                item.style.opacity = '0';
                item.style.transform = 'translateY(20px)';
                
                setTimeout(() => {
                    item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                    item.style.opacity = '1';
                    item.style.transform = 'translateY(0)';
                }, index * 100);
            });
        }, 300);
    }
});