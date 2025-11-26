document.addEventListener('DOMContentLoaded', () => {
    const sheet = document.getElementById('bottomSheet'); 
    const handle = sheet.querySelector('.sheet-handle');
    const container = sheet.closest('.mobile-container'); 

    let isDragging = false;
    let startY = 0;
    let sheetInitialY = 0; 

    const getVhInPx = (vh) => container.clientHeight * (parseFloat(vh) / 100);

    const FULL_HEIGHT_VH = getComputedStyle(document.documentElement).getPropertyValue('--sheet-full-height');
    const PEEK_HEIGHT_VH = getComputedStyle(document.documentElement).getPropertyValue('--sheet-peek-height');
    const MIN_HEIGHT_VH = getComputedStyle(document.documentElement).getPropertyValue('--sheet-min-height');
    
    const FULL_Y = getVhInPx(100) - getVhInPx(parseFloat(FULL_HEIGHT_VH)); 
    const PEEK_Y = getVhInPx(100) - getVhInPx(parseFloat(PEEK_HEIGHT_VH)); 
    const CLOSED_Y = getVhInPx(100) - getVhInPx(parseFloat(MIN_HEIGHT_VH)); 

    sheet.style.transform = `translateY(${PEEK_Y}px)`;
    sheet.dataset.state = 'peek'; 

    function getTransformY(element) {
        const style = window.getComputedStyle(element);
        const matrix = new DOMMatrix(style.transform);
        return matrix.m42;
    }

    handle.addEventListener('mousedown', startDrag);
    handle.addEventListener('touchstart', startDrag);

    function startDrag(e) {
        isDragging = true;
        e.preventDefault(); 
        
        startY = e.clientY || e.touches[0].clientY; 

        sheetInitialY = getTransformY(sheet); 

        sheet.style.transition = 'none';

        document.addEventListener('mousemove', onDrag);
        document.addEventListener('mouseup', endDrag);
        document.addEventListener('touchmove', onDrag);
        document.addEventListener('touchend', endDrag);
    }

    function onDrag(e) {
        if (!isDragging) return;

        const currentY = e.clientY || e.touches[0].clientY; 
        const diffY = currentY - startY; 
        
        let newY = sheetInitialY + diffY;
        
        newY = Math.max(FULL_Y, newY);
        
        newY = Math.min(CLOSED_Y, newY); 

        sheet.style.transform = `translateY(${newY}px)`;
    }

    function endDrag() {
        if (!isDragging) return;
        isDragging = false;

        sheet.style.transition = 'transform 0.3s ease-out'; 

        const currentY = getTransformY(sheet);
        let targetY;
        let targetState;

        if (Math.abs(currentY - FULL_Y) < Math.abs(currentY - PEEK_Y)) {
            targetY = FULL_Y;
            targetState = 'full';
        } else if (Math.abs(currentY - PEEK_Y) < Math.abs(currentY - CLOSED_Y)) {
            targetY = PEEK_Y;
            targetState = 'peek';
        } else {
            targetY = CLOSED_Y;
            targetState = 'closed';
        }

        sheet.style.transform = `translateY(${targetY}px)`;
        sheet.dataset.state = targetState;

        document.removeEventListener('mousemove', onDrag);
        document.removeEventListener('mouseup', endDrag);
        document.removeEventListener('touchmove', onDrag);
        document.removeEventListener('touchend', endDrag);
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const sheet = document.getElementById('bottomSheet'); 
    const handle = sheet.querySelector('.sheet-handle');
    const container = sheet.closest('.mobile-container'); 

    let isDragging = false;
    let startY = 0;
    let sheetInitialY = 0; 

    const getVhInPx = (vh) => container.clientHeight * (parseFloat(vh) / 100);

    const FULL_HEIGHT_VH = getComputedStyle(document.documentElement).getPropertyValue('--sheet-full-height');
    const PEEK_HEIGHT_VH = getComputedStyle(document.documentElement).getPropertyValue('--sheet-peek-height');
    const MIN_HEIGHT_VH = getComputedStyle(document.documentElement).getPropertyValue('--sheet-min-height');
    
    const FULL_Y = getVhInPx(100) - getVhInPx(parseFloat(FULL_HEIGHT_VH));
    const PEEK_Y = getVhInPx(100) - getVhInPx(parseFloat(PEEK_HEIGHT_VH)); 
    const CLOSED_Y = getVhInPx(100) - getVhInPx(parseFloat(MIN_HEIGHT_VH)); 

    sheet.style.transform = `translateY(${PEEK_Y}px)`;
    sheet.dataset.state = 'peek'; 

    function getTransformY(element) {
        const style = window.getComputedStyle(element);
        const matrix = new DOMMatrix(style.transform);
        return matrix.m42;
    }

    handle.addEventListener('mousedown', startDrag);
    handle.addEventListener('touchstart', startDrag);

    function startDrag(e) {
        isDragging = true;
        e.preventDefault(); 
        startY = e.clientY || e.touches[0].clientY; 
        sheetInitialY = getTransformY(sheet); 
        sheet.style.transition = 'none';
        document.addEventListener('mousemove', onDrag);
        document.addEventListener('mouseup', endDrag);
        document.addEventListener('touchmove', onDrag);
        document.addEventListener('touchend', endDrag);
    }

    function onDrag(e) {
        if (!isDragging) return;
        const currentY = e.clientY || e.touches[0].clientY; 
        const diffY = currentY - startY; 
        let newY = sheetInitialY + diffY;
        newY = Math.max(FULL_Y, newY);
        newY = Math.min(CLOSED_Y, newY); 
        sheet.style.transform = `translateY(${newY}px)`;
    }

    function endDrag() {
        if (!isDragging) return;
        isDragging = false;
        sheet.style.transition = 'transform 0.3s ease-out'; 
        const currentY = getTransformY(sheet);
        let targetY;
        let targetState;

        if (Math.abs(currentY - FULL_Y) < Math.abs(currentY - PEEK_Y)) {
            targetY = FULL_Y;
            targetState = 'full';
        } else if (Math.abs(currentY - PEEK_Y) < Math.abs(currentY - CLOSED_Y)) {
            targetY = PEEK_Y;
            targetState = 'peek';
        } else {
            targetY = CLOSED_Y;
            targetState = 'closed';
        }
        sheet.style.transform = `translateY(${targetY}px)`;
        sheet.dataset.state = targetState;

        document.removeEventListener('mousemove', onDrag);
        document.removeEventListener('mouseup', endDrag);
        document.removeEventListener('touchmove', onDrag);
        document.removeEventListener('touchend', endDrag);
    }

    const filterButtons = document.querySelectorAll('.filter-btn');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));

            btn.classList.add('active');
        });
    });
});

// ค้นหาในแผนที่
const input = document.getElementById('Search-Input');
const iframe = document.getElementById('Map-frame');
let timeoutId; // ตัวแปรสำหรับจับเวลา

input.addEventListener('input', function (e) {
    // ทุกครั้งที่พิมพ์ จะล้างเวลาเก่าทิ้ง
    clearTimeout(timeoutId);

    // ตั้งเวลาใหม่ อีก 1 วินาที (1000ms) ให้ทำงาน
    timeoutId = setTimeout(() => {
        const query = e.target.value;
        if (query.trim() !== "") {
            updateMap(query);
        }
    }, 1800); // <-- ปรับเวลาตรงนี้ (1000 = 1 วินาที)
});

function updateMap(keyword) {
    const encodedQuery = encodeURIComponent(keyword);
    const newUrl = `https://maps.google.com/maps?q=${encodedQuery}&t=&z=13&ie=UTF8&iwloc=&output=embed`;
    iframe.src = newUrl;
}