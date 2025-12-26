// DOM Elements
const loginBtn = document.getElementById('loginBtn');
const registerBtn = document.getElementById('registerBtn');
const loginModal = document.getElementById('loginModal');
const registerModal = document.getElementById('registerModal');
const closeBtns = document.querySelectorAll('.close');
const switchToRegister = document.getElementById('switchToRegister');
const switchToLogin = document.getElementById('switchToLogin');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const userDashboard = document.getElementById('userDashboard');
const logoutBtn = document.getElementById('logoutBtn');
const userNameSpan = document.getElementById('userName');
const userEmailSpan = document.getElementById('userEmail');
const currentBookingsSpan = document.getElementById('currentBookings');
const totalRentalsSpan = document.getElementById('totalRentals');
const memberSinceSpan = document.getElementById('memberSince');
const bookingsList = document.getElementById('bookingsList');
const bookNowBtn = document.getElementById('bookNowBtn');
const exploreBtn = document.getElementById('exploreBtn');
const carsGrid = document.querySelector('.cars-grid');
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const filterBtns = document.querySelectorAll('.filter-btn');
const loadMoreBtn = document.getElementById('loadMoreBtn');
const ctaBookBtn = document.getElementById('ctaBookBtn');


// User data storage
let users = JSON.parse(localStorage.getItem('users')) || [];
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

// Car data - 24 premium cars with real images
const cars = [
    {
        id: 1,
        name: "Tesla Model S",
        type: "Electric",
        category: ["electric", "luxury"],
        price: 199,
        rating: 4.9,
        image: "https://laughingsquid.com/wp-content/uploads/2014/10/tesla-1.jpg",
        features: ["5 Seats", "Automatic", "670km Range", "AutoPilot"],
        available: true,
        badge: "Popular"
    },
    {
        id: 2,
        name: "BMW X7",
        type: "Luxury SUV",
        category: ["suv", "luxury"],
        price: 249,
        rating: 4.8,
        image: "https://e0.pxfuel.com/wallpapers/815/420/desktop-wallpaper-2023-bmw-x7-g07-m60i-xdrive-exterior-front-view-blue-x7-luxury-suv-blue-x7-g07-german-cars-bmw.jpg",
        features: ["7 Seats", "Automatic", "4WD", "Panoramic Roof"],
        available: true,
        badge: "Premium"
    },
    {
        id: 3,
        name: "Porsche 911",
        type: "Sports",
        category: ["sports", "luxury"],
        price: 399,
        rating: 4.9,
        image: "https://soveiculos.com.br/wp-content/uploads/2024/06/Porsche-911_Carrera_GTS_Cabriolet-2025.jpg",
        features: ["2 Seats", "Manual", "Turbo", "Sport Exhaust"],
        available: true,
        badge: "New"
    },
    {
        id: 4,
        name: "Mercedes-Benz S-Class",
        type: "Luxury Sedan",
        category: ["luxury"],
        price: 299,
        rating: 4.8,
        image: "https://th.bing.com/th/id/R.68826066bd936965a01417e1d28d36f6?rik=8B2DDElx%2bwJ3Jw&riu=http%3a%2f%2fwww.benzinsider.com%2fwp-content%2fuploads%2f2013%2f06%2f221.jpg&ehk=if96pCd4XZQhTcS6oqV7ALEbj4hBD46z%2fN7%2b4W7T5cQ%3d&risl=&pid=ImgRaw&r=0",
        features: ["5 Seats", "Automatic", "Massage Seats", "Burmester Sound"],
        available: true,
        badge: "Luxury"
    },
    {
        id: 5,
        name: "Audi e-tron",
        type: "Electric SUV",
        category: ["electric", "suv"],
        price: 189,
        rating: 4.7,
        image: "https://wallpapercave.com/wp/wp2519851.jpg",
        features: ["5 Seats", "Automatic", "Quattro", "Virtual Cockpit"],
        available: true,
        badge: "Eco"
    },
    {
        id: 6,
        name: "Range Rover Velar",
        type: "Premium SUV",
        category: ["suv", "luxury"],
        price: 229,
        rating: 4.6,
        image: "https://bluesky-cogcms.cdn.imgeng.in/media/lxydhldj/l56024gl_303101279_014_abio.png",
        features: ["5 Seats", "Automatic", "Terrain Response", "Air Suspension"],
        available: true,
        badge: "Adventure"
    },
    {
        id: 7,
        name: "Toyota Corolla",
        type: "Economy",
        category: ["economy"],
        price: 39,
        rating: 4.3,
        image: "https://editorial.pxcrush.net/carsales/general/editorial/220406_toyota_corolla_ascent_sport_hybrid_28-ntl5.jpg",
        features: ["5 Seats", "Automatic", "Fuel Efficient", "AC"],
        available: true,
        badge: "Budget"
    },
    {
        id: 8,
        name: "Ford Mustang",
        type: "Muscle Car",
        category: ["sports"],
        price: 159,
        rating: 4.7,
        image: "https://www.topgear.com/sites/default/files/2022/09/2024%20Mustang%2006.jpg",
        features: ["4 Seats", "Manual", "V8 Engine", "Premium Sound"],
        available: true,
        badge: "Iconic"
    },
    {
        id: 9,
        name: "Honda Civic",
        type: "Compact Sedan",
        category: ["economy"],
        price: 45,
        rating: 4.4,
        image: "https://oopscars.com/wp-content/uploads/IMG_20170531_122950.jpg",
        features: ["5 Seats", "Automatic", "Economical", "Apple CarPlay"],
        available: true
    },
    {
        id: 10,
        name: "Chevrolet Tahoe",
        type: "Full-size SUV",
        category: ["suv"],
        price: 129,
        rating: 4.5,
        image: "https://tse3.mm.bing.net/th/id/OIP.t3p270-okwaQucMxsTpc5QHaFj?w=960&h=720&rs=1&pid=ImgDetMain&o=7&rm=3",
        features: ["8 Seats", "Automatic", "4WD", "Spacious"],
        available: true
    },
    {
        id: 11,
        name: "Lamborghini Huracan",
        type: "Supercar",
        category: ["sports", "luxury"],
        price: 899,
        rating: 4.9,
        image: "https://img.goodfon.com/wallpaper/big/0/a9/vorsteiner-lamborghini-huracan-novara-rs-lamborghini-hurac-2.webp",
        features: ["2 Seats", "Automatic", "V10 Engine", "Carbon Fiber"],
        available: true,
        badge: "Exotic"
    },
    {
        id: 12,
        name: "Volkswagen Golf",
        type: "Hatchback",
        category: ["economy"],
        price: 49,
        rating: 4.2,
        image: "https://www.thedrive.com/uploads/2022/10/10/2022VolkswagenR-9650.jpg?auto=webp&crop=16:9&auto=webp&optimize=high&quality=70&width=1440",
        features: ["5 Seats", "Manual", "Compact", "Park Assist"],
        available: true
    },
    {
        id: 13,
        name: "Jeep Wrangler",
        type: "Off-road SUV",
        category: ["suv"],
        price: 119,
        rating: 4.6,
        image: "https://hips.hearstapps.com/hmg-prod/images/2024-jeep-wrangler114-649ade7362678.jpg",
        features: ["5 Seats", "Manual", "4x4", "Removable Top"],
        available: true,
        badge: "Off-road"
    },
    {
        id: 14,
        name: "Lexus RX",
        type: "Luxury Crossover",
        category: ["suv", "luxury"],
        price: 139,
        rating: 4.7,
        image: "https://tse2.mm.bing.net/th/id/OIP.mZ-p_93m_DBUQj15bISktwHaE6?w=696&h=462&rs=1&pid=ImgDetMain&o=7&rm=3",
        features: ["5 Seats", "Automatic", "Hybrid", "Mark Levinson Audio"],
        available: true
    },
    {
        id: 15,
        name: "Hyundai Tucson",
        type: "Compact SUV",
        category: ["suv", "economy"],
        price: 69,
        rating: 4.3,
        image: "https://www.usnews.com/object/image/0000018b-ac04-d133-a3ff-bdcc2ca90000/https-cars-dms-usnews-com-static-uploads-images-auto-custom-14189-original-2020-hyundai-tucson-77.jpg?update-time=1566321680000&size=responsiveGallery",
        features: ["5 Seats", "Automatic", "SmartSense", "Panoramic Sunroof"],
        available: true
    },
    {
        id: 16,
        name: "Ferrari 488",
        type: "Supercar",
        category: ["sports", "luxury"],
        price: 999,
        rating: 5.0,
        image: "https://www.luxuryandexpensive.com/pic/Ferrari-LaFerrari-Aperta-In-Stock-delivery-miles-new.7115_2.jpg",
        features: ["2 Seats", "Automatic", "V8 Turbo", "Race Mode"],
        available: true,
        badge: "Limited"
    },
    {
        id: 17,
        name: "Nissan Leaf",
        type: "Electric Hatchback",
        category: ["electric", "economy"],
        price: 59,
        rating: 4.1,
        image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        features: ["5 Seats", "Automatic", "Zero Emission", "ProPilot Assist"],
        available: true,
        badge: "Eco"
    },
    {
        id: 18,
        name: "Cadillac Escalade",
        type: "Full-size Luxury SUV",
        category: ["suv", "luxury"],
        price: 199,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        features: ["7 Seats", "Automatic", "Super Cruise", "AKG Audio"],
        available: true
    },
    {
        id: 19,
        name: "Mazda MX-5",
        type: "Roadster",
        category: ["sports"],
        price: 89,
        rating: 4.5,
        image: "https://www.headlightmag.com/hlmwp/wp-content/uploads/2023/10/Cover-15.jpg",
        features: ["2 Seats", "Manual", "Convertible", "Sport Suspension"],
        available: true,
        badge: "Fun"
    },
    {
        id: 20,
        name: "Volvo XC90",
        type: "Family SUV",
        category: ["suv"],
        price: 149,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1553440569-bcc63803a83d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        features: ["7 Seats", "Automatic", "Safety Pack", "Bowers & Wilkins"],
        available: true,
        badge: "Family"
    },
    {
        id: 21,
        name: "Kia Sorento",
        type: "Midsize SUV",
        category: ["suv", "economy"],
        price: 79,
        rating: 4.4,
        image: "https://www.suvdrive.com/sites/default/files/public/front%20view/front%20view%20Kia%20Sorento%20SX%202021_0.jpg",
        features: ["7 Seats", "Automatic", "Hybrid Available", "Smart Power Liftgate"],
        available: true
    },
    {
        id: 22,
        name: "Aston Martin DB11",
        type: "Grand Tourer",
        category: ["sports", "luxury"],
        price: 699,
        rating: 4.9,
        image: "https://www.supercars.net/blog/wp-content/uploads/2016/11/Aston-Martin-DB11_Embargo-010316-1400CET_02-1400x934.jpg",
        features: ["2+2 Seats", "Automatic", "V12 Engine", "Bang & Olufsen"],
        available: true,
        badge: "Luxury"
    },
    {
        id: 23,
        name: "Subaru Outback",
        type: "Crossover",
        category: ["suv"],
        price: 69,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        features: ["5 Seats", "Automatic", "Symmetrical AWD", "EyeSight"],
        available: true,
        badge: "Adventure"
    },
    {
        id: 24,
        name: "Mini Cooper",
        type: "Premium Compact",
        category: ["economy"],
        price: 65,
        rating: 4.3,
        image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        features: ["4 Seats", "Manual", "Customizable", "Sport Mode"],
        available: true,
        badge: "Iconic"
    }
];

let displayedCars = 6;
let currentFilter = 'all';

// Initialize the page
function init() {
    displayCars();
    updateDashboard();
    setupEventListeners();
    
    // If user is logged in, show dashboard
    if (currentUser) {
        showDashboard();
    }
    
    // Setup scroll effect for navbar
    window.addEventListener('scroll', handleScroll);
    handleScroll();
}

// Setup event listeners
function setupEventListeners() {
    // Login/Register buttons
    loginBtn.addEventListener('click', () => {
        loginModal.style.display = 'block';
    });

    registerBtn.addEventListener('click', () => {
        registerModal.style.display = 'block';
    });

    // Close modals
    closeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            loginModal.style.display = 'none';
            registerModal.style.display = 'none';
        });
    });

    // Switch between login and register forms
    switchToRegister.addEventListener('click', (e) => {
        e.preventDefault();
        loginModal.style.display = 'none';
        registerModal.style.display = 'block';
    });

    switchToLogin.addEventListener('click', (e) => {
        e.preventDefault();
        registerModal.style.display = 'none';
        loginModal.style.display = 'block';
    });

    // Close modals when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === loginModal) {
            loginModal.style.display = 'none';
        }
        if (e.target === registerModal) {
            registerModal.style.display = 'none';
        }
    });

    // Login form submission
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        
        // Find user
        const user = users.find(u => u.email === email && u.password === password);
        
        if (user) {
            currentUser = user;
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            showDashboard();
            loginModal.style.display = 'none';
            loginForm.reset();
            showNotification('Login successful! Welcome back!', 'success');
            displayCars();
        } else {
            showNotification('Invalid email or password', 'error');
        }
    });

    // Register form submission
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('regName').value;
        const email = document.getElementById('regEmail').value;
        const phone = document.getElementById('regPhone').value;
        const password = document.getElementById('regPassword').value;
        const confirmPassword = document.getElementById('regConfirmPassword').value;
        
        // Validation
        if (password !== confirmPassword) {
            showNotification('Passwords do not match', 'error');
            return;
        }
        
        if (users.some(u => u.email === email)) {
            showNotification('Email already registered', 'error');
            return;
        }
        
        // Create new user
        const newUser = {
            id: Date.now(),
            name,
            email,
            phone,
            password,
            bookings: [],
            totalRentals: 0,
            memberSince: new Date().getFullYear()
        };
        
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));
        
        // Auto login after registration
        currentUser = newUser;
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        showDashboard();
        registerModal.style.display = 'none';
        registerForm.reset();
        showNotification('Registration successful! Welcome to DriveEase!', 'success');
        displayCars();
    });

    // Logout functionality
    logoutBtn.addEventListener('click', () => {
        currentUser = null;
        localStorage.removeItem('currentUser');
        userDashboard.style.display = 'none';
        loginBtn.style.display = 'block';
        registerBtn.style.display = 'block';
        showNotification('Logged out successfully', 'info');
        displayCars();
    });

    // Book Now button functionality
    bookNowBtn.addEventListener('click', () => {
        if (currentUser) {
            document.querySelector('#cars').scrollIntoView({ behavior: 'smooth' });
        } else {
            loginModal.style.display = 'block';
            showNotification('Please login to book a car', 'info');
        }
    });

    // Mobile menu toggle
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Password visibility toggle
    document.querySelectorAll('.show-password').forEach(btn => {
        btn.addEventListener('click', function() {
            const input = this.parentElement.querySelector('input');
            const icon = this.querySelector('i');
            
            if (input.type === 'password') {
                input.type = 'text';
                icon.className = 'fas fa-eye-slash';
            } else {
                input.type = 'password';
                icon.className = 'fas fa-eye';
            }
        });
    });
    
    // Filter buttons
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            displayedCars = 6;
            displayCars();
            showNotification(`Showing ${currentFilter === 'all' ? 'all cars' : currentFilter + ' cars'}`, 'info');
        });
    });
    
    // Load more cars
    loadMoreBtn.addEventListener('click', () => {
        displayedCars += 6;
        displayCars();
        
        // If showing all cars, hide load more button
        const filteredCars = filterCars();
        if (displayedCars >= filteredCars.length) {
            loadMoreBtn.style.display = 'none';
            showNotification('All cars loaded', 'info');
        } else {
            loadMoreBtn.style.display = 'block';
        }
    });
    
    // Explore fleet button
    exploreBtn.addEventListener('click', () => {
        document.querySelector('#cars').scrollIntoView({ behavior: 'smooth' });
    });
    
    // CTA book button
    ctaBookBtn.addEventListener('click', () => {
        if (currentUser) {
            document.querySelector('#cars').scrollIntoView({ behavior: 'smooth' });
        } else {
            loginModal.style.display = 'block';
            showNotification('Please login to book a car', 'info');
        }
    });
    
    // Social login buttons (demo functionality)
    document.querySelectorAll('.social-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            showNotification(`This is a demo. In a real app, you would login with ${this.textContent}`, 'info');
        });
    });
    
    // Forgot password
    document.querySelector('.forgot-password').addEventListener('click', (e) => {
        e.preventDefault();
        showNotification('Password reset feature would be implemented here', 'info');
    });
    
    // Newsletter subscription
    document.querySelector('.newsletter button').addEventListener('click', () => {
        const email = document.querySelector('.newsletter input').value;
        if (email && email.includes('@')) {
            showNotification('Subscribed to newsletter successfully!', 'success');
            document.querySelector('.newsletter input').value = '';
        } else {
            showNotification('Please enter a valid email', 'error');
        }
    });
}

// Handle scroll for navbar effect
function handleScroll() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

// Filter cars by category
function filterCars() {
    if (currentFilter === 'all') {
        return cars;
    }
    return cars.filter(car => car.category.includes(currentFilter));
}

// Display cars on the page
function displayCars() {
    const filteredCars = filterCars();
    const carsToShow = filteredCars.slice(0, displayedCars);
    
    carsGrid.innerHTML = '';
    
    carsToShow.forEach(car => {
        const carCard = document.createElement('div');
        carCard.className = 'car-card';
        carCard.innerHTML = `
            ${car.badge ? `<div class="car-badge">${car.badge}</div>` : ''}
            <img src="${car.image}" alt="${car.name}" class="car-image">
            <div class="car-info">
                <div class="car-header">
                    <h3>${car.name}</h3>
                    <div class="car-rating">
                        <i class="fas fa-star"></i> ${car.rating}
                    </div>
                </div>
                <span class="car-type">${car.type}</span>
                <div class="car-features">
                    ${car.features.map(feature => `<span class="car-feature">${feature}</span>`).join('')}
                </div>
                <div class="car-footer">
                    <div class="car-price">$${car.price}<span>/day</span></div>
                    <button class="btn-rent" onclick="rentCar(${car.id})" ${currentUser ? '' : 'disabled'}>
                        ${currentUser ? '<i class="fas fa-calendar-alt"></i> Book Now' : '<i class="fas fa-lock"></i> Login to Book'}
                    </button>
                </div>
            </div>
        `;
        carsGrid.appendChild(carCard);
    });
    
    // Show/hide load more button
    const filteredCarsCount = filteredCars.length;
    if (filteredCarsCount <= displayedCars) {
        loadMoreBtn.style.display = 'none';
    } else {
        loadMoreBtn.style.display = 'block';
        loadMoreBtn.innerHTML = `<i class="fas fa-plus"></i> Load More (${filteredCarsCount - displayedCars} cars left)`;
    }
}

// Show notification
function showNotification(message, type = 'success') {
    // Remove existing notifications
    document.querySelectorAll('.notification').forEach(n => n.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Rent car functionality
function rentCar(carId) {
    if (!currentUser) {
        showNotification('Please login first', 'error');
        loginModal.style.display = 'block';
        return;
    }
    
    const car = cars.find(c => c.id === carId);
    
    if (car && car.available) {
        // Create booking
        const booking = {
            id: Date.now(),
            carId: car.id,
            carName: car.name,
            carImage: car.image,
            date: new Date().toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
            }),
            price: car.price,
            status: 'Active'
        };
        
        // Add to user's bookings
        if (!currentUser.bookings) {
            currentUser.bookings = [];
        }
        currentUser.bookings.unshift(booking); // Add to beginning
        
        // Update total rentals
        currentUser.totalRentals = (currentUser.totalRentals || 0) + 1;
        
        // Update users in localStorage
        const userIndex = users.findIndex(u => u.id === currentUser.id);
        if (userIndex !== -1) {
            users[userIndex] = currentUser;
            localStorage.setItem('users', JSON.stringify(users));
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
        }
        
        updateDashboard();
        showNotification(`Successfully booked ${car.name}! Enjoy your ride!`, 'success');
        
        // Update the rent button for this car
        const rentBtn = event.target.closest('.btn-rent');
        if (rentBtn) {
            rentBtn.innerHTML = '<i class="fas fa-check"></i> Booked';
            rentBtn.style.background = 'linear-gradient(135deg, #95a5a6, #7f8c8d)';
            rentBtn.disabled = true;
        }
    }
}

// Show user dashboard
function showDashboard() {
    userDashboard.style.display = 'block';
    userNameSpan.textContent = currentUser.name;
    userEmailSpan.textContent = currentUser.email;
    
    // Update buttons
    loginBtn.style.display = 'none';
    registerBtn.style.display = 'none';
    
    updateDashboard();
}

// Update dashboard statistics
function updateDashboard() {
    if (currentUser) {
        // Update statistics
        const bookingsCount = currentUser.bookings ? currentUser.bookings.length : 0;
        currentBookingsSpan.textContent = bookingsCount;
        totalRentalsSpan.textContent = currentUser.totalRentals || 0;
        memberSinceSpan.textContent = currentUser.memberSince || new Date().getFullYear();
        
        // Update recent bookings
        updateBookingsList();
    }
}

// Update bookings list
function updateBookingsList() {
    if (!currentUser.bookings || currentUser.bookings.length === 0) {
        bookingsList.innerHTML = '<p class="no-bookings">No bookings yet. <a href="#cars" class="book-now-link">Book your first car!</a></p>';
        return;
    }
    
    bookingsList.innerHTML = currentUser.bookings.slice(0, 3).map(booking => `
        <div class="booking-item">
            <img src="${booking.carImage}" alt="${booking.carName}" class="booking-car-image">
            <div class="booking-info">
                <h4>${booking.carName}</h4>
                <p><i class="fas fa-calendar"></i> ${booking.date}</p>
                <p><i class="fas fa-dollar-sign"></i> $${booking.price}/day</p>
                <span class="booking-status ${booking.status.toLowerCase()}">${booking.status}</span>
            </div>
        </div>
    `).join('');
    
    // Add View All button if more than 3 bookings
    if (currentUser.bookings.length > 3) {
        const viewAllBtn = document.createElement('button');
        viewAllBtn.className = 'btn-secondary';
        viewAllBtn.innerHTML = '<i class="fas fa-list"></i> View All Bookings';
        viewAllBtn.onclick = () => showAllBookings();
        bookingsList.appendChild(viewAllBtn);
    }
    
    // Add CSS for booking items
    const style = document.createElement('style');
    style.textContent = `
        .booking-item {
            display: flex;
            gap: 15px;
            padding: 15px;
            background: white;
            border-radius: 8px;
            margin-bottom: 10px;
            align-items: center;
        }
        .booking-car-image {
            width: 80px;
            height: 60px;
            object-fit: cover;
            border-radius: 6px;
        }
        .booking-info {
            flex: 1;
        }
        .booking-info h4 {
            margin: 0 0 5px 0;
            color: #2c3e50;
        }
        .booking-info p {
            margin: 2px 0;
            font-size: 0.9rem;
            color: #666;
            display: flex;
            align-items: center;
            gap: 5px;
        }
        .booking-status {
            display: inline-block;
            padding: 3px 8px;
            border-radius: 12px;
            font-size: 0.8rem;
            font-weight: 600;
            margin-top: 5px;
        }
        .booking-status.active {
            background: #d4edda;
            color: #155724;
        }
        .booking-status.completed {
            background: #d1ecf1;
            color: #0c5460;
        }
        .booking-status.cancelled {
            background: #f8d7da;
            color: #721c24;
        }
    `;
    document.head.appendChild(style);
}

// Show all bookings (demo function)
function showAllBookings() {
    showNotification(`Showing all ${currentUser.bookings.length} bookings`, 'info');
}

// Initialize the application
document.addEventListener('DOMContentLoaded', init);