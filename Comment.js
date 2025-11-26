const bottomSheet = document.getElementById('bottomSheet');
const overlay = document.getElementById('overlay');
const dragHeader = document.getElementById('dragHeader');

let startY, isDragging = false;
let sheetHeight;

// เปิด/ปิด
function openSheet() {
    bottomSheet.classList.add('show');
    overlay.classList.add('show');
    sheetHeight = bottomSheet.offsetHeight;
}

function closeSheet() {
    bottomSheet.classList.remove('show');
    overlay.classList.remove('show');
    setTimeout(() => { bottomSheet.style.transform = ''; }, 300);
}

    // --- ฟังก์ชันตัวกลาง (Helper) เพื่อหาค่า Y ไม่ว่าจะมาจากเมาส์หรือนิ้ว ---
const getClientY = (e) => {
    return e.touches ? e.touches[0].clientY : e.clientY;
}

// 1. เริ่มลาก (Start)
const dragStart = (e) => {
    isDragging = true;
    startY = getClientY(e);
    bottomSheet.style.transition = 'none'; // ปิด Animation ชั่วคราว
}

// 2. กำลังลาก (Move)
const dragMove = (e) => {
    if (!isDragging) return;
            
    // ป้องกัน mouse เลือก text
    e.preventDefault(); 

    const currentY = getClientY(e);
    const deltaY = currentY - startY;

    if (deltaY > 0) {
        // ลากลง
        bottomSheet.style.transform = `translateY(${deltaY}px)`;
    } else {
        // ลากขึ้น (ใส่แรงต้าน)
        bottomSheet.style.transform = `translateY(${deltaY * 0.2}px)`;
    }
}

    // 3. ปล่อย (End)
const dragEnd = (e) => {
    if (!isDragging) return;
    isDragging = false;
    bottomSheet.style.transition = 'transform 0.3s ease-out';

    // คำนวณตำแหน่งล่าสุด (สำหรับ Mouse ต้องใช้ event เก่า หรือ logic อื่น แต่ในที่นี้ใช้ transform ที่ค้างอยู่ดูจะง่ายกว่า)
    // แต่เพื่อความแม่นยำ เราจะดูจาก Style ที่เปลี่ยนไป
const transformValue = bottomSheet.style.transform;
const translateY = parseInt(transformValue.replace(/[^\d.]/g, '')); // ดึงตัวเลขออกมา

        // ถ้าลากลงมาเกิน 100px (หรือจะใช้ % ก็ได้) ให้ปิด
    if (translateY > 100) {
        closeSheet();
    } else {
        // ดีดกลับ
        bottomSheet.style.transform = '';
    }
}

// --- Event Listeners (จับคู่ทั้ง Mouse และ Touch) ---
        
// Mouse Events
dragHeader.addEventListener('mousedown', dragStart);
document.addEventListener('mousemove', dragMove);
document.addEventListener('mouseup', dragEnd);

// Touch Events
dragHeader.addEventListener('touchstart', dragStart);
document.addEventListener('touchmove', dragMove);
document.addEventListener('touchend', dragEnd);