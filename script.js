const menuIcon = document.querySelector('#menu-icon');
const navLinks = document.querySelector('.nav-links');

// 1. Central configuration
const GITHUB_PROFILE_URL = 'https://github.com/SeingjieMulenga';
const LINKEDIN_PROFILE_URL = 'https://www.linkedin.com/in/senjie-mulenga';
const BUSINESS_SITE_URL = 'https://quabid-e-company.onrender.com/';
const CONTACT_EMAIL_TO = 'mulengaseingjie@gmail.com';
const CV_FILE_URL = ''; // Set to your CV PDF filename once uploaded (e.g. 'Mulenga_Seingjie_CV.pdf')

// Match each entry to the order of your .project-card elements in index.html
const PROJECT_LINKS = [
  {
    liveDemo: '',
    githubRepo: 'https://github.com/Londa562/BIBLE-QUIZ-APP'
  },
  {
    liveDemo: '',
    githubRepo: 'https://github.com/SeingjieMulenga/python-arduino-project'
  },
  {
    liveDemo: '',
    githubRepo: 'https://github.com/SeingjieMulenga'
  }
];

function openExternal(url) {
  if (!url) return;
  window.open(url, '_blank', 'noopener,noreferrer');
}

// Custom modal setup
const modalBackdrop = document.querySelector('#portfolio-modal');
const modalBadge = document.querySelector('#modal-badge');
const modalTitle = document.querySelector('#modal-title');
const modalMessage = document.querySelector('#modal-message');
const modalActionLink = document.querySelector('#modal-action-link');
const modalCloseBtn = document.querySelector('#modal-close-btn');

function openPortfolioModal({
  badge = 'Project Update',
  title = 'Live Demo Coming Soon',
  message = '',
  actionText = '',
  actionUrl = ''
}) {
  if (!modalBackdrop) return;

  if (modalBadge) modalBadge.textContent = badge;
  if (modalTitle) modalTitle.textContent = title;
  if (modalMessage) modalMessage.textContent = message;

  if (modalActionLink) {
    if (actionUrl && actionText) {
      modalActionLink.href = actionUrl;
      modalActionLink.textContent = actionText;
      modalActionLink.style.display = 'inline-block';
    } else {
      modalActionLink.style.display = 'none';
    }
  }

  modalBackdrop.classList.add('open');
  modalBackdrop.setAttribute('aria-hidden', 'false');
}

function closePortfolioModal() {
  if (!modalBackdrop) return;
  modalBackdrop.classList.remove('open');
  modalBackdrop.setAttribute('aria-hidden', 'true');
}

if (modalCloseBtn) {
  modalCloseBtn.addEventListener('click', closePortfolioModal);
}

if (modalBackdrop) {
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) {
      closePortfolioModal();
    }
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modalBackdrop?.classList.contains('open')) {
    closePortfolioModal();
  }
});

// 2. Mobile hamburger menu
if (menuIcon && navLinks) {
  menuIcon.addEventListener('click', (e) => {
    e.stopPropagation();
    navLinks.classList.toggle('active');
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('header')) {
      navLinks.classList.remove('active');
    }
  });
}

// 3. Header "Visit Github" button & social icons
const visitGithubBtn = document.querySelector('.visit-btn');
if (visitGithubBtn) {
  visitGithubBtn.addEventListener('click', () => openExternal(GITHUB_PROFILE_URL));
}

const githubSocialIcon = document.querySelector('.socials .fa-github');
if (githubSocialIcon) {
  githubSocialIcon.style.cursor = 'pointer';
  githubSocialIcon.addEventListener('click', () => openExternal(GITHUB_PROFILE_URL));
}

const linkedinSocialIcon = document.querySelector('.socials .fa-linkedin');
if (linkedinSocialIcon) {
  linkedinSocialIcon.style.cursor = 'pointer';
  linkedinSocialIcon.addEventListener('click', () => {
    if (LINKEDIN_PROFILE_URL && !LINKEDIN_PROFILE_URL.includes('YOUR-LINKEDIN-PROFILE')) {
      openExternal(LINKEDIN_PROFILE_URL);
    }
  });
}

// 4. Home hero buttons ("Download CV" and "Contact")
const homeButtons = document.querySelectorAll('.Home .btn-group .btn, #Home .btn-group .btn');
homeButtons.forEach((btn) => {
  const label = btn.textContent.trim().toLowerCase();

  if (label.includes('contact')) {
    btn.style.cursor = 'pointer';
    btn.addEventListener('click', () => {
      document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
    });
  } else if (label.includes('cv') || label.includes('download')) {
    btn.style.cursor = 'pointer';
    btn.addEventListener('click', () => {
      if (CV_FILE_URL) {
        const link = document.createElement('a');
        link.href = CV_FILE_URL;
        link.download = CV_FILE_URL.split('/').pop() || 'Mulenga_Seingjie_CV.pdf';
        document.body.appendChild(link);
        link.click();
        link.remove();
      } else {
        openPortfolioModal({
          badge: 'Curriculum Vitae',
          title: 'CV Download Coming Soon',
          message: 'My CV is being finalized for download. Feel free to reach out through the Contact form below or visit Quabid e-Company.',
          actionText: 'Visit Quabid e-Company',
          actionUrl: BUSINESS_SITE_URL
        });
      }
    });
  }
});

// 5. Project cards ("Live Demo" and "Github Repo" buttons)
const projectCards = document.querySelectorAll('.projects-grid .project-card');
projectCards.forEach((card, index) => {
  const links = PROJECT_LINKS[index] || {};
  const buttons = card.querySelectorAll('.btn-group .btn');

  buttons.forEach((btn) => {
    const label = btn.textContent.trim().toLowerCase();

    if (label.includes('github')) {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        openExternal(links.githubRepo || GITHUB_PROFILE_URL);
      });
    } else if (label.includes('live')) {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (links.liveDemo) {
          openExternal(links.liveDemo);
        } else {
          const title = card.querySelector('h3')?.textContent?.trim() || 'this project';
          openPortfolioModal({
            badge: 'Showcase Preview',
            title: 'Live Demo Coming Soon',
            message: `The live demo for "${title}" is being prepared. You can check out the source files on GitHub or explore Quabid e-Company in the meantime.`,
            actionText: 'Visit Quabid e-Company',
            actionUrl: BUSINESS_SITE_URL
          });
        }
      });
    }
  });
});

// 6. Contact Me form validation + mailto launch
const nameInput = document.querySelector('#contact-name');
const emailInput = document.querySelector('#contact-email');
const messageInput = document.querySelector('#contact-message');
const submitBtn = document.querySelector('#contact-submit-btn');
const statusEl = document.querySelector('#contact-status');

function setContactStatus(msg, isError = false) {
  if (!statusEl) return;
  statusEl.textContent = msg;
  statusEl.style.color = isError ? '#b91c1c' : 'rgb(0, 105, 115)';
}

if (emailInput && submitBtn) {
  submitBtn.addEventListener('click', () => {
    const senderName = nameInput?.value.trim() || 'Visitor';
    const senderEmail = emailInput.value.trim();
    const messageText = messageInput?.value.trim() || '';
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail);

    if (!emailValid) {
      setContactStatus('Please enter a valid email address.', true);
      emailInput.focus();
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${senderName}`);
    const body = encodeURIComponent(
      `Name: ${senderName}\nEmail: ${senderEmail}\n\nMessage:\n${messageText || '(No message body entered)'}`
    );

    setContactStatus('Opening your email client with your message details...');
    window.location.href = `mailto:${CONTACT_EMAIL_TO}?subject=${subject}&body=${body}`;
  });
}