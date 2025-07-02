// Global variables
let isMenuOpen = false

// DOM Content Loaded
document.addEventListener("DOMContentLoaded", () => {
  initializeApp()
})

// Initialize the application
function initializeApp() {
  setCurrentYear()
  initializeSkillBars()
  initializeContactForm()
  initializeScrollEffects()
}

// Set current year in footer
function setCurrentYear() {
  const yearElement = document.getElementById("currentYear")
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear()
  }
}

// Toggle mobile menu
function toggleMobileMenu() {
  const mobileNav = document.getElementById("mobileNav")
  const hamburgerLines = document.querySelectorAll(".hamburger-line")

  isMenuOpen = !isMenuOpen

  if (isMenuOpen) {
    mobileNav.classList.add("active")
    // Animate hamburger to X
    hamburgerLines[0].style.transform = "rotate(45deg) translate(5px, 5px)"
    hamburgerLines[1].style.opacity = "0"
    hamburgerLines[2].style.transform = "rotate(-45deg) translate(7px, -6px)"
  } else {
    mobileNav.classList.remove("active")
    // Reset hamburger
    hamburgerLines[0].style.transform = "none"
    hamburgerLines[1].style.opacity = "1"
    hamburgerLines[2].style.transform = "none"
  }
}

// Smooth scroll to section
function scrollToSection(sectionId) {
  const element = document.getElementById(sectionId)
  if (element) {
    const navHeight = document.querySelector(".navbar").offsetHeight
    const elementPosition = element.offsetTop - navHeight

    window.scrollTo({
      top: elementPosition,
      behavior: "smooth",
    })

    // Close mobile menu if open
    if (isMenuOpen) {
      toggleMobileMenu()
    }
  }
}

// Initialize skill bars animation
function initializeSkillBars() {
  const skillBars = document.querySelectorAll(".skill-progress")

  const animateSkillBars = () => {
    skillBars.forEach((bar) => {
      const width = bar.getAttribute("data-width")
      if (width) {
        bar.style.width = width + "%"
      }
    })
  }

  // Create intersection observer for skill bars
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateSkillBars()
          observer.unobserve(entry.target)
        }
      })
    },
    {
      threshold: 0.5,
    },
  )

  const skillsSection = document.getElementById("skills")
  if (skillsSection) {
    observer.observe(skillsSection)
  }
}

// Initialize contact form
function initializeContactForm() {
  const contactForm = document.getElementById("contactForm")

  if (contactForm) {
    contactForm.addEventListener("submit", handleFormSubmit)
  }
}

// Handle form submission
function handleFormSubmit(e) {
  e.preventDefault()

  // Get form data
  const formData = new FormData(e.target)
  const data = {
    name: formData.get("name"),
    email: formData.get("email"),
    subject: formData.get("subject"),
    message: formData.get("message"),
  }

  // Simulate form submission
  console.log("Form submitted:", data)

  // Show success message
  alert("Thank you for your message! I'll get back to you soon.")

  // Reset form
  e.target.reset()
}

// Initialize scroll effects
function initializeScrollEffects() {
  // Add scroll event listener for navbar
  window.addEventListener("scroll", handleScroll)

  // Initialize intersection observer for animations
  initializeAnimationObserver()
}

// Handle scroll events
function handleScroll() {
  const navbar = document.querySelector(".navbar")
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop

  // Add/remove navbar shadow based on scroll position
  if (scrollTop > 10) {
    navbar.style.boxShadow = "0 4px 6px -1px rgba(0, 0, 0, 0.1)"
  } else {
    navbar.style.boxShadow = "0 1px 3px rgba(0, 0, 0, 0.1)"
  }
}

// Initialize animation observer
function initializeAnimationObserver() {
  const animatedElements = document.querySelectorAll(".card, .experience-card, .project-card, .competency-card")

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1"
          entry.target.style.transform = "translateY(0)"
        }
      })
    },
    {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    },
  )

  // Set initial state and observe elements
  animatedElements.forEach((element) => {
    element.style.opacity = "0"
    element.style.transform = "translateY(20px)"
    element.style.transition = "opacity 0.6s ease, transform 0.6s ease"
    observer.observe(element)
  })
}

// Utility function to debounce events
function debounce(func, wait) {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

// Add resize event listener with debounce
window.addEventListener(
  "resize",
  debounce(() => {
    // Close mobile menu on resize to desktop
    if (window.innerWidth >= 768 && isMenuOpen) {
      toggleMobileMenu()
    }
  }, 250),
)

// Keyboard navigation support
document.addEventListener("keydown", (e) => {
  // Close mobile menu with Escape key
  if (e.key === "Escape" && isMenuOpen) {
    toggleMobileMenu()
  }
})

// Smooth scroll polyfill for older browsers
if (!("scrollBehavior" in document.documentElement.style)) {
  // Polyfill for smooth scrolling
  const smoothScrollPolyfill = () => {
    const links = document.querySelectorAll('a[href^="#"]')

    links.forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault()
        const targetId = link.getAttribute("href").substring(1)
        const targetElement = document.getElementById(targetId)

        if (targetElement) {
          const navHeight = document.querySelector(".navbar").offsetHeight
          const elementPosition = targetElement.offsetTop - navHeight

          window.scrollTo({
            top: elementPosition,
            behavior: "smooth",
          })
        }
      })
    })
  }

  smoothScrollPolyfill()
}

// Add loading animation
window.addEventListener("load", () => {
  document.body.classList.add("loaded")
})

// Performance optimization: Lazy load images
function initializeLazyLoading() {
  const images = document.querySelectorAll("img[data-src]")

  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target
        img.src = img.dataset.src
        img.classList.remove("lazy")
        imageObserver.unobserve(img)
      }
    })
  })

  images.forEach((img) => imageObserver.observe(img))
}

// Initialize lazy loading if needed
if (document.querySelectorAll("img[data-src]").length > 0) {
  initializeLazyLoading()
}

// Add error handling for form submission
function handleFormError(error) {
  console.error("Form submission error:", error)
  alert("Sorry, there was an error sending your message. Please try again later.")
}

// Add success animation for form submission
function showSuccessAnimation() {
  const form = document.getElementById("contactForm")
  const button = form.querySelector('button[type="submit"]')

  // Temporarily change button text
  const originalText = button.innerHTML
  button.innerHTML = "✓ Message Sent!"
  button.style.background = "linear-gradient(135deg, #10b981, #059669)"

  setTimeout(() => {
    button.innerHTML = originalText
    button.style.background = ""
  }, 3000)
}

// Add theme detection (if user prefers dark mode)
function detectTheme() {
  if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    // User prefers dark mode - could add dark theme classes here
    console.log("User prefers dark mode")
  }
}

// Initialize theme detection
detectTheme()

// Listen for theme changes
if (window.matchMedia) {
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", detectTheme)
}

// Add print functionality
function printResume() {
  window.print()
}

// Add copy email functionality
function copyEmail() {
  const email = "john.doe@email.com"

  if (navigator.clipboard) {
    navigator.clipboard.writeText(email).then(() => {
      showToast("Email copied to clipboard!")
    })
  } else {
    // Fallback for older browsers
    const textArea = document.createElement("textarea")
    textArea.value = email
    document.body.appendChild(textArea)
    textArea.select()
    document.execCommand("copy")
    document.body.removeChild(textArea)
    showToast("Email copied to clipboard!")
  }
}

// Show toast notification
function showToast(message) {
  const toast = document.createElement("div")
  toast.className = "toast"
  toast.textContent = message
  toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: var(--primary-600);
        color: white;
        padding: 12px 24px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 1000;
        opacity: 0;
        transform: translateY(20px);
        transition: all 0.3s ease;
    `

  document.body.appendChild(toast)

  // Animate in
  setTimeout(() => {
    toast.style.opacity = "1"
    toast.style.transform = "translateY(0)"
  }, 100)

  // Remove after 3 seconds
  setTimeout(() => {
    toast.style.opacity = "0"
    toast.style.transform = "translateY(20px)"
    setTimeout(() => {
      document.body.removeChild(toast)
    }, 300)
  }, 3000)
}

// Add scroll to top functionality
function addScrollToTop() {
  const scrollButton = document.createElement("button")
  scrollButton.innerHTML = "↑"
  scrollButton.className = "scroll-to-top"
  scrollButton.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 20px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: var(--primary-600);
        color: white;
        border: none;
        font-size: 20px;
        cursor: pointer;
        opacity: 0;
        transform: scale(0);
        transition: all 0.3s ease;
        z-index: 999;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    `

  scrollButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  })

  document.body.appendChild(scrollButton)

  // Show/hide based on scroll position
  window.addEventListener("scroll", () => {
    if (window.pageYOffset > 300) {
      scrollButton.style.opacity = "1"
      scrollButton.style.transform = "scale(1)"
    } else {
      scrollButton.style.opacity = "0"
      scrollButton.style.transform = "scale(0)"
    }
  })
}

// Initialize scroll to top button
addScrollToTop()

// Add analytics tracking (placeholder)
function trackEvent(eventName, properties = {}) {
  console.log("Analytics Event:", eventName, properties)
  // Here you would integrate with your analytics service
}

// Track section views
function trackSectionViews() {
  const sections = document.querySelectorAll("section[id]")

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          trackEvent("section_view", { section: entry.target.id })
        }
      })
    },
    {
      threshold: 0.5,
    },
  )

  sections.forEach((section) => sectionObserver.observe(section))
}

// Initialize section tracking
trackSectionViews()

// Add keyboard shortcuts
document.addEventListener("keydown", (e) => {
  // Ctrl/Cmd + K to focus search (if implemented)
  if ((e.ctrlKey || e.metaKey) && e.key === "k") {
    e.preventDefault()
    // Focus search input if available
  }

  // Ctrl/Cmd + / to show keyboard shortcuts
  if ((e.ctrlKey || e.metaKey) && e.key === "/") {
    e.preventDefault()
    showKeyboardShortcuts()
  }
})

// Show keyboard shortcuts modal
function showKeyboardShortcuts() {
  const shortcuts = [
    { key: "Esc", description: "Close mobile menu" },
    { key: "Ctrl + /", description: "Show keyboard shortcuts" },
    { key: "Tab", description: "Navigate through interactive elements" },
  ]

  console.log("Keyboard Shortcuts:", shortcuts)
  // Here you could show a modal with shortcuts
}

// Add service worker registration for PWA (if needed)
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    // Uncomment to register service worker
    // navigator.serviceWorker.register('/sw.js')
    //     .then(registration => console.log('SW registered'))
    //     .catch(error => console.log('SW registration failed'));
  })
}

// Export functions for testing (if needed)
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    scrollToSection,
    toggleMobileMenu,
    handleFormSubmit,
    copyEmail,
    showToast,
  }
}
