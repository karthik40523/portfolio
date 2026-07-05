// Deepika Patil SDET Portfolio - Application Logic

document.addEventListener('DOMContentLoaded', () => {
  initTypingAnimation();
  initMobileDrawer();
  initTrophyFiltering();
  initContactForm();
  initResumeDownload();
});

/* ----------------------------------------------------
   1. Typing Animation
---------------------------------------------------- */
function initTypingAnimation() {
  const target = document.getElementById('typingTarget');
  if (!target) return;

  const roles = [
    "Software Development Engineer in Test",
    "QA Automation Engineer",
    "Manual Testing Expert",
    "API & Database Validator"
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function type() {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
      target.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50; // faster deletion
    } else {
      target.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 100; // standard typing
    }

    // Handle word completion and backspacing triggers
    if (!isDeleting && charIndex === currentRole.length) {
      typingSpeed = 2000; // Pause at end of word
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 500; // Brief pause before starting next word
    }

    setTimeout(type, typingSpeed);
  }

  // Start the typing loop
  setTimeout(type, 500);
}

/* ----------------------------------------------------
   2. Mobile Drawer Navigation
---------------------------------------------------- */
function initMobileDrawer() {
  const hamburger = document.getElementById('hamburgerBtn');
  const closeBtn = document.getElementById('closeDrawerBtn');
  const drawer = document.getElementById('mobileDrawer');
  const overlay = document.getElementById('drawerOverlay');

  // Helper links
  const links = [
    document.getElementById('mobileLinkAbout'),
    document.getElementById('mobileLinkJourney'),
    document.getElementById('mobileLinkTechSkills'),
    document.getElementById('mobileLinkSkills'),
    document.getElementById('mobileLinkProjects'),
    document.getElementById('mobileLinkContact')
  ];

  function openDrawer() {
    drawer.classList.add('open');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden'; // prevent page scroll when open
  }

  function closeDrawer() {
    drawer.classList.remove('open');
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (hamburger) hamburger.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (overlay) overlay.addEventListener('click', closeDrawer);

  links.forEach(link => {
    if (link) {
      link.addEventListener('click', () => {
        closeDrawer();
      });
    }
  });
}

/* ----------------------------------------------------
   3. Trophy Room Filter Logic
---------------------------------------------------- */
function initTrophyFiltering() {
  const tabs = document.querySelectorAll('.trophy-tab');
  const cards = document.querySelectorAll('.trophy-card');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Set active tab styling
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filterValue = tab.getAttribute('data-filter');

      cards.forEach(card => {
        const category = card.getAttribute('data-category');
        
        if (filterValue === 'all' || category === filterValue) {
          // Show with scale animation
          card.style.display = 'flex';
          card.style.opacity = '1';
          card.style.transform = 'scale(1)';
        } else {
          // Hide
          card.style.display = 'none';
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
        }
      });
    });
  });
}



/* ----------------------------------------------------
   5. Contact Form Submission Handling
---------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const submitBtn = document.getElementById('contactSubmitBtn');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('formName').value;
    const email = document.getElementById('formEmail').value;
    const message = document.getElementById('formMessage').value;

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.classList.add('btn-disabled');
      submitBtn.textContent = "Sending...";
    }

    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        access_key: '76e32a3b-7763-4510-889b-dd977d06a4c2',
        name: name,
        email: email,
        message: message,
        subject: `New Portfolio Message from ${name}`
      })
    })
    .then(async (response) => {
      let json = await response.json();
      if (response.status == 200) {
        alert(`Thank you, ${name}! Your message has been sent successfully. Deepika will connect with you soon.`);
        form.reset();
      } else {
        console.log(response);
        alert(json.message || "Something went wrong. Please try again.");
      }
    })
    .catch((error) => {
      console.log(error);
      alert("Form submission failed. Please try again or email deepupatil9837@gmail.com directly.");
    })
    .finally(() => {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.classList.remove('btn-disabled');
        submitBtn.textContent = "Send Message";
      }
    });
  });
}

/* ----------------------------------------------------
   6. Resume Download Helper
---------------------------------------------------- */
function initResumeDownload() {
  const dlBtn = document.getElementById('downloadResumeBtn');
  const footerDlBtn = document.getElementById('footerResumeBtn');

  function triggerDownload(e) {
    e.preventDefault();
    const tempLink = document.createElement('a');
    tempLink.href = 'Deepika_Patil_Resume.pdf';
    tempLink.download = 'Deepika_Patil_Resume.pdf';
    document.body.appendChild(tempLink);
    tempLink.click();
    document.body.removeChild(tempLink);
  }

  if (dlBtn) dlBtn.addEventListener('click', triggerDownload);
  if (footerDlBtn) footerDlBtn.addEventListener('click', triggerDownload);
}
