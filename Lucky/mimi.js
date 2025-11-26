/**
 * ====================================================================
 * MIMI.JS - ระบบ Gachapon (จุ่ม) และจัดการหน้า Lucky
 * * Concept:
 * - ผู้ใช้กดจุ่มได้สูงสุด 2 ครั้ง (MAX_PRESSES)
 * - รีเซ็ตสิทธิ์ทุกๆ 6 ชั่วโมง (RESET_HOURS)
 * - เก็บข้อมูลสถานะลง LocalStorage เพื่อให้ปิดหน้าเว็บแล้วค่าไม่หาย
 * ====================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. CONFIG & DATA (ค่าคงที่และข้อมูล)
    // ==========================================
    
    // ตั้งค่าระบบที่นี่ (แก้ที่เดียวมีผลทั้งระบบ)
    const CONFIG = {
        MAX_PRESSES: 2,         // จำนวนสิทธิ์การกดสูงสุดต่อรอบ
        RESET_HOURS: 6,         // ระยะเวลารีเซ็ตรอบ (ชั่วโมง)
        ANIMATION_DURATION: 500 // เวลาในการเขย่า (มิลลิวินาที) ต้องตรงกับ CSS
    };

    // ข้อมูลการ์ดที่จะแสดงผล (Mock Data)
    // ถ้าต่อ Database จริง ให้เปลี่ยนส่วนนี้เป็นการ Fetch API
    const CARD_DATA = {
        // การ์ดที่จะได้เมื่อกดครั้งแรก (เหลือ 1 สิทธิ์)
        card1: {
            shopName: "กวยจั๊บชากังฟู",
            title: "น...นี่มัน **คนอัปโชค**!!",
            img: "Image/Food/Kruyjub.jpeg", // พาธรูปภาพ
            desc1: "ชีวิตช่วงนี้ของคุณไม่ค่อยจะดี พบเจออุปสรรคบ่อยครั้ง<br>แถมคุณยังมีแนวโน้มที่จะได้จ่ายเงินก้อนโต!?",
            desc2: "แต่ไม่ต้องห่วง!! แค่คุณมาที่ร้าน ***<br>ให้อาหารช่วยปลอบโยนจิตใจที่แสนเปราะบางของคุณ",
            distance: "ระยะทาง 1.83 กม.",
            shopID: 17
        },
        // การ์ดที่จะได้เมื่อกดครั้งที่สอง (เหลือ 0 สิทธิ์)
        card2: {
            shopName: "เจ๊หงส์ตำแหลก!",
            title: "อ...อ๊ะ! นี่มัน **คนนำโชค**!!",
            img: "Image/Food/Somtum.jpeg",
            desc1: "ดูเหมือนช่วงนี้ดวงของคุณกำลังจะดีขึ้นแบบก้าวกระโดด<br>โชคลาภกำลังจะมาเยือน คุณจะได้เงินก้อนใหญ่!",
            desc2: "เพื่อเป็นการเสริมดวงชะตาให้ปังยิ่งกว่าเดิม<br>รีบมาที่ร้าน เจ๊หงส์ตำแหลก! ให้ดวงคุณพุ่งไปถึงขีดสุด!!",
            distance: "ระยะทาง 0.95 กม.",
            shopID: 22
        }
    };

    // ==========================================
    // 2. DOM ELEMENTS (ตัวแปรเชื่อมต่อ HTML)
    // ==========================================
    // รวมไว้ใน object ชื่อ 'ui' เพื่อความเป็นระเบียบและเรียกใช้ง่าย
    const ui = {
        actionButton: document.querySelector(".action-button"),     // ปุ่มกดจุ่ม
        statusInfo: document.querySelector(".status-info"),         // ข้อความแสดงสถานะ/เวลา
        drawingContainer: document.querySelector(".drawing-container"), // กล่องแสดงรูปเซียมซี/การ์ด
        appContainer: document.querySelector(".app-container"),     // คอนเทนเนอร์หลัก (ใช้เปลี่ยนพื้นหลัง)
        headerSection: document.querySelector(".header-section"),   // ส่วนหัวด้านบน (จะซ่อนเมื่อได้การ์ด)
        testResetButton: document.getElementById("test-reset-button"), // ปุ่มลับสำหรับ Test
        navIcons: document.querySelectorAll(".nav-icon")            // ไอคอนเมนูด้านล่าง
    };

    // ตัวแปร Global State (ใช้เก็บ ID ของ setInterval เพื่อสั่งหยุดเวลาได้)
    let countdownInterval;

    // ==========================================
    // 3. INITIALIZATION (เริ่มระบบ)
    // ==========================================
    /**
     * ฟังก์ชันเริ่มต้นทำงานเมื่อโหลดหน้าเว็บ
     * 1. ตรวจสอบว่าถึงเวลารีเซ็ตหรือยัง
     * 2. อัปเดตหน้าจอตามข้อมูลล่าสุด
     * 3. ผูก Event Listener (ปุ่มกดต่างๆ)
     */
    function initializeApp() {
        console.log("App Initializing...");
        
        checkResetTime();       // เช็คเวลา
        updateUI();            // วาดหน้าจอ
        setupEventListeners(); // รอรับการกดปุ่ม
        
        // ถ้ามีเวลานับถอยหลังค้างอยู่ ให้เริ่มนับต่อทันที
        const nextReset = localStorage.getItem('nextResetTime');
        if (nextReset) {
            startCountdown(parseInt(nextReset));
        }
    }

    /**
     * ตรวจสอบว่า "หมดเวลา" รอบเดิมหรือยัง
     * ถ้าหมดแล้ว -> รีเซ็ตสิทธิ์การกดกลับมาเต็ม (MAX_PRESSES)
     */
    function checkResetTime() {
        const storedResetTime = localStorage.getItem('nextResetTime');
        const now = Date.now();

        // กรณี: ไม่เคยเข้าเว็บมาก่อน หรือ เวลาปัจจุบันเลยกำหนดรีเซ็ตแล้ว
        if (!storedResetTime || now >= parseInt(storedResetTime)) {
            console.log("System Reset: เริ่มรอบใหม่");
            localStorage.setItem('pressCount', CONFIG.MAX_PRESSES);
            localStorage.setItem('nextResetTime', calculateNextResetTimestamp());
        }
    }

    // ==========================================
    // 4. LOGIC & HANDLERS (ตรรกะการทำงาน)
    // ==========================================
    
    /**
     * ทำงานเมื่อกดปุ่ม "จุ่มเลย!!"
     */
    function handleDrawAction() {
        const currentPresses = getRemainingPresses();

        // Safety Check: ถ้าสิทธิ์หมดแล้วห้ามกดต่อ
        if (currentPresses <= 0) {
            alert("จุ่มของคุณหมดแล้ว! กรุณารอรอบถัดไป");
            return;
        }

        // 1. คำนวณว่าจะได้การ์ดใบไหน (ตามจำนวนสิทธิ์ที่เหลือ)
        const cardToShow = getCardData(currentPresses);

        // 2. สั่งเล่น Animation เขย่า
        ui.drawingContainer.classList.add("shake-active");

        // 3. รอเวลา Animation จบ (500ms) ค่อยแสดงผล
        setTimeout(() => {
            // หยุดเขย่า
            ui.drawingContainer.classList.remove("shake-active");

            // ตัดสิทธิ์และบันทึกลงเครื่อง
            const newPresses = currentPresses - 1;
            localStorage.setItem('pressCount', newPresses);

            // อัปเดตหน้าจอ UI
            updateUI();
            
            // แสดงผลการ์ด
            if (cardToShow) {
                renderCardToDOM(cardToShow);
            } else {
                // กรณีกัน Error (ไม่ควรเกิดขึ้นถ้า Config ถูก)
                console.error("Card data not found for press count:", currentPresses);
                renderCardToDOM({ shopName: "Error", title: "Error", img: "", desc1: "เกิดข้อผิดพลาด", desc2: "", distance: "", shopID: 0 });
            }

        }, CONFIG.ANIMATION_DURATION);
    }

    /**
     * เลือกข้อมูลการ์ดตามจำนวนครั้งที่กด
     * @param {number} remainingPresses - จำนวนครั้งที่เหลือ (2 หรือ 1)
     */
    function getCardData(remainingPresses) {
        if (remainingPresses === 2) return CARD_DATA.card1;
        if (remainingPresses === 1) return CARD_DATA.card2;
        return null; // กรณีอื่นๆ
    }

    /**
     * ดึงจำนวนครั้งที่เหลือจาก LocalStorage
     * @returns {number} จำนวนครั้ง (default = 0)
     */
    function getRemainingPresses() {
        return parseInt(localStorage.getItem('pressCount') || 0);
    }

    // ==========================================
    // 5. UI UPDATES & RENDERING (การแสดงผล)
    // ==========================================

    /**
     * อัปเดตข้อความและสถานะปุ่มบนหน้าจอ
     */
    function updateUI() {
        const pressesLeft = getRemainingPresses();
        
        // 1. แสดงข้อความสถานะ (คงเวลาเดิมไว้กันกระตุก)
        const currentTimerText = ui.statusInfo.querySelector('.timer')?.textContent || "...";
        ui.statusInfo.innerHTML = `เหลืออีก ${pressesLeft} จุ่ม <br> <span class="timer">${currentTimerText}</span>`;
        ui.statusInfo.style.visibility = 'visible';

        // 2. ถ้ามีการ์ดโชว์อยู่ (คือจุ่มเสร็จแล้ว) ให้ซ่อนตัวนับเวลาไปก่อนจะได้ไม่รก
        if (ui.drawingContainer.querySelector('.gold-card')) {
            const timerSpan = ui.statusInfo.querySelector('.timer');
            if (timerSpan) timerSpan.style.display = 'none';
        }

        // 3. ปิด/เปิด ปุ่มกดตามจำนวนสิทธิ์
        if (pressesLeft == 0) {
            ui.actionButton.disabled = true;
            ui.actionButton.textContent = "จุ่มหมดแล้ว";
        } else {
            ui.actionButton.disabled = false;
            ui.actionButton.textContent = "จุ่มเลย!!";
        }
    }

    /**
     * สร้าง HTML การ์ดและนำไปใส่ในหน้าเว็บ
     * @param {object} cardData - ข้อมูลที่จะแสดง
     */
    function renderCardToDOM(cardData) {
        // ซ่อน Header Pill
        if (ui.headerSection) ui.headerSection.style.display = "none";
        
        // ⭐ ปรับ HTML: สร้าง Wrapper มาหุ้มรูป Stick คู่กับ Card
        ui.drawingContainer.innerHTML = `
            <div class="result-layout">
                <div class="stick-side">
                    <img src="image/lucky/IMG_7637.png" class="mini-stick">
                </div>

                <div class="gold-card">
                    <div class="card-header">
                        <div class="shop-name">${cardData.shopName}</div>
                        <div class="shop-id">#${cardData.shopID}</div>
                    </div>
                    <div class="rating">
                        ${'<span class="star">★</span>'.repeat(5)}
                    </div>
                    <div class="image-placeholder">
                        <img src="${cardData.img}" style="width:100%; height:100%; object-fit:cover; border-radius:4px;">
                    </div>
                    <div class="content-box">
                        <h3 class="card-title">${cardData.title}</h3>
                        <p class="card-desc">${cardData.desc1}</p>
                        <p class="card-desc">${cardData.desc2}</p>
                        <div class="divider"></div>
                        <div class="card-footer">
                            <span class="distance">${cardData.distance}</span>
                            <a href="#" class="link-btn">ไปที่ร้านเลย!</a>
                        </div>
                    </div>
                </div>
            </div>`;

            // เช็คจำนวนรอบที่เหลือจากการสุ่ม
            const pressesLeft = getRemainingPresses();
            if (pressesLeft == 0) {
            ui.actionButton.disabled = true;
            ui.actionButton.textContent = "จุ่มหมดแล้ว";
            } else {
            ui.actionButton.disabled = false;
            ui.actionButton.textContent = "อาจจะยัง";;
            }
    }

    // ==========================================
    // 6. UTILITIES (ฟังก์ชันช่วยคำนวณ)
    // ==========================================

    /**
     * คำนวณเวลา Reset รอบถัดไป (หารลงตัวด้วย 6 ชม.)
     * เช่น ตอนนี้ 14:00 -> รอบถัดไปคือ 18:00 (ไม่ใช่ 20:00)
     */
    function calculateNextResetTimestamp() {
        const now = new Date();
        const currentHour = now.getHours();
        
        // สูตรหาจุดเริ่มต้นรอบปัจจุบัน (เช่น 14/6 = 2.33 -> ปัดลงเป็น 2 -> 2*6 = 12:00)
        const currentCycleStartHour = Math.floor(currentHour / CONFIG.RESET_HOURS) * CONFIG.RESET_HOURS;
        
        const nextReset = new Date(now);
        // บวกไปอีก 6 ชม. จากจุดเริ่มรอบ
        nextReset.setHours(currentCycleStartHour + CONFIG.RESET_HOURS, 0, 0, 0);
        
        return nextReset.getTime();
    }

    /**
     * ฟังก์ชันนับถอยหลัง (Timer)
     */
    function startCountdown(resetTimestamp) {
        // เคลียร์ Interval เก่าก่อนเพื่อป้องกันบั๊กเวลารันซ้อนกัน
        if (countdownInterval) clearInterval(countdownInterval);

        const updateTimer = () => {
            const now = Date.now();
            const timeLeft = resetTimestamp - now;

            // ถ้าเวลาหมดแล้ว -> รีเฟรชหน้าเว็บเพื่อเริ่มรอบใหม่
            if (timeLeft <= 0) {
                clearInterval(countdownInterval);
                ui.statusInfo.innerHTML = "กำลังรีเซ็ต...";
                location.reload();
                return;
            }

            // คำนวณ ชม:นาที:วินาที
            const hours = Math.floor((timeLeft / (1000 * 60 * 60)) % 24);
            const minutes = Math.floor((timeLeft / 1000 / 60) % 60);
            const seconds = Math.floor((timeLeft / 1000) % 60);
            
            // จัดรูปแบบให้มีเลข 0 นำหน้า (เช่น 09:05:01)
            const timeString = `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

            // อัปเดต UI
            const timerEl = ui.statusInfo.querySelector('.timer');
            if (timerEl) {
                timerEl.textContent = `(จะรีเซ็ตในอีก ${timeString} ชม.)`;
            }
        };

        updateTimer(); // เรียกครั้งแรกทันทีไม่ต้องรอ 1 วิ
        countdownInterval = setInterval(updateTimer, 1000); // ทำซ้ำทุก 1 วินาที
    }

    /**
     * ฟังก์ชันรวม Event Listeners ทั้งหมด
     */
    function setupEventListeners() {
        // 1. ปุ่มจุ่ม
        if (ui.actionButton) {
            ui.actionButton.addEventListener('click', handleDrawAction);
        }

        // 2. ปุ่ม Reset (สำหรับ Dev Test)
        if (ui.testResetButton) {
            ui.testResetButton.addEventListener('click', () => {
                if (confirm("คุณต้องการล้าง localStorage เพื่อทดสอบใช่ไหม?")) {
                    localStorage.removeItem('pressCount');
                    localStorage.removeItem('nextResetTime');
                    alert("ล้างค่าแล้ว! กำลังโหลดหน้าใหม่...");
                    location.reload();
                }
            });
        }

        // 3. ปุ่ม Navbar ด้านล่าง (สลับ Active Icon)
        ui.navIcons.forEach(icon => {
            icon.addEventListener("click", () => {
                // รีเซ็ตทุกปุ่มเป็น default
                ui.navIcons.forEach(i => {
                    i.classList.remove("active");
                    const img = i.querySelector("img");
                    if (img && i.dataset.iconDefault) img.src = i.dataset.iconDefault;
                });
                // ตั้งค่าปุ่มที่กดเป็น Active
                icon.classList.add("active");
                const img = icon.querySelector("img");
                if (img && icon.dataset.iconActive) img.src = icon.dataset.iconActive;
            });
        });
    }

    // เริ่มรันระบบ!
    initializeApp();
});