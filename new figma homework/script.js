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

const trendingCourses = [
    {
        title: "UI/UX Design",
        teacher: "Brooklyn Simmons",
        price: "$49.99",
        img: "./img/img_11.png"
    },
    {
        title: "Frontend Development",
        teacher: "Cameron Williamson",
        price: "$59.99",
        img: "./img/img_5.png"
    },
    {
        title: "Backend Development",
        teacher: "Jenny Wilson",
        price: "$69.99",
        img: "./img/img_5.png"
    },
    {
        title: "Digital Marketing",
        teacher: "Esther Howard",
        price: "$39.99",
        img: "./img/img_5.png"
    },
    {
        title: "Graphic Design",
        teacher: "Floyd Miles",
        price: "$29.99",
        img: "./img/img_5.png"
    }
];

const containerr = document.getElementById("trending-courses");

const largeCard = trendingCourses[0];
const largeDiv = document.createElement("div");
largeDiv.className = "col-span-2 bg-white rounded-lg shadow-md overflow-hidden";
largeDiv.innerHTML = `
    <img src="${largeCard.img}" alt="${largeCard.title}" class="w-full h-96 object-cover">
    <div class="p-4">
        <h3 class="text-lg font-bold">${largeCard.title}</h3>
        <p class="text-gray-500">${largeCard.teacher}</p>
        <p class="text-blue-500 font-semibold mt-2">${largeCard.price}</p>
    </div>
`;
container.appendChild(largeDiv);

// O‘ngdagi 4 card uchun ichki grid
const rightGrid = document.createElement("div");
rightGrid.className = "col-span-2 grid grid-cols-2 gap-4";

trendingCourses.slice(1).forEach(course => {
    const card = document.createElement("div");
    card.className = "bg-white rounded-lg shadow-md overflow-hidden";
    card.innerHTML = `
        <img src="${course.img}" alt="${course.title}" class="w-full h-40 object-cover">
        <div class="p-3">
            <h3 class="text-md font-bold">${course.title}</h3>
            <p class="text-gray-500 text-sm">${course.teacher}</p>
            <p class="text-blue-500 font-semibold mt-1">${course.price}</p>
        </div>
    `;
    rightGrid.appendChild(card);
});

container.appendChild(rightGrid);


