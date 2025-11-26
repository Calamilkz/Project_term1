// =================================================================
// 1. DATA MODEL: นำข้อมูล JSON ทั้งหมดมาเก็บไว้ในตัวแปร JavaScript โดยตรง
// =================================================================
const allPostsData = [
    {
        "id" : "0001",
        "image1" : "Foodi/ezyfood2.jpeg",
        "image2" : "Foodi/ezyfood1.jpeg",
        "image3" : "",
        "title" : "วันนี้อิมมี่จะพาตะลุย",
        "description" : "อิมมี่มาแล้ว! วันนี้ขอพาเพื่อนๆ ไปตะลุยร้านอาหารสุดลึกลับที่ซ่อนตัวอยู่ในซอยเล็กๆ รสชาติจัดจ้านถึงใจ บอกเลยว่าไม่ผิดหวังแน่นอน!",
        "subscribe" : "อิมมี่ที่extrovert",
        "profile" : "",
        "restaurantImage" : "Foodi/Logo/PorkHeaA.jpg",
        "restaurantName" : "ขาหมูเฮียเอ - ลาดพร้าว 87",
        "restaurantCategory" : "ร้านอาหาร"
    },{
        "id" : "0002",
        "image1" : "Foodi/Shabuu.JPG",
        "image2" : "",
        "image3" : "",
        "title" : "Todayหลินจะมากินชาบูค่า",
        "description" : "ชาบูบุฟเฟต์ที่ถูกและดีมีอยู่จริง! หลินขอมาแนะนำร้านลับที่วัตถุดิบพรีเมียม น้ำซุปหอมอร่อยสุด ๆ สายบุฟเฟต์ห้ามพลาด!",
        "subscribe" : "หลินที่ชอบหิวงัยย",
        "profile" : "",
        "restaurantImage" : "Foodi/Logo/MoMo.png",
        "restaurantName" : "Mo Mo Paradise - สาขา Central Eastville",
        "restaurantCategory" : "ชาบู / บุฟเฟ่ต์"
    },{
        "id" : "0003",
        "image1" : "Foodi/Bannbann.JPG",
        "image2" : "",
        "image3" : "",
        "title" : "เมนูบ้านๆ รสชาติพระนคร",
        "description" : "ร้านอาหารไทยรสชาติดั้งเดิม เหมือนคุณยายทำให้กิน มีทั้งแกงส้ม แกงเขียวหวาน และเมนูหากินยาก รับรองอร่อยจนน้ำตาไหล 🤤",
        "subscribe" : "เตเต้โก๋จัด",
        "profile" : "",
        "restaurantImage" : "Foodi/Logo/Sorn.jpg",
        "restaurantName" : "ศรณ์ - สุขุมวิท 26",
        "restaurantCategory" : "ร้านอาหารไทย"
    },{
        "id" : "0004",
        "image1" : "Foodi/Curry1.JPG",
        "image2" : "Foodi/Curry2.jpg",
        "image3" : "",
        "title" : "ทลายกรอบแกงกะหรี่แบบเดิมๆ!",
        "description" : "เบื่อแกงกะหรี่ญี่ปุ่นแบบเดิม ๆ ไหม? ร้านนี้เขามีแกงกะหรี่ฟิวชั่นที่ใส่เครื่องเทศแบบจัดเต็ม! เข้มข้น หอมเครื่องเทศ ไม่เหมือนใครจริง ๆ",
        "subscribe" : "วิววี่เองงค้าบบ",
        "profile" : "",
        "restaurantImage" : "Foodi/Logo/GoldCurry.jpg",
        "restaurantName" : "Gold Curry Bangkok Thaniya - สีลม 7",
        "restaurantCategory" : "ร้านอาหารญี่ปุ่น"
    },{
        "id" : "0005",
        "image1" : "Foodi/Dessert1.jpg",
        "image2" : "Foodi/Dessert2.jpg",
        "image3" : "",
        "title" : "หนึบเพลินเกินห้ามใจ😍",
        "description" : "ขนมหวานสุดหนึบที่กำลังฮิต! บราวนี่หนึบหนับ เคี้ยวเพลินจนหยุดไม่ได้ ใครสายขนมหวานต้องมาลองด่วน!",
        "subscribe" : "ติ๋มเติ๋ม",
        "profile" : "",
        "restaurantImage" : "Foodi/Logo/UnrivaledCake.jpg",
        "restaurantName" : "Unrivaled Cake - โชคชัย 4",
        "restaurantCategory" : "ขนมปัง / เบเกอรี่"
    },{
        "id" : "0006",
        "image1" : "Foodi/fry2.jpg",
        "image2" : "Foodi/fry1.jpg",
        "image3" : "",
        "title" : "ชาวชีสห้ามพลาด! พิกัดสำหรับชาวชีสในกรุงเทพ",
        "description" : "วันนี้จะพามาดูพิกัดร้านทอดในกรุงเทพฯ ที่ดีที่สุด! ที่บอกได้เลยว่าทั้งยืดด เยิ้มมม กรอบนอกนุ่มใน ฟินทุกคำ ถูกใจสายชีส",
        "subscribe" : "สุดหล่อออ",
        "profile" : "",
        "restaurantImage" : "Foodi/Logo/PullMeCheese.jpg",
        "restaurantName" : "Pull Me Cheese - บรรทัดทอง",
        "restaurantCategory" : "ของทอด"
    },{
        "id" : "0007",
        "image1" : "Foodi/allfry.jpg",
        "image2" : "",
        "image3" : "",
        "title" : "ต้องกิน! ก่อนโลกล่มสลาย",
        "description" : "เมนูที่ต้องลองก่อนตาย! รสชาติที่ไม่เหมือนใคร อาจจะทำให้ติดใจจนลืมไม่ลงก็ได้ ชื่อเมนูว่า Superior Fried รวมของทอดที่หาได้ทั่วไป แต่รสชาติหาไม่ได้ทั้วไปแน่นอน",
        "subscribe" : "ลุงโจอาถรรพ์",
        "profile" : "",
        "restaurantImage" : "Foodi/Logo/FryerFried.jpg",
        "restaurantName" : "FryerFried - สาขา Terminal 21 อโศก",
        "restaurantCategory" : "ของทอด"
    },{
        "id" : "0008",
        "image1" : "Foodi/Itim1.jpg",
        "image2" : "Foodi/Itim2.jpg",
        "image3" : "Foodi/Itim3.jpg",
        "title" : "พื้นที่ของเด็กอ้วงง",
        "description" : "ไอติมที่ว่าหายาก ก็หาเจอได้ที่นี่ มีไอติมจากทั่วทั้งโลกเปรียบดั่งเป็นทวีปที่ 8 แห่งไอติมสมกับชื่อร้านจริงๆ แม้แต่ดูไบที่เพิ่งทำขายก็มีอะแก เริศเกิ้นนน💅",
        "subscribe" : "ปีเต๋อ ปร้าคเกร๋",
        "profile" : "",
        "restaurantImage" : "Foodi/Logo/8thContinent.jpg",
        "restaurantName" : "The 8th Continent - ศูนย์การค้า EmQuartier",
        "restaurantCategory" : "ไอศกรีม"
    }
];

// =================================================================
// 2. ฟังก์ชันช่วย: ดึงค่า Query Parameter จาก URL
// (เช่น อ่านค่า '0008' จาก URL ที่มี ?id=0008)
// =================================================================
function getQueryParameter(name) {
    // สร้าง Object ที่ช่วยจัดการ URL ได้ง่ายขึ้น
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
}

// =================================================================
// 3. ฟังก์ชันหลักสำหรับโหลดและแสดงข้อมูลจาก JSON (เหมือนเดิม)
// =================================================================
// ตัวแปรที่ต้องใช้ในขอบเขต Global (นอก DOMContentLoaded)
let currentIndex = 0;
let currentImageURLs = [];
const sliderWrapper = document.querySelector('.slider-wrapper');
const prevArrow = document.querySelector('.prev-arrow');
const nextArrow = document.querySelector('.next-arrow');
const captionDotsContainer = document.querySelector('.caption-dots');
const restImage = document.querySelector('.restaurant-image');

function loadPostData(postId) {
    const post = allPostsData.find(p => p.id === postId);

    if (!post) {
        console.error(`Post ID ${postId} not found! Loading default post (0001) instead.`);
        // หากไม่พบ ID ที่ส่งมา ให้โหลดโพสต์แรกแทน (ถ้ามี)
        loadPostData('0001'); 
        return;
    }

    // 2. นำข้อมูลไปใส่ใน Element ต่างๆ
    document.querySelector('.header-username').textContent = post.subscribe;
    document.querySelector('.post-title').textContent = post.title;
    
    const defaultDescription = "ไม่มีคำอธิบายเพิ่มเติมสำหรับโพสต์นี้";
    document.querySelector('.post-description').textContent = post.description || defaultDescription;

    // 3. เตรียม URL รูปภาพ
    const imageURLs = [];
    if (post.image1) imageURLs.push(post.image1);
    if (post.image2) imageURLs.push(post.image2);
    if (post.image3) imageURLs.push(post.image3);

    // 4. นำข้อมูลไปใส่ใน Element ร้านของโพสต์
    document.querySelector('.restaurant-name').textContent = post.restaurantName ;
    document.querySelector('.restaurant-category').textContent = post.restaurantCategory ;
    restImage.src = post.restaurantImage;


    // 5. เรียกฟังก์ชัน Slider ด้วย URL ที่กรองแล้ว
    setupImageSlider(imageURLs);
}

function setupImageSlider(imageURLs) {
    currentImageURLs = imageURLs;
    currentIndex = 0;
    sliderWrapper.innerHTML = '';
    
    const totalImages = currentImageURLs.length;
    
    currentImageURLs.forEach((url, index) => {
        const img = document.createElement('img');
        img.src = url;
        img.alt = `Slide ${index + 1}`;
        img.classList.add('slider-image');
        sliderWrapper.appendChild(img);
    });

    if (totalImages > 1) {
        prevArrow.style.display = 'flex';
        nextArrow.style.display = 'flex';
        captionDotsContainer.style.display = 'flex';
        updateSlider();
    } else {
        prevArrow.style.display = 'none';
        nextArrow.style.display = 'none';
        captionDotsContainer.style.display = 'none';
        if (totalImages === 1) {
            updateSlider();
        }
    }
}

function updateSlider() {
    const sliderImages = sliderWrapper.querySelectorAll('.slider-image');
    if (sliderImages.length === 0) return;

    sliderImages.forEach(img => img.classList.remove('active'));
    
    if (sliderImages[currentIndex]) {
        sliderImages[currentIndex].classList.add('active');
    }

    updateDots(sliderImages.length);
}

function updateDots(totalImages) {
    captionDotsContainer.innerHTML = ''; 
    if (totalImages <= 1) return; 
    
    for(let index = 0; index < totalImages; index++) {
        const dot = document.createElement('span');
        dot.classList.add('dot');
        if (index === currentIndex) {
            dot.classList.add('active');
        }
        dot.addEventListener('click', () => {
            currentIndex = index;
            updateSlider();
        });
        captionDotsContainer.appendChild(dot);
    }
}


document.addEventListener('DOMContentLoaded', () => {
    // =================================================================
    // 4. จุดเริ่มต้นการทำงาน: ดึง ID จาก URL แล้วโหลดข้อมูล
    // =================================================================
    const postIdFromURL = getQueryParameter('id'); 
    
    if (postIdFromURL) {
        // ถ้ามี ID ใน URL ให้โหลดข้อมูลตาม ID นั้น
        loadPostData(postIdFromURL); 
    } else {
        // ถ้าไม่มี ID ใน URL (เช่น เข้าหน้า feedpost.html ตรงๆ) ให้โหลดโพสต์เริ่มต้น
        console.warn("No Post ID specified in URL. Loading default post 0001.");
        loadPostData('0001');
    }
    
    // -------------------------------------------------------------------
    // --- Logic ส่วน Slider Arrow (ต้องอัปเดตให้ใช้ totalImages จาก Global) ---
    // -------------------------------------------------------------------
    const totalImages = () => currentImageURLs.length;

    if (nextArrow) {
        nextArrow.addEventListener('click', () => {
            if (totalImages() > 1) {
                currentIndex = (currentIndex + 1) % totalImages();
                updateSlider();
            }
        });
    }

    if (prevArrow) {
        prevArrow.addEventListener('click', () => {
            if (totalImages() > 1) {
                currentIndex = (currentIndex - 1 + totalImages()) % totalImages();
                updateSlider();
            }
        });
    }
    
    // -------------------------------------------------------------------
    // --- Logic ส่วนอื่นๆ (Bottom Nav, Like, Follow, Save) --- (เหมือนเดิม)
    // -------------------------------------------------------------------
    const navItems = document.querySelectorAll('.bottom-nav .nav-item');

    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
        });
    });

    const followButton = document.querySelector('.follow-button');
    if (followButton) {
        followButton.addEventListener('click', () => {
            if (followButton.textContent === 'ติดตาม') {
                followButton.textContent = 'กำลังติดตาม';
                followButton.style.backgroundColor = '#ccc';
                followButton.style.color = '#333';
            } else {
                followButton.textContent = 'ติดตาม';
                followButton.style.backgroundColor = 'var(--primary-color)';
                followButton.style.color = '#fff';
            }
        });
    }

    const likeButton = document.querySelector('.post-actions .far.fa-heart');
    const likeCount = document.querySelector('.post-actions .action-item .count');
    let isLiked = false;

    if (likeButton && likeCount) {
        likeButton.addEventListener('click', () => {
            let currentCount = parseInt(likeCount.textContent);
            if (isLiked) {
                likeButton.classList.remove('fas');
                likeButton.classList.add('far');
                likeButton.style.color = 'var(--dark-gray)';
                likeCount.textContent = currentCount - 1;
            } else {
                likeButton.classList.remove('far');
                likeButton.classList.add('fas');
                likeButton.style.color = 'red';
                likeCount.textContent = currentCount + 1;
            }
            isLiked = !isLiked;
        });
    }

    const saveButton = document.querySelector('.post-actions .save-button .far.fa-bookmark');
    let isSaved = false;

    if (saveButton) {
        saveButton.addEventListener('click', () => {
            if (isSaved) {
                saveButton.classList.remove('fas');
                saveButton.classList.add('far');
                saveButton.style.color = 'var(--dark-gray)';
            } else {
                saveButton.classList.remove('far');
                saveButton.classList.add('fas');
                saveButton.style.color = 'var(--primary-color)';
            }
            isSaved = !isSaved;
        });
    }
});