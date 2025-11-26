document.addEventListener('DOMContentLoaded', () => {
    
    // --------------------------------------------------
    // 1. จัดการการคลิกที่ Tab Header (ทั้งเมือง / ใกล้คุณ)
    // --------------------------------------------------
    const tabOptions = document.querySelectorAll('.tab-option');

    tabOptions.forEach(option => {
        option.addEventListener('click', function(e) {
            // ⭐ เพิ่มเงื่อนไข: สลับคลาส active เฉพาะถ้าไม่ใช่ Link (คือเป็น div)
            if (this.tagName === 'DIV') { 
                tabOptions.forEach(opt => opt.classList.remove('active'));
                this.classList.add('active');
                console.log(`Tab ถูกเลือก: ${this.textContent.trim()}`);
            }
        });
    });

    // --------------------------------------------------
    // 2. จัดการการคลิกที่ Navigation Bar ด้านล่าง
    // --------------------------------------------------
    const navItems = document.querySelectorAll('.bottom-nav .nav-item');

    navItems.forEach(item=> {
        item.addEventListener('click', function(e) {
            e.preventDefault(); 
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
            console.log('ปุ่มเมนูด้านล่างถูกคลิก');
        });
    });

    // --------------------------------------------------
    // 3. จัดการการคลิกที่ปุ่ม Like (หัวใจ)
    // --------------------------------------------------
    const likeButtons = document.querySelectorAll('.like-button');

    likeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const likeCountElement = this.previousElementSibling; 
            let currentCount = parseInt(likeCountElement.textContent);

            if (this.classList.contains('active')) {
                // ยกเลิกไลค์
                this.classList.remove('active');
                this.classList.remove('fas'); 
                this.classList.add('far'); // เปลี่ยนเป็นหัวใจว่าง
                currentCount--;
                console.log('ยกเลิกถูกใจ');
            } else {
                // กดไลค์
                this.classList.add('active');
                this.classList.remove('far');
                this.classList.add('fas'); // เปลี่ยนเป็นหัวใจทึบ
                currentCount++;
                console.log('กดถูกใจ!');
            }
            likeCountElement.textContent = currentCount;
        });
    });
    
    // --------------------------------------------------
    // 4. จัดการการคลิกที่ Profile (ข้างชื่อใน Card)
    // --------------------------------------------------
    const profileButtons = document.querySelectorAll('.user-profile.clickable');

    profileButtons.forEach(profile => {
        profile.addEventListener('click', function(e) {
            e.preventDefault(); 
            
            const username = this.querySelector('.username').textContent;
            console.log(`คลิกที่โปรไฟล์ของ: ${username.trim()} (จำลองการเปลี่ยนไปหน้าโปรไฟล์)`);
        });
    });

    // --------------------------------------------------
    // 5. จัดการการคลิกที่ปุ่มค้นหาและ Search Bar (ฟังก์ชันใหม่)
    // --------------------------------------------------
    const searchButton = document.querySelector('.search-button');
    const searchBar = document.querySelector('.search-bar');
    const searchInput = document.querySelector('.search-input');
    const closeSearch = document.querySelector('.close-search');

    searchButton.addEventListener('click', function() {
        // เมื่อคลิกปุ่มค้นหา ให้แสดงแถบค้นหา
        searchBar.classList.remove('hidden');
        searchInput.focus(); // โฟกัสไปที่ช่องพิมพ์ทันที
        console.log('เปิดแถบค้นหา');
    });

    closeSearch.addEventListener('click', function() {
        // เมื่อคลิกปุ่มปิด (X) ให้ซ่อนแถบค้นหา
        searchBar.classList.add('hidden');
        searchInput.value = ''; // ล้างช่องพิมพ์
        console.log('ปิดแถบค้นหา');
    });
});