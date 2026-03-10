// شبیه‌سازی دریافت داده از یک منبع خارجی (API Simulation)
const fetchTours = async () => {
    // در دنیای واقعی اینجا آدرس فایل یا API قرار می‌گیرد
    const response = await fetch('destinations.json');
    const data = await response.json();
    return data;
};

// منطق فیلتر کردن تورها (Business Logic)
const filterTours = (tours, category) => {
    if (category === 'All') return tours;
    return tours.filter(tour => tour.category === category);
};

// بررسی موجودی (Technical Operations Check)
const checkAvailability = (tour) => {
    return tour.availability > 0 ? "Available" : "Sold Out";
};


// تابع برای ساختن المان‌های HTML و نمایش در صفحه
const displayTours = (tours) => {
    const container = document.getElementById('tour-container');
    container.innerHTML = ''; // پاک کردن پیام در حال بارگذاری

    tours.forEach(tour => {
        const card = document.createElement('div');
        card.className = 'tour-card';
        
        // منطق بررسی موجودی برای تعیین رنگ و متن
        const availabilityStatus = tour.availability > 0 
            ? `<span class="available">Available (${tour.availability})</span>` 
            : `<span class="sold-out">Sold Out</span>`;

        card.innerHTML = `
            <h3>${tour.title}</h3>
            <p><strong>Category:</strong> ${tour.category}</p>
            <p>${tour.description}</p>
            <p><strong>Price:</strong> ${tour.price} ${tour.currency}</p>
            <p>Status: ${availabilityStatus}</p>
            <button ${tour.availability === 0 ? 'disabled' : ''} onclick="simulateBooking(${tour.id})">
                ${tour.availability > 0 ? 'Book Now' : 'Not Available'}
            </button>
        `;
        container.appendChild(card);
    });
};

// شبیه‌سازی فرآیند رزرو (Operations Simulation)
window.simulateBooking = (id) => {
    alert(`System Operation: Processing booking request for Tour ID ${id}...`);
    // در مراحل بعد، اینجا منطق کاهش موجودی را اضافه می‌کنیم
};



let allData = []; // متغیری برای ذخیره کل داده‌ها

// تابع فیلتر کردن که توسط دکمه‌ها صدا زده می‌شود
window.filterByCategory = (category) => {
    if (category === 'All') {
        displayTours(allData);
    } else {
        const filtered = allData.filter(tour => tour.category === category);
        displayTours(filtered);
    }
    console.log(`System: Filtered by ${category}`);
};

// آپدیت تابع initDashboard برای ذخیره داده‌ها
const initDashboard = async () => {
    try {
        allData = await fetchTours(); // ذخیره در متغیر عمومی
        displayTours(allData);
        console.log("System Ready: Inventory loaded.");
    } catch (error) {
        console.error("Critical Error", error);
    }
};

initDashboard();

// شبیه‌سازی ارسال داده به یک سیستم خارجی (CRM Integration)
const syncWithCRM = (bookingData) => {
    console.log("Integration Engine: Syncing with External CRM...");
    // شبیه سازی یک API Call
    setTimeout(() => {
        console.log("Success: Booking data synchronized with CRM system.", bookingData);
    }, 1500);
};

// آپدیت تابع رزرو برای استفاده از اینتگریشن
window.simulateBooking = (id) => {
    const selectedTour = allData.find(t => t.id === id);
    if (selectedTour && selectedTour.availability > 0) {
        selectedTour.availability--; // کاهش موجودی در حافظه
        displayTours(allData); // بروزرسانی سریع ظاهر سایت
        
        alert(`Booking Successful for: ${selectedTour.title}`);
        syncWithCRM({ tourId: id, timestamp: new Date() });
    }
};