/**
 * KUNWAR ENFORCEMENT PRIVATE LIMITED - INTERACTIVE BEHAVIORS
 * Activity Code: 82910 | Collection Agencies and Credit Bureaus
 */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. Dynamic Header Scroll Style
  // ==========================================
  const header = document.getElementById('header');
  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Initial check


  // ==========================================
  // 2. Mobile Navigation Menu Toggle
  // ==========================================
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      
      // Transform hamburger into an 'X'
      const spans = menuToggle.querySelectorAll('span');
      if (navMenu.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
      } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      }
    });

    // Close menu when a navigation link is clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const spans = menuToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      });
    });
  }


  // ==========================================
  // 3. Active Link Highlight on Scroll
  // ==========================================
  const sections = document.querySelectorAll('section[id]');
  const navObserverOptions = {
    root: null,
    rootMargin: '-50% 0px -50% 0px', // Triggers when section is centered
    threshold: 0
  };

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, navObserverOptions);

  sections.forEach(section => navObserver.observe(section));


  // ==========================================
  // 4. Reveal-on-Scroll Animations
  // ==========================================
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserverOptions = {
    root: null,
    rootMargin: '0px 0px -100px 0px', // Trigger slightly before element enters view
    threshold: 0.15
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Animates only once
      }
    });
  }, revealObserverOptions);

  revealElements.forEach(element => revealObserver.observe(element));


  // ==========================================
  // 5. Secure Contact Form Handler (Mock API)
  // ==========================================
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');

  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Retrieve values
      const fullName = document.getElementById('fullName').value.trim();
      const companyName = document.getElementById('companyName').value.trim();
      const workEmail = document.getElementById('workEmail').value.trim();
      const phoneNumber = document.getElementById('phoneNumber').value.trim();
      const industry = document.getElementById('industry').value;
      const portfolioSize = document.getElementById('portfolioSize').value;
      const message = document.getElementById('message').value.trim();

      // Simple validations
      if (!fullName || !companyName || !workEmail || !phoneNumber || !industry || !portfolioSize || !message) {
        showFeedback('Please fill out all fields correctly.', 'error');
        return;
      }

      // Show professional loading status
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Securing Connection...';

      // Simulate B2B server endpoint logging
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText;

        // Generate a mock audit reference for the B2B client
        const refId = 'KE-' + Math.floor(100000 + Math.random() * 900000);
        
        showFeedback(`Inquiry submitted successfully. Risk Desk Reference: ${refId}. We will email you at ${workEmail} within 2 hours.`, 'success');
        
        // Output lead information securely for developer validation
        console.log('Secure Inquiry Received:', {
          refId,
          timestamp: new Date().toISOString(),
          fullName,
          companyName,
          workEmail,
          phoneNumber,
          industry,
          portfolioSize,
          message
        });

        // Reset form
        contactForm.reset();
      }, 1500);
    });
  }

  function showFeedback(text, type) {
    formFeedback.textContent = text;
    formFeedback.className = 'form-feedback'; // reset
    formFeedback.classList.add(type);
    
    // Auto-scroll slightly to show the message
    formFeedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

});
