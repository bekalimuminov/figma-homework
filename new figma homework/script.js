
const courses = [
    {
        title: "Adobe Illustrator Scratch Course",
        teacher: "Kitani Studio",
        price: "$24.92",
        img: "./img/img_3.png"
    },
    {
        title: "Adobe Illustrator Scratch Course",
        teacher: "Kitani Studio",
        price: "$24.92",
        img: "./img/img_5.png"
    },
    {
        title: "Adobe Illustrator Scratch Course",
        teacher: "Kitani Studio",
        price: "$24.92",
        img: "./img/img_5.png"
    },
    {
        title: "Adobe Illustrator Scratch Course",
        teacher: "Kitani Studio",
        price: "$24.92",
        img: "./img/img_5.png"
    }
];

const container = document.getElementById("courses");

container.innerHTML = courses.map(course => `
    <div class="border rounded-xl shadow-sm p-4 hover:shadow-lg duration-200 cursor-pointer bg-white">
        <img src="${course.img}" alt="${course.title}" class="w-full aspect-video object-cover rounded-xl mb-4">
        
        <p class="text-[18px] font-bold">${course.title}</p>
        <p class="text-[14px] mt-1 text-[#1CC2A1]">${course.teacher}</p>

        <p class="text-[18px] font-extrabold mt-3">
            ${course.price} 
            <del class="text-[15px] text-slate-700">$32.90</del>
        </p>
    </div>  
`).join("");

// Trending Courses Mock Data
const trendingCourses = [
    {
        title: "Masterclass in Design Thinking, Innovation & Creativity",
        teacher: "Ana Kursova",
        price: "$24.92",
        oldPrice: "$32.90",
        rating: 4.5,
        reviews: "1.2k",
        img: "./img/img_11.png",
        badges: ["Best Seller", "20% OFF"]
    },
    {
        title: "Design Fundamentals",
        teacher: "Kitani Studio",
        price: "$24.92",
        oldPrice: "$32.90",
        rating: 4.8,
        reviews: "1.2k",
        img: "./img/img_3.png",
        badges: ["Best Seller", "20% OFF"]
    },
    {
        title: "Ionic - Build iOS, Android & Web Apps",
        teacher: "Kitani Studio",
        price: "$24.92",
        oldPrice: "$32.90",
        rating: 4.7,
        reviews: "1.2k",
        img: "./img/img_5.png",
        badges: ["Best Seller", "20% OFF"]
    },
    {
        title: "Bootcamp Vue.js Web Framework",
        teacher: "Kitani Studio",
        price: "$24.92",
        oldPrice: "$32.90",
        rating: 4.6,
        reviews: "1.2k",
        img: "./img/img_5.png",
        badges: ["Best Seller", "20% OFF"]
    },
    {
        title: "Bootcamp Vue.js Web Framework",
        teacher: "Kitani Studio",
        price: "$24.92",
        oldPrice: "$32.90",
        rating: 4.9,
        reviews: "1.2k",
        img: "./img/img_5.png",
        badges: ["Best Seller", "20% OFF"]
    }
];

// Trending Courses ni render qilish
const trendingContainer = document.getElementById("trending-courses");

if (trendingContainer) {
    trendingContainer.innerHTML = trendingCourses.map((course, index) => {
        if (index === 0) {
            return `
                <div class="relative col-span-2 row-span-2 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 cursor-pointer">
                    <img src="${course.img}" alt="${course.title}" class="w-full h-full object-cover">
                    <div class="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                    <div class="absolute bottom-0 left-0 right-0 p-6 text-white">
                        <p class="text-sm opacity-90">${course.teacher}</p>
                        <h3 class="text-2xl font-bold mt-2">${course.title}</h3>
                    </div>
                </div>
            `;
        }
        return `
            <div class="border rounded-xl shadow-sm overflow-hidden hover:shadow-lg duration-200 cursor-pointer bg-white">
                <div class="relative">
                    <img src="${course.img}" alt="${course.title}" class="w-full aspect-video object-cover">
                    <div class="absolute top-2 left-2 flex gap-2">
                        ${course.badges.map(badge => `
                            <span class="px-2 py-1 text-[10px] font-semibold rounded ${badge.includes('Seller') ? 'bg-[#1CC2A1] text-white' : 'bg-purple-600 text-white'}">${badge}</span>
                        `).join('')}
                    </div>
                </div>
                
                <div class="p-4">
                    <p class="text-[16px] font-bold line-clamp-2">${course.title}</p>
                    <p class="text-[13px] mt-1 text-gray-600 flex items-center gap-1">
                        ${course.teacher}
                    </p>
                    
                    <div class="flex items-center gap-1 mt-2 text-[12px]">
                        <span class="text-gray-600">(${course.reviews})</span>
                    </div>
                    
                    <p class="text-[18px] font-extrabold mt-3">
                        ${course.price} 
                        <del class="text-[14px] text-gray-500">${course.oldPrice}</del>
                    </p>
                </div>
            </div>
        `;
    }).join("");
}

// Upcoming Webinar Mock Data
const upcomingWebinars = [
    {
        title: "Adobe Illustrator Scratch Course",
        teacher: "Kitani Studio",
        description: "More than 8yr Experience as Illustrator. Learn how to becoming professional Illustrator Now...",
        price: "$24.92",
        oldPrice: "$32.90",
        rating: 4.5,
        reviews: "1.2k",
        img: "./img/img_3.png",
        badges: ["Best Seller", "20% OFF"],
        bgColor: "bg-gradient-to-br from-yellow-400 to-orange-500"
    },
    {
        title: "Bootcamp Vue.js Web Framework",
        teacher: "Kitani Studio",
        description: "Learn how to make web application with Vue.js Framework.",
        price: "$24.92",
        oldPrice: "$32.90",
        rating: 4.8,
        reviews: "1.2k",
        img: "./img/img_5.png",
        badges: ["Best Seller", "20% OFF"],
        bgColor: "bg-gradient-to-br from-gray-700 to-gray-900"
    },
    {
        title: "Design Fundamentals",
        teacher: "Kitani Studio",
        description: "More than 8yr Experience as Illustrator. Learn how to becoming professional Illustrator Now...",
        price: "$24.92",
        oldPrice: "$32.90",
        rating: 4.7,
        reviews: "1.2k",
        img: "./img/img_5.png",
        badges: ["Best Seller", "20% OFF"],
        bgColor: "bg-gradient-to-br from-purple-500 to-purple-700"
    },
    {
        title: "Ionic - Build iOS, Android & Web Apps",
        teacher: "Kitani Studio",
        description: "More than 8yr Experience as Illustrator. Learn how to becoming professional Illustrator Now...",
        price: "$24.92",
        oldPrice: "$32.90",
        rating: 4.9,
        reviews: "1.2k",
        img: "./img/img_5.png",
        badges: ["Best Seller", "20% OFF"],
        bgColor: "bg-gradient-to-br from-blue-400 to-blue-600"
    }
];
const webinarContainer = document.getElementById("upcoming-webinar");

if (webinarContainer) {
    webinarContainer.innerHTML = upcomingWebinars.map(webinar => `
       <div class="border rounded-xl shadow-sm p-4 hover:shadow-lg duration-200 cursor-pointer bg-white">
        <img src="${webinar.img}" alt="${webinar.title}" class="w-full aspect-video object-cover rounded-xl mb-4">
        
        <p class="text-[18px] font-bold">${webinar.title}</p>
        <p class="text-[14px] mt-1 text-[#1CC2A1]">${webinar.teacher}</p>

        <p class="text-[18px] font-extrabold mt-3">
            ${webinar.price} 
            <del class="text-[15px] text-slate-700">$32.90</del>
        </p>
    </div>  
    `).join("");
}