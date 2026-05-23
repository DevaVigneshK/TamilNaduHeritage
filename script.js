// TAMIL NADU HERITAGE - INTERACTIVE LOGIC

// 1. THIRUKKURAL DATABASE
const thirukkuralList = [
    {
        number: 1,
        tamil: "அகர முதல எழுத்தெல்லாம் ஆதி\nபகவன் முதற்றே உலகு.",
        transliteration: "Akara Muthala Ezhuthellam Aathi\nBhagavan Muthatre Ulagu.",
        translation: "As the letter 'A' is the first of all letters, so the eternal God is the first in the universe.",
        explanation: "Every language starts with the sound of the letter 'A'. Similarly, the entire creation starts with the Supreme Lord."
    },
    {
        number: 391,
        tamil: "கற்க கசடறக் கற்பவை கற்றபின்\nநிற்க அதற்குத் தக.",
        transliteration: "Karka Kasadara Karpavai Katrapin\nNitka Atharkuth Thaka.",
        translation: "Let a person learn thoroughly whatever they may learn, and conduct their life accordingly.",
        explanation: "Acquire knowledge that is pure and flawless, and let your character and actions be guided by that knowledge."
    },
    {
        number: 78,
        tamil: "அன்பிலார் எல்லாந் தமக்குரியர் அன்புடையார்\nஎன்பு முரியர் பிறர்க்கு.",
        transliteration: "Anbilaar Ellaam Thamakkuriyar Anbudaiyaar\nEnbum Uriyar Pirarkku.",
        translation: "Those who lack love keep all to themselves; those filled with love give even their bones to others.",
        explanation: "Selfish people keep everything for their own benefit, while loving hearts are ready to offer everything, even their life, to help others."
    },
    {
        number: 291,
        tamil: "வாய்மை எனப்படுவது யாதெனின் யாதொன்றும்\nதீமை இலாத சொலல்.",
        transliteration: "Vaaimai Enappaduvathu Yaathenin Yaathonrum\nTheemai Ilaatha Solal.",
        translation: "Truthfulness is the speaking of words which are completely free from even the least degree of harm.",
        explanation: "To speak the truth is not just speaking facts, but speaking words that bring benefit and cause no harm to any living creature."
    },
    {
        number: 311,
        tamil: "சிறப்பீனும் செல்வமும் ஈனும் அறத்தினூங்கு\nஆக்கம் எவனோ உயிர்க்கு.",
        transliteration: "Sirappeenum Selvamum Eenum Araththinoongu\nAakkam Evano Uyirkku.",
        translation: "Virtue yields both high honor and vast wealth; what greater source of happiness is there in life?",
        explanation: "Righteous conduct yields high honor and prosperity. There is no greater source of true goodness and success in human life."
    },
    {
        number: 97,
        tamil: "பணிவுடையன் இன்சொலன் ஆதல் ஒருவற்கு\nஅணியல்ல மற்றுப் பிற.",
        transliteration: "Panivudaiyan Insolan Aathal Oruvarku\nAniyalla Matrup Pira.",
        translation: "Humility and pleasant words are the only true ornaments; all other decorations are not ornaments.",
        explanation: "To be humble and to speak kind words are the most beautiful ornaments a person can wear; external decorations hold no real value."
    }
];

// 2. FOOD CATEGORY DATABASE
const foodData = {
    breakfast: {
        title: "Steamed & Healthy Breakfast",
        tamilTitle: "தமிழர் காலை உணவு",
        desc: "Idli, dosa, ven pongal, appam, and crunchy medu vada are the celebrated cornerstones of Tamil breakfast. Naturally fermented, highly nutritious, and steamed to perfection, these foods are light on the stomach and globally recognized for their digestive benefits. Traditionally served hot with a variety of fresh coconut and spicy tomato chutneys alongside flavorful lentil sambar.",
        image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?q=80&w=800&auto=format&fit=crop",
        tags: ["Steamed & Fermented", "Probiotic Rich", "Gluten Free", "Served on Banana Leaf"]
    },
    meals: {
        title: "Grand Traditional Meals",
        tamilTitle: "விருந்து சாப்பாடு",
        desc: "A highly scientific culinary layout served on a fresh, eco-friendly banana leaf. It features a base of hot steamed rice surrounded by a sequence of flavorful liquid dishes—Sambar, Kara Kuzhambu, Rasam, and creamy Curd—complemented by crisp Poriyal (stir-fried veggies), Kootu (lentil-vegetable stew), Appalam, and tangy homemade pickles. Eating with hands on a leaf enhances digestion and connects the senses directly to the food.",
        image: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?q=80&w=800&auto=format&fit=crop",
        tags: ["Eco-friendly Leaf", "Balanced Nutrition", "Digestive Spices", "Festive Tradition"]
    },
    snacks: {
        title: "Crispy Evening Savories",
        tamilTitle: "கார வகைகள்",
        desc: "Tamil Nadu has a rich heritage of evening snacks typically enjoyed with hot cardamom tea or filter coffee. Legendary savories include golden spiral Murukku (crunchy rice-flour rings), spicy South Indian Mixture, crispy Thattai, and boiled Sundal (spiced legumes), which are especially famous during beach visits and festive seasons.",
        image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=800&auto=format&fit=crop",
        tags: ["Crispy & Golden", "Rice & Gram Flour", "Tea-Time Favorites", "Festive Savories"]
    },
    sweets: {
        title: "Royal Heritage Desserts",
        tamilTitle: "இனிப்பு வகைகள்",
        desc: "Celebrations in Tamil Nadu are incomplete without decadent local sweets. Famous delicacies include rich Elaneer Payasam (tender coconut pudding), melt-in-the-mouth ghee Mysore Pak, traditional Adhirasam (fried jaggery-rice pastry), and bright orange Jangiri, each carrying centuries-old recipes perfected by culinary guilds.",
        image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?q=80&w=800&auto=format&fit=crop",
        tags: ["Pure Ghee & Cardamom", "Natural Jaggery", "Festive Delicacies", "Centuries-Old Recipes"]
    }
};

// 3. THEME MANAGEMENT
function updateThemeToggleIcon(theme) {
    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
        if (theme === 'dark') {
            themeBtn.innerHTML = '☀️'; // Show Sun in Dark Mode
            themeBtn.setAttribute('title', 'Switch to Light Mode');
        } else {
            themeBtn.innerHTML = '🌙'; // Show Moon in Light Mode
            themeBtn.setAttribute('title', 'Switch to Dark Mode');
        }
    }
}

// 4. RANDOM THIRUKKURAL GENERATION
let lastKuralIndex = -1;
function generateNewKural() {
    const kuralDisplay = document.getElementById('kural-display');
    if (!kuralDisplay) return;
    
    // Select a random index, ensuring it's different from the last one
    let randomIndex;
    do {
        randomIndex = Math.floor(Math.random() * thirukkuralList.length);
    } while (randomIndex === lastKuralIndex && thirukkuralList.length > 1);
    
    lastKuralIndex = randomIndex;
    const kural = thirukkuralList[randomIndex];
    
    // Dynamic smooth transition
    kuralDisplay.style.opacity = 0;
    kuralDisplay.style.transform = 'translateY(10px)';
    kuralDisplay.style.transition = 'all 0.3s ease';
    
    setTimeout(() => {
        kuralDisplay.innerHTML = `
            <div class="kural-tamil" style="white-space: pre-line;">குறள் ${kural.number}:\n${kural.tamil}</div>
            <div class="kural-translation">" ${kural.translation} "</div>
            <div class="kural-explanation"><strong>Meaning:</strong> ${kural.explanation}</div>
        `;
        kuralDisplay.style.opacity = 1;
        kuralDisplay.style.transform = 'translateY(0)';
    }, 300);
}

// 5. INTERACTIVE CULINARY SHOWCASE
function showFood(type) {
    const contentWrapper = document.getElementById('food-content-wrapper');
    const buttons = document.querySelectorAll('.food-buttons button');
    if (!contentWrapper) return;
    
    // Update active button styling
    buttons.forEach(btn => {
        if (btn.getAttribute('onclick').includes(type)) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    const food = foodData[type];
    if (!food) return;
    
    // Setup transition
    contentWrapper.style.opacity = 0;
    contentWrapper.style.transform = 'translateY(15px)';
    contentWrapper.style.transition = 'all 0.3s ease';
    
    setTimeout(() => {
        // Build tag list
        const tagsHtml = food.tags.map(tag => `<span class="food-tag">${tag}</span>`).join('');
        
        contentWrapper.innerHTML = `
            <div class="food-card">
                <div class="food-card-body">
                    <h3>${food.title}</h3>
                    <p style="font-family: 'Outfit', sans-serif; color: var(--primary); font-weight: 600; font-size: 18px; margin-bottom: 8px;">${food.tamilTitle}</p>
                    <p>${food.desc}</p>
                    <div class="food-tags">${tagsHtml}</div>
                </div>
                <div class="food-card-img">
                    <img src="${food.image}" alt="${food.title}" loading="lazy">
                </div>
            </div>
        `;
        contentWrapper.style.opacity = 1;
        contentWrapper.style.transform = 'translateY(0)';
    }, 300);
}

// 6. DYNAMIC HERITAGE SITES FILTER
function filterPlaces(category) {
    const cards = document.querySelectorAll('.places .card');
    const buttons = document.querySelectorAll('.filter-btn');
    
    // Update active category button styling
    buttons.forEach(btn => {
        if (btn.getAttribute('onclick').includes(category)) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    cards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (category === 'all' || cardCategory === category) {
            card.style.display = 'flex';
            // Trigger beautiful entrance animation
            card.style.animation = 'none';
            card.offsetHeight; // force reflow
            card.style.animation = 'fadeIn 0.4s ease forwards';
        } else {
            card.style.display = 'none';
        }
    });
}

// 7. SCROLL SPY & LINK HIGHLIGHTING
function setupScrollSpy() {
    const sections = document.querySelectorAll('section, header');
    const navLinks = document.querySelectorAll('nav a');
    
    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(sec => {
            const secTop = sec.offsetTop;
            const secHeight = sec.clientHeight;
            if (scrollPosition >= secTop && scrollPosition < secTop + secHeight) {
                currentSectionId = sec.getAttribute('id') || '';
            }
        });
        
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === `#${currentSectionId}` || (href === '#home' && currentSectionId === '')) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    });
}

// 8. APP INITIALIZATION
document.addEventListener('DOMContentLoaded', () => {
    console.log("Tamil Nadu Heritage Website - Premium Rebuild Loaded Successfully!");
    
    // Load theme preference from LocalStorage or default to light
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeToggleIcon(savedTheme);
    
    const themeToggleBtn = document.getElementById('theme-toggle');
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateThemeToggleIcon(newTheme);
        });
    }
    
    // Automatically render the first food and generate first kural on load
    showFood('breakfast');
    generateNewKural();
    
    // Setup Scroll Spy
    setupScrollSpy();
});