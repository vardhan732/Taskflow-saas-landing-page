/* ==========================================================================
   TaskFlow SaaS Landing Page JavaScript Engine
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================================================
  // 1. Mobile Menu Hamburger Drawer Toggle
  // ==========================================================================
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  const toggleMobileMenu = () => {
    const isExpanded = hamburgerBtn.getAttribute('aria-expanded') === 'true';
    hamburgerBtn.setAttribute('aria-expanded', !isExpanded);
    hamburgerBtn.classList.toggle('active');
    navMenu.classList.toggle('show');
  };

  const closeMobileMenu = () => {
    hamburgerBtn.setAttribute('aria-expanded', 'false');
    hamburgerBtn.classList.remove('active');
    navMenu.classList.remove('show');
  };

  hamburgerBtn.addEventListener('click', toggleMobileMenu);

  // Close mobile drawer when active link is clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeMobileMenu();
    });
  });

  // Close menu when clicking outside of navigation header
  document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !hamburgerBtn.contains(e.target) && navMenu.classList.contains('show')) {
      closeMobileMenu();
    }
  });


  // ==========================================================================
  // 2. Dark/Light Theme Switching (LocalStorage & OS Preference)
  // ==========================================================================
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  
  // Determine current active theme
  const getSavedTheme = () => {
    const localTheme = localStorage.getItem('theme');
    if (localTheme) return localTheme;
    
    // Fallback to system user settings preference
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  };

  // Apply theme to document body
  const applyTheme = (theme) => {
    if (theme === 'dark') {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  };

  // Initialize theme
  let currentTheme = getSavedTheme();
  applyTheme(currentTheme);

  // Toggle button click listener
  themeToggleBtn.addEventListener('click', () => {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    applyTheme(currentTheme);
    localStorage.setItem('theme', currentTheme);
  });


  // ==========================================================================
  // 3. Scroll Reveal Entrance Animations (Intersection Observer)
  // ==========================================================================
  const revealElements = document.querySelectorAll('.scroll-reveal');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-visible');
        // Unobserve after showing to avoid repeats during light scrolling
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12, // Element is 12% in viewport
    rootMargin: '0px 0px -40px 0px' // Offset bounds slightly
  });

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });


  // ==========================================================================
  // 4. Scrollspy Active Navbar Links Highlight
  // ==========================================================================
  const sections = document.querySelectorAll('section[id]');
  
  const scrollspyHandler = () => {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      // Get offset distance from page top, accounting for fixed header height
      const sectionTop = current.offsetTop - 90;
      const sectionId = current.getAttribute('id');
      const targetNavLink = document.querySelector(`.nav-menu a[href*=${sectionId}]`);

      if (targetNavLink) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          navLinks.forEach(link => link.classList.remove('active'));
          targetNavLink.classList.add('active');
        }
      }
    });
  };

  window.addEventListener('scroll', scrollspyHandler);


  // ==========================================================================
  // 5. Contact Form Validation and Success State Handlers
  // ==========================================================================
  const contactForm = document.getElementById('contactForm');
  const formSuccessState = document.getElementById('formSuccessState');
  const nameInput = document.getElementById('contactName');
  const emailInput = document.getElementById('contactEmail');
  const messageInput = document.getElementById('contactMessage');
  
  const nameError = document.getElementById('nameError');
  const emailError = document.getElementById('emailError');
  const messageError = document.getElementById('messageError');
  
  const successNameLabel = document.getElementById('successNameLabel');
  const successEmailLabel = document.getElementById('successEmailLabel');
  const btnResetForm = document.getElementById('btnResetForm');

  // Input sanitization / escaper to prevent malicious inputs
  const escapeHTML = (str) => {
    return str.replace(/[&<>'"]/g, 
      tag => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        "'": '&#39;',
        '"': '&quot;'
      }[tag] || tag)
    );
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Individual field checker to toggle error styles
  const validateField = (input, errorContainer, customValidator = null, errorMsg = 'This field is required.') => {
    const value = input.value.trim();
    
    if (!value) {
      input.classList.add('invalid');
      errorContainer.textContent = 'This field is required.';
      input.setAttribute('aria-invalid', 'true');
      return false;
    }
    
    if (customValidator && !customValidator(value)) {
      input.classList.add('invalid');
      errorContainer.textContent = errorMsg;
      input.setAttribute('aria-invalid', 'true');
      return false;
    }
    
    input.classList.remove('invalid');
    errorContainer.textContent = '';
    input.setAttribute('aria-invalid', 'false');
    return true;
  };

  // Real-time error removal on input/keyup
  nameInput.addEventListener('input', () => validateField(nameInput, nameError));
  emailInput.addEventListener('input', () => validateField(emailInput, emailError, validateEmail, 'Please enter a valid email address.'));
  messageInput.addEventListener('input', () => validateField(messageInput, messageError));

  // Form Submit Handler
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Evaluate validations
    const isNameValid = validateField(nameInput, nameError);
    const isEmailValid = validateField(emailInput, emailError, validateEmail, 'Please enter a valid email address.');
    const isMsgValid = validateField(messageInput, messageError);
    
    if (isNameValid && isEmailValid && isMsgValid) {
      // Simulate API submit latency
      const btnSubmit = document.getElementById('btnSubmitForm');
      btnSubmit.disabled = true;
      btnSubmit.textContent = 'Sending message...';

      setTimeout(() => {
        // Setup successful submission UI values
        successNameLabel.textContent = escapeHTML(nameInput.value.trim());
        successEmailLabel.textContent = escapeHTML(emailInput.value.trim());
        
        // Toggle overlays
        contactForm.classList.add('hidden');
        formSuccessState.classList.remove('hidden');
        
        // Reset submit button state
        btnSubmit.disabled = false;
        btnSubmit.textContent = 'Send Message';
      }, 1000);
    } else {
      // Direct keyboard focus to first failing element for optimal A11y accessibility
      if (!isNameValid) nameInput.focus();
      else if (!isEmailValid) emailInput.focus();
      else if (!isMsgValid) messageInput.focus();
    }
  });

  // Reset/Send Another message
  btnResetForm.addEventListener('click', () => {
    contactForm.reset();
    
    // Reset invalid indicators
    [nameInput, emailInput, messageInput].forEach(input => {
      input.classList.remove('invalid');
      input.removeAttribute('aria-invalid');
    });
    
    [nameError, emailError, messageError].forEach(err => {
      err.textContent = '';
    });
    
    // Toggle overlays back
    formSuccessState.classList.add('hidden');
    contactForm.classList.remove('hidden');
  });


  // ==========================================================================
  // 6. Bonus API Integration - Dynamic JSONPlaceholder Blog Fetcher
  // ==========================================================================
  const blogLoader = document.getElementById('blogLoader');
  const blogError = document.getElementById('blogError');
  const blogGrid = document.getElementById('blogGrid');
  const btnRetryFetch = document.getElementById('btnRetryFetch');

  const fetchBlogPosts = async () => {
    // Show spinner loader state, hide output grids
    blogLoader.classList.remove('hidden');
    blogError.classList.add('hidden');
    blogGrid.classList.add('hidden');

    try {
      // Fetch data
      const response = await fetch('https://jsonplaceholder.typicode.com/posts');
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const posts = await response.json();
      
      // Slice list to first 6 items
      const selectedPosts = posts.slice(0, 6);
      
      // Define a dictionary mapping post IDs to high-quality English SaaS articles.
      // This allows us to keep the JsonPlaceholder fetch structure active while delivering high-quality English titles and text.
      const englishPosts = {
        1: {
          title: "10 Ways to Speed Up Your Daily Standup Meetings",
          desc: "Learn how to streamline team communication, eliminate filler talk, and keep your daily standups under 15 minutes.",
          category: "Productivity",
          readTime: "4 Min Read"
        },
        2: {
          title: "Why Asynchronous Collaboration is the Future of Work",
          desc: "Discover how giving your team space to focus and reply in their own time increases productivity and reduces burnout.",
          category: "Remote Work",
          readTime: "6 Min Read"
        },
        3: {
          title: "Mastering the Kanban Board: A Practical Guide",
          desc: "Step-by-step instructions to optimize your column layouts, manage work-in-progress limits, and unblock execution bottlenecks.",
          category: "Agile",
          readTime: "5 Min Read"
        },
        4: {
          title: "The Science of Deep Work: How to Block Distractions",
          desc: "Explore cognitive science behind focused work blocks and practical techniques to shield your developers from slack fatigue.",
          category: "Productivity",
          readTime: "7 Min Read"
        },
        5: {
          title: "How to Align Product Roadmaps with Agile Sprints",
          desc: "Ensure your long-term roadmap deliverables map cleanly to short-term sprint goals without slowing down development momentum.",
          category: "Management",
          readTime: "5 Min Read"
        },
        6: {
          title: "Unlocking Team Velocity with Real-time Analytics",
          desc: "How metrics like lead time, cycle time, and cumulative flow diagrams can guide your team to smarter project forecasting.",
          category: "Analytics",
          readTime: "8 Min Read"
        }
      };

      // Clear previous grids
      blogGrid.innerHTML = '';
      
      // Populate grid with blog cards
      selectedPosts.forEach(post => {
        const card = document.createElement('article');
        card.className = 'blog-card';
        card.setAttribute('aria-labelledby', `blog-title-${post.id}`);
        
        // Retrieve english mapped values or fallback to original text
        const englishData = englishPosts[post.id] || {
          title: post.title,
          desc: post.body,
          category: "Technology",
          readTime: "5 Min Read"
        };

        // Safe escaping to block XSS vulnerabilities
        const escapedTitle = escapeHTML(englishData.title);
        const escapedBody = escapeHTML(englishData.desc);
        const escapedCategory = escapeHTML(englishData.category);
        const escapedReadTime = escapeHTML(englishData.readTime);
        
        card.innerHTML = `
          <div class="blog-graphic-thumb" aria-hidden="true">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
            </svg>
          </div>
          <div class="blog-card-body">
            <div class="blog-card-meta">
              <span class="blog-card-category">${escapedCategory}</span>
              <span class="blog-card-readtime">&bull; ${escapedReadTime}</span>
            </div>
            <h3 class="blog-card-title" id="blog-title-${post.id}">${escapedTitle}</h3>
            <p class="blog-card-desc">${escapedBody}</p>
            <a href="#" class="blog-card-link" aria-label="Read full article: ${escapedTitle}">
              Read Article
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>
          </div>
        `;
        blogGrid.appendChild(card);
      });
      
      // Unhide grid layout, hide spinner loader
      blogLoader.classList.add('hidden');
      blogGrid.classList.remove('hidden');
      
    } catch (error) {
      console.error('Error fetching blog articles:', error);
      // Display fallback alert card UI, hide spinner loader
      blogLoader.classList.add('hidden');
      blogError.classList.remove('hidden');
    }
  };

  // Launch initial request
  fetchBlogPosts();

  // Retry event listener
  btnRetryFetch.addEventListener('click', fetchBlogPosts);

});
