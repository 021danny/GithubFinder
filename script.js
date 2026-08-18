const usernameInput = document.getElementById('usernameInput');
const searchBtn = document.getElementById('searchBtn');
const statusDiv = document.getElementById('status');
const resultDiv = document.getElementById('result');

async function fetchGitHubUser(username) {
  const url = `https://api.github.com/users/${username}`;
  
  // ۱. ریست وضعیت و فعال‌سازی لودینگ
  statusDiv.className = 'status-msg';
  statusDiv.textContent = 'در حال جستجو...';
  resultDiv.classList.add('hidden');
  resultDiv.innerHTML = '';

  try {
    const response = await fetch(url);

    // ۲. چک کردن وضعیت HTTP Response
    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('کاربر مورد نظر یافت نشد (404)');
      } else if (response.status === 403) {
        throw new Error('محدودیت نرخ درخواست (Rate Limit) پر شده است.');
      } else {
        throw new Error(`خطای سرور: ${response.status}`);
      }
    }

    // ۳. پارس کردن داده‌ها به JSON
    const data = await response.json();
    
    // ۴. رندر خروجی در DOM
    renderProfile(data);
    statusDiv.textContent = '';

  } catch (error) {
    // ۵. مدیریت خطاهای شبکه یا خطاهای پرتاب شده
    statusDiv.className = 'status-msg error-msg';
    statusDiv.textContent = error.message;
  }
}

function renderProfile(user) {
  resultDiv.innerHTML = `
    <img src="${user.avatar_url}" alt="${user.login}" />
    <h3>${user.name || user.login}</h3>
    <p style="color: #94a3b8; font-size: 0.85rem;">${user.bio || 'بدون بیوگرافی'}</p>
    <div class="stats">
      <span>مخازن: <strong>${user.public_repos}</strong></span>
      <span>دنبال‌کننده‌ها: <strong>${user.followers}</strong></span>
    </div>
    <a href="${user.html_url}" target="_blank" style="color: #38bdf8; text-decoration: none; margin-top: 10px; font-size: 0.85rem;">مشاهده پروفایل ↗</a>
  `;
  resultDiv.classList.remove('hidden');
}

// گوش دادن به رویداد کلیک دکمه
searchBtn.addEventListener('click', () => {
  const username = usernameInput.value.trim();
  if (username) {
    fetchGitHubUser(username);
  } else {
    statusDiv.className = 'status-msg error-msg';
    statusDiv.textContent = 'لطفاً نام کاربری را وارد کنید.';
  }
});

// ارسال با اینتر
usernameInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') searchBtn.click();
});
