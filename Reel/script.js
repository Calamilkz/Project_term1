    document.addEventListener('DOMContentLoaded', () => {
  // Tab switching
    const tabOptions = document.querySelectorAll('.tab-option');
    tabOptions.forEach(option => {
    option.addEventListener('click', function() {
    tabOptions.forEach(opt => opt.classList.remove('active'));
    this.classList.add('active');
    console.log(`Tab ถูกเลือก: ${this.textContent.trim()}`);
    });
  });
  });

  // Serach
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

    document.addEventListener('DOMContentLoaded', () => {
      const openComment = document.getElementById('open-comment');
      const commentSheet = document.getElementById('comment-sheet');
      const closeComment = document.getElementById('close-comment');


      document.getElementById('tab-following').addEventListener('click', () => {
      window.location.href = "following.html"; // ✅ ลิงก์ไปหน้า following
});

      document.getElementById('tab-for-you').addEventListener('click', () => {
      window.location.href = "for-you.html"; // ✅ ลิงก์ไปหน้า for-you
});

});

  // Action Buttons
  document.addEventListener('DOMContentLoaded', () => {
  const buttons = document.querySelectorAll('.action i'); // เลือกทุกปุ่ม

  buttons.forEach(button => {
    button.addEventListener('click', function() {
      const countElement = this.nextElementSibling;
      let currentCount = parseInt(countElement.textContent);

      if (this.classList.contains('active')) {
        this.classList.remove('active');
        if (this.classList.contains('fas')) {
          this.classList.replace('fas', 'far'); // กลับเป็น outline
        }
        currentCount--;
      } else {
        this.classList.add('active');
        if (this.classList.contains('far')) {
          this.classList.replace('far', 'fas'); // เปลี่ยนเป็น solid
        }
        currentCount++;
      }

      countElement.textContent = currentCount;

      // ✅ ถ้าเป็นปุ่มบันทึก → ให้เป็นสีเหลือง
      if (this.classList.contains('save-button')) {
        this.style.color = this.classList.contains('active') ? 'gold' : '';
      }
    });
  });
});
