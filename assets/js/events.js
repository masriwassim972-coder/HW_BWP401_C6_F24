const events = [
  {
    id: 1,
    title: "معرض الفن الدمشقي",
    date: "2025-11-01",
    location: "دمشق القديمة",
    category: "ثقافة",
    img: "https://cdn.sananews.sy/2025/08/444A0378-scaled.jpg",
    description: "لوحات لفنانين سوريين تعكس تراث المدينة العريق.",
  },
  {
    id: 2,
    title: "أمسية العود الشرقي",
    date: "2025-11-03",
    location: "قصر العظم",
    category: "موسيقى",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7KAY5IxSyHG_-BaQ-dvTPTmIet7kk2seWoA&s",
    description: "حفلة موسيقية في قصر العظم بروح دمشق القديمة.",
  },
  {
    id: 3,
    title: "مهرجان الأطفال",
    date: "2025-11-05",
    location: "التكية السليمانية",
    category: "عائلي",
    img: "https://www.nccal.gov.kw/Content/Images/uploaded/%D9%85%D9%87%D8%B1%D8%AC%D8%A7%D9%86%20%D8%A7%D9%84%D9%86%D8%A7%D8%B4%D8%A6%D8%A9/%D8%A7%D9%84%D9%86%D8%A7%D8%B4%D8%A6%D8%A919-2017/n3/n3-2.jpg",
    description: "ألعاب وأنشطة عائلية ممتعة في الهواء الطلق.",
  },
  {
    id: 4,
    title: "ماراثون دمشق الدولي",
    date: "2025-11-07",
    location: "ساحة الأمويين",
    category: "رياضة",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSK8CIhvJtwcb98LuKWPL17Fj64ruXTFuIN9w&s",
    description: "سباق يجمع الرياضيين من مختلف أنحاء العالم.",
  },
  {
    id: 5,
    title: "ليلة الطرب الدمشقي",
    date: "2025-11-09",
    location: "دار الأوبرا",
    category: "موسيقى",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMaw0R38bYUYcVU39-sVcTPgktJI705MoXnw&s",
    description: "حفلة شرقية بروح الزمن الجميل في دار الأوبرا.",
  },
  {
    id: 6,
    title: "سوق الأكلات الدمشقية",
    date: "2025-11-11",
    location: "أبو رمانة",
    category: "عائلي",
    img: "https://s.raseef22.net/storage/attachments/1095/3_718506_9363d0d525873bd03514145dbd556386.png/r/800/image.jpg",
    description: "تجمع نسائي لعرض المأكولات الدمشقية الأصيلة.",
  },
  {
    id: 7,
    title: "ليلة الشعر الدمشقي",
    date: "2025-11-13",
    location: "دمشق القديمة",
    category: "ثقافة",
    img: "https://islamonline.net/wp-content/uploads/2021/01/%D8%B4%D8%A7%D8%B1%D8%B9-%D9%85%D8%B2%D8%AF%D8%AD%D9%85-%D9%85%D8%AF%D9%8A%D9%86%D8%A9-%D9%82%D8%AF%D9%8A%D9%85%D8%A9-%D9%85%D8%A8%D8%A7%D9%86%D9%8A-%D8%AA%D9%82%D9%84%D9%8A%D8%AF%D9%8A%D8%A9.jpg",
    description: "أمسية أدبية بمشاركة شعراء شباب من سوريا.",
  },
  {
    id: 8,
    title: "بطولة كرة القدم للشباب",
    date: "2025-11-15",
    location: "ملعب تشرين",
    category: "رياضة",
    img: "https://ytg-prod.imgix.net/img/category_photo/1732538685.jpg?fm=jpeg",
    description: "منافسة حماسية في ملعب تشرين بين أندية محلية.",
  },
  {
    id: 9,
    title: "حفلة جاز في أبو رمانة",
    date: "2025-11-17",
    location: "أبو رمانة",
    category: "موسيقى",
    img: "https://syrian-heritage.org/wp-content/uploads/2021/05/310305_166376913456967_1091546284_snd-768x464.jpg",
    description: "موسيقى شبابية تمزج الشرق بالغرب.",
  },
  {
    id: 10,
    title: "معرض الكتاب السوري",
    date: "2025-11-19",
    location: "دار الأوبرا",
    category: "ثقافة",
    img: "https://npasyria.com/wp-content/uploads/2024/10/1-22-1024x576.jpg",
    description: "أحدث الإصدارات من دور النشر المحلية والعربية.",
  },
  {
    id: 11,
    title: "نشاط فلكي للعائلات",
    date: "2025-11-21",
    location: "حديقة تشرين",
    category: "عائلي",
    img: "https://lubanh.com/wp-content/uploads/2024/08/%D8%A7%D9%84%D9%81%D9%84%D9%83%D9%8A-1.jfif",
    description: "فعالية ممتعة لمراقبة النجوم والكواكب.",
  },
  {
    id: 12,
    title: "بطولة الشطرنج الجامعية",
    date: "2025-11-23",
    location: "جامعة دمشق",
    category: "رياضة",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/ChessSet.jpg/640px-ChessSet.jpg",
    description: "مسابقة فكرية لعشاق الذكاء والتخطيط.",
  },
  {
    id: 13,
    title: "أمسية موسيقية كلاسيكية",
    date: "2025-11-25",
    location: "دار الأوبرا",
    category: "موسيقى",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmo-EnsiiXnEc1JiGbObAD19H0zjpJ3sanJg&s",
    description: "حفلة كلاسيكية لمحبي الموسيقى الهادئة.",
  },
];

// عناصر DOM
const container = document.getElementById("events-container");
const searchInput = document.getElementById("search-input");
const filterCategory = document.getElementById("filter-category");
const filterLocation = document.getElementById("filter-location");
const filterDate = document.getElementById("filter-date");

// توليد البطاقات
function renderEvents(list) {
  container.innerHTML = "";

  list.forEach((ev) => {
    const col = document.createElement("div");
    col.className = "col-md-4 event-card-item";
    col.innerHTML = `
      <div class="event-card shadow-sm h-100 modern-card">
        <div class="event-img-wrapper">
          <img src="${ev.img}" alt="${ev.title}" class="event-img" />
        </div>
        <div class="event-content d-flex flex-column">
          <h5 class="event-title">${ev.title}</h5>
          <div class="event-meta">
            <span>📅 ${ev.date}</span>
            <span>📍 ${ev.location}</span>
            <span>🏷️ ${ev.category}</span>
          </div>
          <p class="event-description">${ev.description}</p>
          <a href="#" class="btn btn-primary mt-auto details-btn" data-id="${ev.id}">
            التفاصيل
          </a>
        </div>
      </div>
    `;
    container.appendChild(col);
  });

  // عند الضغط على زر التفاصيل
  document.querySelectorAll(".details-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const id = e.target.dataset.id;
      const selectedEvent = events.find((ev) => ev.id == id);

      if (selectedEvent) {
        localStorage.setItem("selectedEvent", JSON.stringify(selectedEvent));
        window.location.href = "event.html";
      }
    });
  });
}

// الفلترة والبحث
function filterEvents() {
  const keyword = searchInput.value.toLowerCase();
  const category = filterCategory.value;
  const location = filterLocation.value;
  const date = filterDate.value;

  const filtered = events.filter((ev) => {
    return (
      ev.title.toLowerCase().includes(keyword) &&
      (category === "all" || ev.category === category) &&
      (location === "all" || ev.location === location) &&
      (date === "" || ev.date === date)
    );
  });

  renderEvents(filtered);
}

// الأحداث
searchInput.addEventListener("input", filterEvents);
filterCategory.addEventListener("change", filterEvents);
filterLocation.addEventListener("change", filterEvents);
filterDate.addEventListener("change", filterEvents);

// عرض أولي
renderEvents(events);
