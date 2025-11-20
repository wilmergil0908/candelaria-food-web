// Cart functionality
let cart = []
let cartCount = 0
let cartTotal = 0

// DOM Elements
const cartIcon = document.getElementById("cart-icon")
const cartSidebar = document.getElementById("cart-sidebar")
const cartOverlay = document.getElementById("cart-overlay")
const closeCart = document.getElementById("close-cart")
const cartCountElement = document.getElementById("cart-count")
const cartItemsContainer = document.getElementById("cart-items")
const cartTotalElement = document.getElementById("cart-total")
const checkoutBtn = document.getElementById("checkout-btn")
const navToggle = document.getElementById("nav-toggle")
const navMenu = document.getElementById("nav-menu")
const contactForm = document.getElementById("contact-form")

// Initialize
document.addEventListener("DOMContentLoaded", () => {
    initializeEventListeners()
    initializeAnimations()
    loadCartFromStorage()
    handleImageLoading()
    initializeLazyLoading()
})

// Event Listeners
function initializeEventListeners() {
    // Cart functionality
    cartIcon.addEventListener("click", openCart)
    closeCart.addEventListener("click", closeCartSidebar)
    cartOverlay.addEventListener("click", closeCartSidebar)
    checkoutBtn.addEventListener("click", proceedToCheckout)

    // Mobile menu
    navToggle.addEventListener("click", toggleMobileMenu)

    // Add to cart buttons
    const addToCartButtons = document.querySelectorAll(".add-to-cart-btn")
    addToCartButtons.forEach((button) => {
        button.addEventListener("click", addToCart)
    })

    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll(".nav-link")
    navLinks.forEach((link) => {
        link.addEventListener("click", smoothScroll)
    })

    // Contact form
    contactForm.addEventListener("submit", handleContactForm)

    // Close mobile menu when clicking on links
    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("active")
        })
    })

    // Header scroll effect
    window.addEventListener("scroll", handleHeaderScroll)

    // Keyboard navigation support
    document.addEventListener("keydown", (e) => {
        // Close cart with Escape key
        if (e.key === "Escape" && cartSidebar.classList.contains("active")) {
            closeCartSidebar()
        }

        // Toggle mobile menu with Enter key when focused on toggle button
        if (e.key === "Enter" && document.activeElement === navToggle) {
            toggleMobileMenu()
        }
    })
}

// Cart Functions
function addToCart(e) {
    const button = e.target
    const name = button.getAttribute("data-name")
    const price = Number.parseFloat(button.getAttribute("data-price"))
    const image = button.getAttribute("data-image")

    // Check if item already exists in cart
    const existingItem = cart.find((item) => item.name === name)

    if (existingItem) {
        existingItem.quantity += 1
    } else {
        cart.push({
            name: name,
            price: price,
            image: image,
            quantity: 1,
        })
    }

    updateCartDisplay()
    showAddToCartAnimation(button)
}

function removeFromCart(index) {
    cart.splice(index, 1)
    updateCartDisplay()
}

function updateQuantity(index, change) {
    cart[index].quantity += change

    if (cart[index].quantity <= 0) {
        removeFromCart(index)
    } else {
        updateCartDisplay()
    }
}

function updateCartDisplay() {
    // Update cart count
    cartCount = cart.reduce((total, item) => total + item.quantity, 0)
    cartCountElement.textContent = cartCount

    // Update cart total
    cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0)
    cartTotalElement.textContent = cartTotal.toFixed(2)

    // Update cart items display
    renderCartItems()

    // Show/hide cart count badge
    if (cartCount > 0) {
        cartCountElement.style.display = "flex"
    } else {
        cartCountElement.style.display = "none"
    }

    saveCartToStorage()
}

function renderCartItems() {
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>Tu carrito está vacío</p>
                <p>¡Agrega algunos deliciosos platos!</p>
            </div>
        `
        return
    }

    cartItemsContainer.innerHTML = cart
        .map(
            (item, index) => `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                        <div class="cart-item-quantity">
                            <button class="quantity-btn" onclick="updateQuantity(${index}, -1)">-</button>
                            <span>${item.quantity}</span>
                            <button class="quantity-btn" onclick="updateQuantity(${index}, 1)">+</button>
                        </div>
                        <button class="remove-item" onclick="removeFromCart(${index})">Eliminar</button>
                    </div>
                </div>
            `
        )
        .join("")
}

function openCart() {
    cartSidebar.classList.add("active")
    cartOverlay.classList.add("active")
    document.body.style.overflow = "hidden"
}

function closeCartSidebar() {
    cartSidebar.classList.remove("active")
    cartOverlay.classList.remove("active")
    document.body.style.overflow = "auto"
}

function proceedToCheckout() {
    if (cart.length === 0) {
        alert("Tu carrito está vacío. ¡Agrega algunos platos primero!")
        return
    }

    const orderSummary = cart
        .map((item) => `${item.name} x${item.quantity} - $${(item.price * item.quantity).toFixed(2)}`)
        .join("\n")

    alert(
        `¡Gracias por tu pedido!\n\nResumen:\n${orderSummary}\n\nTotal: $${cartTotal.toFixed(2)}\n\nTu pedido será preparado pronto. ¡Disfruta de tu comida!`
    )

    // Clear cart after "checkout"
    cart = []
    updateCartDisplay()
    closeCartSidebar()
}

// Mobile Menu
function toggleMobileMenu() {
    navMenu.classList.toggle("active")
}

// Smooth Scrolling
function smoothScroll(e) {
    e.preventDefault()
    const targetId = e.target.getAttribute("href")

    if (targetId.startsWith("#")) {
        const targetSection = document.querySelector(targetId)
        if (targetSection) {
            const headerHeight = document.querySelector(".header").offsetHeight
            const targetPosition = targetSection.offsetTop - headerHeight

            window.scrollTo({
                top: targetPosition,
                behavior: "smooth",
            })
        }
    }
}

// Contact Form
function handleContactForm(e) {
    e.preventDefault()

    const formData = new FormData(e.target)
    const name = formData.get("name")
    const email = formData.get("email")
    const phone = formData.get("phone")
    const message = formData.get("message")

    // Simulate form submission
    alert(
        `¡Gracias ${name}!\n\nHemos recibido tu mensaje y te contactaremos pronto.\n\nDetalles:\nEmail: ${email}\nTeléfono: ${phone}\nMensaje: ${message}`
    )

    // Reset form
    e.target.reset()
}

// Header Scroll Effect
function handleHeaderScroll() {
    const header = document.querySelector(".header")
    if (window.scrollY > 100) {
        header.style.background = "rgba(255, 255, 255, 0.98)"
        header.style.boxShadow = "0 2px 20px rgba(0, 0, 0, 0.15)"
    } else {
        header.style.background = "rgba(255, 255, 255, 0.95)"
        header.style.boxShadow = "0 2px 20px rgba(0, 0, 0, 0.1)"
    }
}

// Animations
function initializeAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1"
                entry.target.style.transform = "translateY(0)"
            }
        })
    }, observerOptions)

    // Observe elements with animation attributes
    const animatedElements = document.querySelectorAll("[data-aos]")
    animatedElements.forEach((el) => {
        el.style.opacity = "0"
        el.style.transform = "translateY(30px)"
        el.style.transition = "all 0.6s ease"
        observer.observe(el)
    })
}

// Add to Cart Animation
function showAddToCartAnimation(button) {
    const originalText = button.textContent
    button.textContent = "¡Agregado!"
    button.style.background = "#4caf50"
    button.disabled = true

    setTimeout(() => {
        button.textContent = originalText
        button.style.background = "#d32f2f"
        button.disabled = false
    }, 1000)
}

// Utility Functions
function formatPrice(price) {
    return `$${price.toFixed(2)}`
}

// Make functions globally available for onclick handlers
window.updateQuantity = updateQuantity
window.removeFromCart = removeFromCart

// Additional Features

// Search functionality (if you want to add a search bar later)
function searchMenu(query) {
    const menuItems = document.querySelectorAll(".menu-item, .combo-item")
    const searchQuery = query.toLowerCase()

    menuItems.forEach((item) => {
        const title = item.querySelector("h3").textContent.toLowerCase()
        const description = item.querySelector("p").textContent.toLowerCase()

        if (title.includes(searchQuery) || description.includes(searchQuery)) {
            item.style.display = "block"
        } else {
            item.style.display = "none"
        }
    })
}

// Local Storage for cart persistence
function saveCartToStorage() {
    localStorage.setItem("candelariaCart", JSON.stringify(cart))
}

function loadCartFromStorage() {
    const savedCart = localStorage.getItem("candelariaCart")
    if (savedCart) {
        cart = JSON.parse(savedCart)
        updateCartDisplay()
    }
}

// Loading animation for images
function handleImageLoading() {
    const images = document.querySelectorAll("img")
    images.forEach((img) => {
        img.addEventListener("load", function () {
            this.style.opacity = "1"
        })

        img.addEventListener("error", function () {
            this.src = "/placeholder.svg?height=200&width=300"
        })
    })
}

// Performance optimization: Lazy loading for images
function initializeLazyLoading() {
    if ("IntersectionObserver" in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const img = entry.target
                    img.src = img.dataset.src
                    img.classList.remove("lazy")
                    imageObserver.unobserve(img)
                }
            })
        })

        const lazyImages = document.querySelectorAll("img[data-src]")
        lazyImages.forEach((img) => imageObserver.observe(img))
    }
}

console.log("Candelaria Food website loaded successfully! 🥢🍜")
