// 1. Mobile menu toggle
document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => navLinks.classList.toggle('show'));
  }

  // 2. Theme switching
  const themeBtn = document.getElementById('themeToggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      document.body.classList.toggle('dark');
      themeBtn.textContent = document.body.classList.contains('dark') ? '☀️ Light Mode' : '🌙 Dark Mode';
    });
  }

  // 3. Form validation
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const msg = document.getElementById('msg').value.trim();
      const result = document.getElementById('formResult');
      if (name === '' || email === '' || msg === '') {
        result.textContent = '❌ Please fill in all fields.';
        result.style.color = 'red';
        return;
      }
      if (!email.includes('@')) {
        result.textContent = '❌ Please enter a valid email.';
        result.style.color = 'red';
        return;
      }
      result.textContent = '✅ Thank you ' + name + '! Your question has been sent.';
      result.style.color = 'green';
      form.reset();
    });
  }
});

// Quiz
function checkQuiz() {
  let score = 0;
  if (document.querySelector('input[name="q1"]:checked')?.value == '10') score++;
  if (document.querySelector('input[name="q2"]:checked')?.value == '20') score++;
  if (document.querySelector('input[name="q3"]:checked')?.value == '10') score++;
  if (document.querySelector('input[name="q4"]:checked')?.value == 'Force') score++;
  if (document.querySelector('input[name="q5"]:checked')?.value == '0') score++;
  document.getElementById('result').textContent = 'You scored ' + score + ' / 5';
  document.getElementById('message').textContent = score == 5 ? '🎉 Perfect!' : score >= 3 ? '👏 Good! Revise and try again.' : '💪 Read notes and try again.';
}