
if (window.innerWidth > 1024) {
    const pointer = document.getElementById('pointer');
    let pointerAbove = false;
    let pointerLeft = false;
    
    window.addEventListener('mousemove', (e) => {
        const xOffset = pointerLeft ? -100 : 12;
        const yOffset = pointerAbove ? -40 : 16;
        pointer.style.transform = `translate(${e.clientX + xOffset}px, ${e.clientY + yOffset}px)`;
        pointer.style.display = "flex";
    });

    const heatgang = document.getElementById('HeatGang');
    if (heatgang) {
        heatgang.addEventListener("mouseover", () => {
            pointer.textContent = "Born in Pune";
            pointer.style.width = "max-content";
            pointer.style.height = "auto"; 
            pointer.style.padding = "6px 14px";
            pointer.style.borderRadius = "10px";
            pointer.style.transition = "all 0.2s cubic-bezier(0.25, 1, 0.5, 1)";
        });

        heatgang.addEventListener("mouseleave", () => {
            pointer.textContent = "";
            pointer.style.width = "";
            pointer.style.height = "";
            pointer.style.padding = "";
            pointer.style.borderRadius = "";
            pointer.style.transition = "";
        });
    }

    const button = document.getElementById("button");
    if (button) {
        button.addEventListener("mouseover", () => {
            pointerLeft = true;
            pointer.textContent = "Ignite";
            pointer.style.width = "max-content";
            pointer.style.height = "auto"; 
            pointer.style.padding = "6px 14px";
            pointer.style.borderRadius = "10px";
            pointer.style.transition = "all 0.2s cubic-bezier(0.25, 1, 0.5, 1)";
        });

        button.addEventListener("mouseleave", () => {
            pointerLeft = false;
            pointer.textContent = "";
            pointer.style.width = "";
            pointer.style.height = "";
            pointer.style.padding = "";
            pointer.style.borderRadius = "";
            pointer.style.transition = "";
        });
    }

    const sidepic = document.querySelector(".sidepic");
    if (sidepic) {
        sidepic.addEventListener("mouseover", () => {
            pointerLeft = true;
            pointer.textContent = "Creative Partner";
            pointer.style.width = "max-content";
            pointer.style.height = "auto"; 
            pointer.style.padding = "6px 14px";
            pointer.style.borderRadius = "10px";
            pointer.style.transition = "all 0.2s cubic-bezier(0.25, 1, 0.5, 1)";
        });

        sidepic.addEventListener("mouseleave", () => {
            pointerLeft = false;
            pointer.textContent = "";
            pointer.style.width = "";
            pointer.style.height = "";
            pointer.style.padding = "";
            pointer.style.borderRadius = "";
            pointer.style.transition = "";
        });
    }

    const chatToggle = document.getElementById('chatbot-toggle');
    if (chatToggle) {
        chatToggle.addEventListener('mouseover', () => {
            pointerLeft = true;
        });
        chatToggle.addEventListener('mouseleave', () => {
            pointerLeft = false;
        });
    }

    const gridHoverData = [
        { selectors: '.item1, .item5', text: 'Branded Content' },
        { selectors: '.item2, .item6', text: 'Ad Films' },
        { selectors: '.item3, .item7', text: 'Photography' },
        { selectors: '.item4, .item8', text: 'Videography' }
    ];

    gridHoverData.forEach(data => {
        document.querySelectorAll(data.selectors).forEach(item => {
            item.addEventListener('mouseover', () => {
                pointer.textContent = data.text;
                pointer.style.width = "max-content";
                pointer.style.height = "auto"; 
                pointer.style.padding = "6px 14px";
                pointer.style.borderRadius = "10px";
                pointer.style.transition = "all 0.2s cubic-bezier(0.25, 1, 0.5, 1)";
            });
            item.addEventListener('mouseleave', () => {
                pointer.textContent = "";
                pointer.style.width = "";
                pointer.style.height = "";
                pointer.style.padding = "";
                pointer.style.borderRadius = "";
                pointer.style.transition = "";
            });
        });
    });

    const craftedByLink = document.querySelector('.crafted-by a');
    if (craftedByLink) {
        craftedByLink.addEventListener('mouseover', () => {
            pointerAbove = true;
            pointer.textContent = "DEVELOPER";
            pointer.style.width = "max-content";
            pointer.style.height = "auto"; 
            pointer.style.padding = "6px 14px";
            pointer.style.borderRadius = "10px";
            pointer.style.transition = "all 0.2s cubic-bezier(0.25, 1, 0.5, 1)";
        });

        craftedByLink.addEventListener('mouseleave', () => {
            pointerAbove = false;
            pointer.textContent = "";
            pointer.style.width = "";
            pointer.style.height = "";
            pointer.style.padding = "";
            pointer.style.borderRadius = "";
            pointer.style.transition = "";
        });
    }
}

const startNodes = document.querySelectorAll(".start");
startNodes.forEach(start => {
    start.addEventListener("mouseover", () => {
        pointer.textContent = "Make It Happen";
        pointer.style.width = "max-content";
        pointer.style.height = "auto"; 
        pointer.style.padding = "6px 14px";
        pointer.style.borderRadius = "10px";
        pointer.style.transition = "all 0.2s cubic-bezier(0.25, 1, 0.5, 1)";
    });

    start.addEventListener("mouseleave", () => {
        pointer.textContent = "";
        pointer.style.width = "";
        pointer.style.height = "";
        pointer.style.padding = "";
        pointer.style.borderRadius = "";
        pointer.style.transition = "";
    });
});

const pointerTextNodes = document.querySelectorAll(".pointer-text");
pointerTextNodes.forEach(node => {
    node.addEventListener("mouseover", () => {
        pointer.textContent = node.getAttribute("data-text");
        pointer.style.width = "max-content";
        pointer.style.height = "auto"; 
        pointer.style.padding = "6px 14px";
        pointer.style.borderRadius = "10px";
        pointer.style.transition = "all 0.2s cubic-bezier(0.25, 1, 0.5, 1)";
    });

    node.addEventListener("mouseleave", () => {
        pointer.textContent = "";
        pointer.style.width = "";
        pointer.style.height = "";
        pointer.style.padding = "";
        pointer.style.borderRadius = "";
        pointer.style.transition = "";
    });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
    else {
      entry.target.classList.remove('visible');
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.animate').forEach(el => observer.observe(el));

let locomotiveScroll;

function initLocomotiveScroll() {
    if (locomotiveScroll) return; 
    
    locomotiveScroll = new LocomotiveScroll();

    document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement && locomotiveScroll) {
                locomotiveScroll.scrollTo(targetElement, {
                    duration: 1.5,
                    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) 
                });
            }
        });
    });
}

let lastScroll = 0;
const navbar = document.querySelector('nav');

window.addEventListener('scroll', () => {
  const currentScroll = window.scrollY;

  if (currentScroll > lastScroll && currentScroll > 100) {
    navbar.classList.add('hidden');
  } else {
    navbar.classList.remove('hidden');
  }

  lastScroll = currentScroll;
});

const mainGridItems = document.querySelectorAll('.item1, .item2, .item3, .item4');
const gridContainer = document.querySelector('.grid');

if (gridContainer) {
    gridContainer.addEventListener('click', (e) => {
        const box = e.target.closest('.item1, .item2, .item3, .item4, .item5, .item6, .item7, .item8');
        
        if (box) {

            if (box.classList.contains('item1') || box.classList.contains('item2') || box.classList.contains('item3') || box.classList.contains('item4')) {
                
                if (window.innerWidth <= 768 && !box.classList.contains('active')) {
                    e.preventDefault();
                }

                mainGridItems.forEach(item => {
                    if (item !== box) item.classList.remove('active');
                });
                box.classList.add('active'); 
            }

            else if (box.classList.contains('item5') || box.classList.contains('item6') || box.classList.contains('item7') || box.classList.contains('item8')) {
                mainGridItems.forEach(item => item.classList.remove('active'));
            }
        }
    });
}

document.addEventListener('click', (e) => {
    if (!e.target.closest('.grid')) {
        mainGridItems.forEach(item => item.classList.remove('active'));
    }
});

let touchStartY = 0;
let touchStartX = 0;

window.addEventListener('touchstart', (e) => {
    touchStartY = e.touches[0].clientY;
    touchStartX = e.touches[0].clientX;
}, { passive: true });

window.addEventListener('touchmove', (e) => {
    const moveY = Math.abs(e.touches[0].clientY - touchStartY);
    const moveX = Math.abs(e.touches[0].clientX - touchStartX);

    if (moveY > 110 || moveX > 110) {
        mainGridItems.forEach(item => item.classList.remove('active'));
    }
}, { passive: true });

const bgVideo = document.getElementById('bg-video');
if (bgVideo && window.innerWidth <= 768) {
    const bgSource = document.createElement('source');
    bgSource.src = 'assets/backgroung.mp4';
    bgSource.type = 'video/mp4';
    bgVideo.appendChild(bgSource);
    bgVideo.load();
}

const video = document.getElementById('intro-video');
const intro = document.getElementById('intro');
const site = document.getElementById('main-site');

function revealSite() {
    if (site.style.display === 'block') return; 

    if (intro) {
        intro.style.transition = 'opacity 0.8s ease';
        intro.style.opacity = '0';
    }
    
    setTimeout(() => {
        if (intro) intro.style.display = 'none';
        document.body.style.overflow = '';

        setTimeout(() => {
            site.style.opacity = '1';
            initLocomotiveScroll();
        }, 50);
        
    }, 800);
}

if (window.innerWidth <= 1024) {
    if (intro) intro.style.display = 'none';
    document.body.style.overflow = '';
    site.style.opacity = '1';
    if (video) video.remove(); 

    initLocomotiveScroll();
} else {
    if (video) {
        const source = document.createElement('source');
        source.src = 'assets/intro.mp4';
        source.type = 'video/mp4';
        video.appendChild(source);
        video.load();
        
        const fallbackTimer = setTimeout(() => {
            revealSite();
        }, 6000);
        
        video.addEventListener('ended', () => {
            clearTimeout(fallbackTimer);
            revealSite();
        });

        video.play().catch(error => {
            setTimeout(() => {
                clearTimeout(fallbackTimer);
                revealSite();
            }, 1000);
        });
    } else {
        revealSite();
    }
}

const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        
        e.preventDefault(); 

        const btn = contactForm.querySelector('button[type="submit"]');
        const originalText = btn.textContent;

        btn.textContent = "Sending...";
        btn.disabled = true;

        const formData = new FormData(contactForm);

        fetch(contactForm.getAttribute('action') || 'https://formspree.io/f/xqeoaook', {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        })
        .then(response => {
            if (response.ok) {
                
                btn.textContent = "Message Sent!";
                btn.style.backgroundColor = "var(--accent)";
                btn.style.color = "var(--text-primary)";

                contactForm.reset();
            } else {
                return response.json().then(data => {
                    if (data && data.errors) {
                        throw new Error(data.errors.map(error => error.message).join(", "));
                    } else {
                        throw new Error("Form submission failed.");
                    }
                });
            }
        })
        .catch(error => {
            console.error("Submission error:", error);
            btn.textContent = "Error! Try Again";
            btn.style.backgroundColor = "#ff3333";
            btn.style.color = "var(--text-primary)";
        })
        .finally(() => {
            btn.disabled = false;
            
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.backgroundColor = "";
                btn.style.color = "";
            }, 3000);
        });
    });
}

const chatbotToggle = document.getElementById('chatbot-toggle');
const chatbotWindow = document.getElementById('chatbot-window');
const chatbotClose = document.getElementById('chatbot-close');
const chatbotMessages = document.getElementById('chatbot-messages');

const dialogTree = {
    start: {
        message: "Hi! I'm the HeatGang AI Assistant. How can I help you today?",
        options: [
            { text: "🎥 Services Offered", nextState: "services" },
            { text: "📁 View Portfolio", nextState: "portfolio" },
            { text: "💰 Pricing & Quotes", nextState: "pricing" },
            { text: "📞 Contact Info", nextState: "contact" }
        ]
    },
    services: {
        message: "We specialize in high-impact visual content. Here's what we do:\n\n• **Photography**: Product campaigns, fashion, lifestyle, & commercial shoots.\n• **Videography & Ad Films**: Cinematic brand commercials, high-retention reels, & social campaigns.\n• **Branded Content**: End-to-end creative strategies tailored to build brand identity.\n\nFrom script writing and art direction to the final edit, we build visual systems that convert.",
        options: [
            { text: "📁 View Portfolio", nextState: "portfolio" },
            { text: "💰 Pricing & Quotes", nextState: "pricing" },
            { text: "🏠 Main Menu", nextState: "start" }
        ]
    },
    portfolio: {
        message: "You can check out our latest work across platforms:\n\n• Click the **'Play'** section behind this chat for quick links.\n• 📄 [Download Portfolio PDF](assets/Portfolio.pdf) to view our formal PDF deck.\n• 📸 Follow us on YouTube (@heatgang-in) and Instagram (@heatgang.in) for updates, b-rolls, and project breakdowns.",
        options: [
            { text: "🎥 Services Offered", nextState: "services" },
            { text: "💰 Pricing & Quotes", nextState: "pricing" },
            { text: "🏠 Main Menu", nextState: "start" }
        ]
    },
    pricing: {
        message: "Every brand has unique needs, so we don't believe in generic pricing lists. Instead, we customize our price structure to the exact deliverables, production level, and project timeline you require. This ensures you only pay for what actually drives value for your business!\n\nWould you like to get a quote or view direct contact options?",
        options: [
            { text: "✍️ Fill Contact Form", action: "scrollToContact", nextState: "scrolled" },
            { text: "📞 Contact Info", nextState: "contact" },
            { text: "🏠 Main Menu", nextState: "start" }
        ]
    },
    contact: {
        message: "We'd love to connect! You can reach the HeatGang team here:\n\n• 💬 **WhatsApp**: [+91 76662 10299](https://wa.me/917666210299)\n• ✉️ **Email**: heatgangstudio@gmail.com\n• 📍 **Location**: Pune, Maharashtra (We travel and execute shoots worldwide!)\n\nOr click below to open the connect form directly on the page.",
        options: [
            { text: "✍️ Fill Contact Form", action: "scrollToContact", nextState: "scrolled" },
            { text: "🎥 Services Offered", nextState: "services" },
            { text: "🏠 Main Menu", nextState: "start" }
        ]
    },
    scrolled: {
        message: "I have scrolled the page down to our **'Let's Connect'** form! Please fill out your details and project scope, and our creative team will get back to you within 24 hours.",
        options: [
            { text: "🎥 Services Offered", nextState: "services" },
            { text: "📁 View Portfolio", nextState: "portfolio" },
            { text: "🏠 Main Menu", nextState: "start" }
        ]
    }
};

const formatMessage = (text) => {
    let escaped = text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");

    escaped = escaped.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");

    escaped = escaped.replace(/• /g, "&bull; ");

    escaped = escaped.replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" style="color: var(--accent); text-decoration: underline; font-weight: bold;">$1</a>');

    return escaped.replace(/\n/g, "<br>");
};

if (chatbotToggle && chatbotWindow && chatbotMessages) {
    
    const stopScrollPropagation = (e) => {
        e.stopPropagation();
    };
    chatbotWindow.addEventListener('wheel', stopScrollPropagation, { passive: false });
    chatbotWindow.addEventListener('touchmove', stopScrollPropagation, { passive: false });
    chatbotWindow.addEventListener('touchstart', stopScrollPropagation, { passive: true });

    chatbotMessages.addEventListener('wheel', (e) => {
        const scrollTop = chatbotMessages.scrollTop;
        const scrollHeight = chatbotMessages.scrollHeight;
        const height = chatbotMessages.clientHeight;
        const delta = e.deltaY;

        if (delta < 0 && scrollTop <= 0) {
            e.preventDefault();
        }
        if (delta > 0 && scrollTop + height >= scrollHeight) {
            e.preventDefault();
        }
    }, { passive: false });

    let touchStartY = 0;
    chatbotMessages.addEventListener('touchstart', (e) => {
        touchStartY = e.touches[0].clientY;
    }, { passive: true });

    chatbotMessages.addEventListener('touchmove', (e) => {
        const scrollTop = chatbotMessages.scrollTop;
        const scrollHeight = chatbotMessages.scrollHeight;
        const height = chatbotMessages.clientHeight;
        const touchY = e.touches[0].clientY;
        const delta = touchStartY - touchY; 

        if (delta < 0 && scrollTop <= 0) {
            e.preventDefault();
        }
        if (delta > 0 && scrollTop + height >= scrollHeight) {
            e.preventDefault();
        }
    }, { passive: false });

    const renderOptions = (stateName) => {
        const state = dialogTree[stateName];
        if (!state || !state.options) return;

        const optionsContainer = document.createElement('div');
        optionsContainer.classList.add('chatbot-options-inline');

        state.options.forEach(opt => {
            const btn = document.createElement('button');
            btn.classList.add('chatbot-option-btn');
            btn.textContent = opt.text;
            btn.addEventListener('click', () => handleOptionSelect(opt, optionsContainer));
            optionsContainer.appendChild(btn);
        });

        chatbotMessages.appendChild(optionsContainer);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    };

    const handleOptionSelect = (option, container) => {
        
        const buttons = container.querySelectorAll('button');
        buttons.forEach(btn => btn.disabled = true);

        const userMsg = document.createElement('div');
        userMsg.classList.add('message', 'user-message');
        userMsg.textContent = option.text;
        chatbotMessages.appendChild(userMsg);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;

        if (option.action === 'scrollToContact') {
            const contactSection = document.getElementById('section5');
            if (contactSection) {
                if (locomotiveScroll) {
                    locomotiveScroll.scrollTo(contactSection);
                } else {
                    contactSection.scrollIntoView({ behavior: 'smooth' });
                }
            }
        }

        const typingIndicator = document.createElement('div');
        typingIndicator.classList.add('message', 'ai-message', 'typing-indicator');
        typingIndicator.innerHTML = '<span class="dot"></span><span class="dot"></span><span class="dot"></span>';
        chatbotMessages.appendChild(typingIndicator);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;

        setTimeout(() => {
            typingIndicator.remove();

            const nextState = dialogTree[option.nextState];
            if (nextState) {
                const aiMsg = document.createElement('div');
                aiMsg.classList.add('message', 'ai-message');
                aiMsg.innerHTML = formatMessage(nextState.message);
                chatbotMessages.appendChild(aiMsg);
                chatbotMessages.scrollTop = chatbotMessages.scrollHeight;

                renderOptions(option.nextState);
            }
        }, 700);
    };

    chatbotToggle.addEventListener('click', () => {
        chatbotWindow.classList.toggle('hidden');
    });

    chatbotClose.addEventListener('click', () => {
        chatbotWindow.classList.add('hidden');
    });

    renderOptions('start');
}