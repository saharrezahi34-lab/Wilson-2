
"use strict";

document.addEventListener("DOMContentLoaded", () => {
    buildSiteChrome();
    setupNavigation();
    setupReadingProgress();
    setupRevealMotion();
    setupServiceSelector();
    setupFaqAccordion();
    setupGalleryViewer();
    setupEstimateForm();
    setupBackToTop();
    setupCustomCursor();
    setupPageEntrance();
});


function buildSiteChrome() {
    const headerMount = document.getElementById("site-header");
    const footerMount = document.getElementById("site-footer");

    if (headerMount) {
        headerMount.innerHTML = `
      <header class="site-header">
        <div class="header-inner">
          <a class="brand" href="index.html" aria-label="Wilson Plumbing home">
            <span class="brand-name">WILSON PLUMBING</span>
            <span class="brand-subtitle">Est. 1947 · Austin, TX</span>
          </a>

          <nav class="primary-nav" id="primary-navigation" aria-label="Main navigation">
            <a href="index.html">Home</a>
            <a href="services.html">Services</a>
            <a href="about.html">About</a>
            <a href="work.html">Our Work</a>
            <a href="blog.html">Plumbing Tips</a>
            <a href="contact.html">Contact</a>
          </nav>

          <div class="header-actions">
            <a class="header-phone" href="tel:+15124528223">
              (512) 452-8223
              <small>Austin, Texas</small>
            </a>
            <a class="action action--orange header-cta" href="contact.html">
              Request estimate <span aria-hidden="true">↗</span>
            </a>
          </div>

          <button class="menu-toggle" type="button"
            aria-label="Open navigation menu"
            aria-controls="primary-navigation"
            aria-expanded="false">
            <span></span><span></span>
          </button>
        </div>
      </header>
    `;
    }


    if (footerMount) {
        footerMount.innerHTML = `
      <footer class="site-footer">
        <div class="footer-main">
          <div class="footer-brand">
            <a class="brand" href="index.html">
              <span class="brand-name">WILSON PLUMBING</span>
              <span class="brand-subtitle">Est. 1947 · Austin, TX</span>
            </a>
            <p>
              A third-generation family plumbing business with Texas
              roots dating to 1947 and an Austin location opened in 1985.
            </p>
          </div>

          <div class="footer-column">
            <h3>Navigate</h3>
            <a href="index.html">Home</a>
            <a href="services.html">Services</a>
            <a href="about.html">Our Story</a>
            <a href="work.html">Our Work</a>
            <a href="blog.html">Plumbing Tips</a>
            <a href="contact.html">Contact</a>
          </div>

          <div class="footer-column">
            <h3>Contact</h3>
            <a href="tel:+15124528223">(512) 452-8223</a>
            <a href="mailto:info@wilsonplumbingaustin.com">
              info@wilsonplumbingaustin.com
            </a>
            <p>906 E 47th Street<br>Austin, TX 78751</p>
          </div>

          <div class="footer-column">
            <h3>Credentials</h3>
            <p>Texas Master Plumber<br>License ML 12266</p>
            <p>BBB accredited</p>
            <p>Call the office for current hours.</p>
          </div>
        </div>

        <div class="footer-bottom">
          <p>© <span data-current-year></span> Wilson Plumbing Company Inc.</p>
          <p>Website concept for Wilson Plumbing Company Inc.</p>
        </div>
      </footer>
    `;
    }


    const year = document.querySelector("[data-current-year]");
    if (year) year.textContent = new Date().getFullYear();

    markActivePage();
    createMobileActionBar();
}



function markActivePage() {
    const current = location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll(".primary-nav a").forEach((link) => {
        if (link.getAttribute("href") === current) {
            link.setAttribute("aria-current", "page");
        }
    });
}



function createMobileActionBar() {
    if (document.querySelector(".mobile-action-bar")) return;

    const bar = document.createElement("div");
    bar.className = "mobile-action-bar";
    bar.innerHTML = `
    <a class="mobile-call" href="tel:+15124528223">
      <span aria-hidden="true">↗</span> Call
    </a>
    <a class="mobile-estimate" href="contact.html">
      Request an estimate <span aria-hidden="true">↗</span>
    </a>
  `;
    document.body.appendChild(bar);
}


function setupNavigation() {
    const button = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".primary-nav");

    if (!button || !nav) return;

    const close = () => {
        button.setAttribute("aria-expanded", "false");
        button.setAttribute("aria-label", "Open navigation menu");
        nav.classList.remove("is-open");
        document.body.classList.remove("menu-open");
    };

    const open = () => {
        button.setAttribute("aria-expanded", "true");
        button.setAttribute("aria-label", "Close navigation menu");
        nav.classList.add("is-open");
        document.body.classList.add("menu-open");
    };

    button.addEventListener("click", () => {
        button.getAttribute("aria-expanded") === "true" ? close() : open();
    });

    nav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", close);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") close();
    });

    document.addEventListener("click", (event) => {
        const expanded = button.getAttribute("aria-expanded") === "true";
        if (expanded && !nav.contains(event.target) && !button.contains(event.target)) {
            close();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 850) close();
    });

    const header = document.querySelector(".site-header");
    const updateHeader = () => {
        if (header) header.classList.toggle("is-scrolled", window.scrollY > 16);
    };

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
}



function setupReadingProgress() {
    const line = document.querySelector(".reading-line");
    if (!line) return;

    const update = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const value = max > 0 ? (window.scrollY / max) * 100 : 0;
        line.style.width = `${Math.min(100, value)}%`;
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
}



function setupRevealMotion() {
    const targets = document.querySelectorAll(
        ".proof-strip__item, .section-heading, .service-console__layout, " +
        ".origin-section__content, .material-unit, .project-signal__body, " +
        ".feedback-unit, .dispatch-band, .content-section, .data-panel, " +
        ".service-detail, .gallery-item, .blog-card"
    );

    targets.forEach((element) => element.setAttribute("data-reveal", ""));

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced || !("IntersectionObserver" in window)) {
        targets.forEach((element) => element.classList.add("is-visible"));
        return;
    }

    const observer = new IntersectionObserver((entries, activeObserver) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            activeObserver.unobserve(entry.target);
        });
    }, {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px"
    });

    targets.forEach((element) => observer.observe(element));
}



const serviceContent = [
    {
        title: "Residential construction & remodeling",
        text: "Plumbing for residential new construction and remodeling. Discuss your project requirements with the Wilson Plumbing team.",
        code: "SERVICE / 01",
        link: "services.html#residential"
    },
    {
        title: "Under-slab drain replacement",
        text: "When a drain line beneath a concrete slab needs replacing, discuss the symptoms, property, and access considerations with our team.",
        code: "SERVICE / 02",
        link: "services.html#under-slab"
    },
    {
        title: "Plumbing service & repair",
        text: "Plumbing service and repair for residential plumbing needs. Contact Wilson Plumbing to describe the issue and request an estimate.",
        code: "SERVICE / 03",
        link: "services.html#repair"
    },
    {
        title: "Commercial new construction",
        text: "Commercial new construction plumbing. Get in touch to discuss project requirements and the scope of work.",
        code: "SERVICE / 04",
        link: "services.html#commercial-new"
    },
    {
        title: "Commercial contract maintenance",
        text: "For commercial properties, discuss your maintenance needs and the scope of an ongoing service arrangement with our team.",
        code: "SERVICE / 05",
        link: "services.html#maintenance"
    }
];



function setupServiceSelector() {
    const tabs = document.querySelectorAll(".service-selector__tab");
    const panel = document.querySelector("#service-panel");

    if (!tabs.length || !panel) return;

    function activate(index, moveFocus = false) {
        const item = serviceContent[index];
        if (!item) return;

        tabs.forEach((tab, tabIndex) => {
            const active = tabIndex === index;
            tab.classList.toggle("is-active", active);
            tab.setAttribute("aria-selected", String(active));
            tab.setAttribute("tabindex", active ? "0" : "-1");
        });

        panel.setAttribute("aria-labelledby", `service-tab-${index + 1}`);
        panel.innerHTML = `
      <div class="service-display__visual" aria-hidden="true">
        <div class="service-display__visual-mark">
          <span>WP</span><i></i><i></i><i></i>
        </div>
        <span class="service-display__visual-caption">SERVICE DIVISION / 00${index + 1}</span>
      </div>
      <div class="service-display__content">
        <span class="eyebrow">${item.code}</span>
        <h3>${item.title}</h3>
        <p>${item.text}</p>
        <a class="action action--navy" href="${item.link}">
          Service details <span aria-hidden="true">↗</span>
        </a>
      </div>
    `;
        
        

    if (moveFocus) tabs[index].focus();
    }

    tabs.forEach((tab, index) => {
        tab.addEventListener("click", () => activate(index));

        tab.addEventListener("keydown", (event) => {
            let next = index;

            if (event.key === "ArrowDown" || event.key === "ArrowRight") {
                next = (index + 1) % tabs.length;
            } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
                next = (index - 1 + tabs.length) % tabs.length;
            } else if (event.key === "Home") {
                next = 0;
            } else if (event.key === "End") {
                next = tabs.length - 1;
            } else {
                return;
            }

            event.preventDefault();
            activate(next, true);
        });
    });

    activate(0);
}



function setupFaqAccordion() {
    document.querySelectorAll(".faq-question").forEach((button) => {
        const answer = button.nextElementSibling;
        if (!answer || !answer.classList.contains("faq-answer")) return;

        button.setAttribute("aria-expanded", "false");
        answer.style.maxHeight = "0px";

        button.addEventListener("click", () => {
            const expanded = button.getAttribute("aria-expanded") === "true";
            button.setAttribute("aria-expanded", String(!expanded));
            answer.style.maxHeight = expanded ? "0px" : `${answer.scrollHeight}px`;

            const symbol = button.querySelector("[data-faq-symbol]");
            if (symbol) symbol.textContent = expanded ? "+" : "−";
        });
    });
}



function setupGalleryViewer() {
    const items = document.querySelectorAll(".gallery-item");
    if (!items.length) return;

    const viewer = document.createElement("div");
    viewer.className = "lightbox";
    viewer.setAttribute("role", "dialog");
    viewer.setAttribute("aria-modal", "true");
    viewer.setAttribute("aria-label", "Project photograph");

    viewer.innerHTML = `
    <button class="lightbox-close" type="button" aria-label="Close image">×</button>
    <img src="" alt="">
  `;

    document.body.appendChild(viewer);

    const imageView = viewer.querySelector("img");
    const closeButton = viewer.querySelector(".lightbox-close");
    let previousFocus = null;

    const close = () => {
        viewer.classList.remove("is-open");
        document.body.style.overflow = "";
        imageView.removeAttribute("src");
        if (previousFocus) previousFocus.focus();
    };

    const open = (item, image) => {
        previousFocus = document.activeElement;
        imageView.src = image.currentSrc || image.src;
        imageView.alt = image.alt || "Project photograph";
        viewer.classList.add("is-open");
        document.body.style.overflow = "hidden";
        closeButton.focus();
    };

    items.forEach((item) => {
        const image = item.querySelector("img");
        if (!image) return;

        if (item.tagName !== "BUTTON") {
            item.setAttribute("role", "button");
            item.setAttribute("tabindex", "0");
            item.setAttribute("aria-label", `View image: ${image.alt}`);
        }

        item.addEventListener("click", () => open(item, image));

        if (item.tagName !== "BUTTON") {
            item.addEventListener("keydown", (event) => {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    open(item, image);
                }
            });
        }
    });

    closeButton.addEventListener("click", close);

    viewer.addEventListener("click", (event) => {
        if (event.target === viewer) close();
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && viewer.classList.contains("is-open")) close();
    });
}




function setupEstimateForm() {
    const form = document.querySelector("[data-estimate-form]");
    if (!form) return;

    const success = form.querySelector(".form-success");
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[+\d\s().-]{7,22}$/;

    function fieldError(field, message) {
        const wrapper = field.closest(".form-field");
        if (!wrapper) return;

        let error = wrapper.querySelector(".field-error");

        if (!error) {
            error = document.createElement("span");
            error.className = "field-error";
            wrapper.appendChild(error);
        }

        error.textContent = message;
        field.setAttribute("aria-invalid", "true");
    }

    function clearError(field) {
        const wrapper = field.closest(".form-field");
        const error = wrapper?.querySelector(".field-error");
        if (error) error.textContent = "";
        field.removeAttribute("aria-invalid");
    }

    function validate(field) {
        clearError(field);
        const value = field.value.trim();

        if (field.required && !value) {
            fieldError(field, "This field is required.");
            return false;
        }

        if (!value) return true;

        if (field.type === "email" && !emailRegex.test(value)) {
            fieldError(field, "Enter a valid email address.");
            return false;
        }

        if (field.type === "tel") {
            const digits = value.replace(/\D/g, "");
            if (!phoneRegex.test(value) || digits.length < 7) {
                fieldError(field, "Enter a valid phone number.");
                return false;
            }
        }

        return true;
    }




    const requiredFields = [...form.querySelectorAll(
        "input[required], select[required], textarea[required]"
    )].filter((field) => field.type !== "radio");

    requiredFields.forEach((field) => {
        field.addEventListener("blur", () => validate(field));
        field.addEventListener("input", () => {
            if (field.getAttribute("aria-invalid") === "true") validate(field);
        });
    });

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        let valid = true;
        let firstInvalid = null;

        requiredFields.forEach((field) => {
            if (!validate(field)) {
                valid = false;
                if (!firstInvalid) firstInvalid = field;
            }
        });

        const radioGroups = new Map();

        form.querySelectorAll('input[type="radio"][required]').forEach((radio) => {
            if (!radioGroups.has(radio.name)) radioGroups.set(radio.name, []);
            radioGroups.get(radio.name).push(radio);
        });

        radioGroups.forEach((group) => {
            const chosen = group.some((radio) => radio.checked);
            const wrapper = group[0].closest(".form-field");

            if (!chosen) {
                valid = false;
                firstInvalid ||= group[0];

                if (wrapper) {
                    let error = wrapper.querySelector(".field-error");
                    if (!error) {
                        error = document.createElement("span");
                        error.className = "field-error";
                        wrapper.appendChild(error);
                    }
                    error.textContent = "Please select an option.";
                }
            } else if (wrapper) {
                const error = wrapper.querySelector(".field-error");
                if (error) error.textContent = "";
            }
        });

        if (!valid) {
            firstInvalid?.focus();
            return;
        }

        if (success) {
            success.textContent =
                "Thank you. Your form passed this front-end demonstration. " +
                "No information has been transmitted or stored. A secure form " +
                "service must be connected before this website is used for real enquiries.";
            success.classList.add("is-visible");
            success.setAttribute("role", "status");
        }
        form.reset();
    });
}



function setupBackToTop() {
    const button = document.querySelector("[data-back-to-top]");
    if (!button) return;

    const update = () => {
        button.hidden = window.scrollY < 500;
    };

    update();
    window.addEventListener("scroll", update, { passive: true });

    button.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}



/* Premium pointer treatment: only enabled where a precise mouse/trackpad exists. */
function setupCustomCursor() {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cursor = document.createElement("div"); cursor.className = "custom-cursor"; cursor.setAttribute("aria-hidden", "true"); cursor.innerHTML = "<span></span>"; document.body.appendChild(cursor); document.body.classList.add("has-custom-cursor");
    let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y, frame = 0;
    const render = () => { x += (tx-x)*.22; y += (ty-y)*.22; cursor.style.transform = `translate3d(${x}px,${y}px,0)`; if(Math.abs(tx-x)+Math.abs(ty-y)>.1) frame=requestAnimationFrame(render); else frame=0; };
    document.addEventListener("pointermove", e => { tx=e.clientX; ty=e.clientY; if(!frame) frame=requestAnimationFrame(render); cursor.classList.add("is-visible"); }, {passive:true});
    const selector="a,button,input,select,textarea,[role='button'],.gallery-item";
    document.addEventListener("pointerover",e=>{if(e.target.closest(selector))cursor.classList.add("is-hover");});
    document.addEventListener("pointerout",e=>{if(e.target.closest(selector))cursor.classList.remove("is-hover");});
    document.addEventListener("pointerleave",()=>cursor.classList.remove("is-visible"));
}
function setupPageEntrance() {
    const hero=document.querySelector(".page-intro, .command-hero, .error-page"); if(!hero)return;
    hero.classList.add("hero-enter"); requestAnimationFrame(()=>setTimeout(()=>hero.classList.add("hero-entered"),30));
}
