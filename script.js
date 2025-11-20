window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
    link.addEventListener('click', () => {
        const navbarCollapse = document.querySelector('.navbar-collapse');
        const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
        if (bsCollapse && window.innerWidth < 992) {
            bsCollapse.hide();
        }
    });
});

document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.animate-fade-up, .animate-scale, .animate-slide-left, .animate-slide-right, .animate-fade-in').forEach(el => {
    observer.observe(el);
});

function handleSubmit(e) {
    e.preventDefault();
    alert('Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi sớm nhất.');
    e.target.reset();
}


function typeNodesSequential(nodes, parent, delay = 100, callback) {
    let i = 0;

    function typeNextNode() {
        if (i >= nodes.length) {
            if (callback) callback();
            return;
        }

        const node = nodes[i];

        if (node.nodeType === Node.TEXT_NODE) {
            let text = node.textContent;
            let j = 0;

            function typeChar() {
                if (j < text.length) {
                    parent.append(text[j]);
                    j++;
                    setTimeout(typeChar, delay);
                } else {
                    i++;
                    typeNextNode();
                }
            }
            typeChar();
        } else if (node.nodeType === Node.ELEMENT_NODE) {
            let el = document.createElement(node.tagName);
            el.className = node.className;
            el.style.cssText = node.style.cssText;
            parent.appendChild(el);

            typeNodesSequential(Array.from(node.childNodes), el, delay, () => {
                i++;
                typeNextNode();
            });
        }
    }

    typeNextNode();
}

const heroTitle = document.getElementById("hero-title");
const originalNodes = Array.from(heroTitle.childNodes);
heroTitle.innerHTML = "";
typeNodesSequential(originalNodes, heroTitle, 100);
