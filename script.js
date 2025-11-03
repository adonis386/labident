// Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    menuToggle.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        menuToggle.classList.remove('active');
    });
});

// FAQ Accordion
document.querySelectorAll('.faq-item').forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        
        // Close all FAQ items
        document.querySelectorAll('.faq-item').forEach(faqItem => {
            faqItem.classList.remove('active');
        });
        
        // Open clicked item if it was closed
        if (!isActive) {
            item.classList.add('active');
        }
    });
});

// Form Handling
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // Here you would typically send the data to a server
        console.log('Form submitted:', data);
        
        // Show success message
        alert('¡Gracias por tu consulta! Nos pondremos en contacto contigo pronto.');
        
        // Reset form
        contactForm.reset();
        
        // Update placeholder labels
        updateFormLabels();
    });
}

// Language Toggle Functionality
const translations = {
    es: {
        'hero.title': 'Sonrisas que Transforman Vidas',
        'hero.subtitle': 'Innovación dental de vanguardia en Providencia. Experiencia, tecnología y excelencia en cada tratamiento.',
        'hero.cta': 'Agendar Consulta',
        'hero.learn': 'Conocer Servicios',
        'features.expertise.title': 'Expertos Certificados',
        'features.expertise.desc': 'Profesionales altamente capacitados con experiencia internacional',
        'features.technology.title': 'Tecnología de Vanguardia',
        'features.technology.desc': 'Equipos de última generación para diagnósticos precisos',
        'features.quality.title': 'Calidad Garantizada',
        'features.quality.desc': 'Comprometidos con la excelencia en cada procedimiento',
        'features.care.title': 'Atención Personalizada',
        'features.care.desc': 'Trato humano y dedicado a cada paciente',
        'about.title': 'Sobre Nosotros',
        'about.subtitle': 'Más de una década transformando sonrisas en Providencia',
        'about.vision.title': 'Nuestra Visión',
        'about.vision.desc': 'En Labident, creemos que una sonrisa saludable es fundamental para el bienestar integral de cada persona. Nos dedicamos a proporcionar servicios dentales excepcionales utilizando las últimas tecnologías y técnicas actualizadas en un ambiente acogedor y profesional.',
        'about.mission.title': 'Nuestra Misión',
        'about.mission.desc': 'Ofrecer tratamientos dentales de la más alta calidad, combinando experiencia clínica, innovación tecnológica y un enfoque humano personalizado. Nos comprometemos a educar a nuestros pacientes sobre salud bucal y proporcionar soluciones integrales que mejoren su calidad de vida.',
        'about.values.title': 'Nuestros Valores',
        'about.values.item1': 'Excelencia en cada procedimiento',
        'about.values.item2': 'Ética profesional inquebrantable',
        'about.values.item3': 'Innovación continua',
        'about.values.item4': 'Compromiso con la satisfacción del paciente',
        'about.stats.patients': 'Pacientes Atendidos',
        'about.stats.years': 'Años de Experiencia',
        'about.stats.satisfaction': 'Satisfacción del Paciente',
        'services.title': 'Nuestros Servicios',
        'services.subtitle': 'Soluciones integrales para tu salud dental',
        'services.cleaning.title': 'Limpieza Dental Profesional',
        'services.cleaning.desc': 'Higiene completa para prevenir enfermedades y mantener tu sonrisa brillante',
        'services.whitening.title': 'Blanqueamiento Dental',
        'services.whitening.desc': 'Técnicas avanzadas para aclarar tu sonrisa de forma segura y efectiva',
        'services.implants.title': 'Implantes Dentales',
        'services.implants.desc': 'Reemplazo dental permanente con la última tecnología en implantes',
        'services.orthodontics.title': 'Ortodoncia',
        'services.orthodontics.desc': 'Ortodoncia tradicional y invisible para alinear perfectamente tus dientes',
        'services.root.title': 'Tratamiento de Conducto',
        'services.root.desc': 'Salvamos tu diente con procedimientos indoloros y modernos',
        'services.cosmetic.title': 'Odontología Estética',
        'services.cosmetic.desc': 'Transformación de tu sonrisa con carillas, coronas y diseños personalizados',
        'services.cta': 'Más información →',
        'portfolio.title': 'Casos de Éxito',
        'portfolio.subtitle': 'Transformaciones reales que nos enorgullecen',
        'portfolio.case1.title': 'Blanqueamiento Profesional',
        'portfolio.case1.desc': 'Transformación completa en 3 sesiones',
        'portfolio.case2.title': 'Ortodoncia Invisible',
        'portfolio.case2.desc': 'Alineación perfecta en 18 meses',
        'portfolio.case3.title': 'Reconstrucción Completa',
        'portfolio.case3.desc': 'Implantes y estética dental integral',
        'testimonials.title': 'Lo que Dicen Nuestros Pacientes',
        'testimonials.subtitle': 'Testimonios reales de personas que confiaron en nosotros',
        'testimonials.test1.text': '"Excelente atención profesional. El equipo es muy amable y los tratamientos son de primera calidad. Mi sonrisa ha mejorado increíblemente."',
        'testimonials.test1.name': 'María González',
        'testimonials.test1.treatment': 'Blanqueamiento',
        'testimonials.test2.text': '"El mejor dentista al que he ido. Profesionales, modernos y muy cuidadosos. El proceso de implantes fue mucho más cómodo de lo que esperaba."',
        'testimonials.test2.name': 'Carlos Mendoza',
        'testimonials.test2.treatment': 'Implantes',
        'testimonials.test3.text': '"Recuerdo y atención al detalle impresionantes. Me explicaron todo paso a paso y ahora tengo una sonrisa perfecta gracias al tratamiento de ortodoncia."',
        'testimonials.test3.name': 'Ana Martínez',
        'testimonials.test3.treatment': 'Ortodoncia',
        'blog.title': 'Artículos de Interés',
        'blog.subtitle': 'Consejos y actualizaciones sobre salud dental',
        'blog.article1.title': '¿Cómo Cuidar tus Dientes en Casa?',
        'blog.article1.desc': 'Consejos profesionales para mantener una higiene oral óptima...',
        'blog.article2.title': 'Ventajas de la Ortodoncia Invisible',
        'blog.article2.desc': 'Descubre por qué cada vez más personas eligen esta opción...',
        'blog.article3.title': 'Implantes Dentales: Todo lo que Necesitas Saber',
        'blog.article3.desc': 'Información completa sobre este tratamiento revolucionario...',
        'faq.title': 'Preguntas Frecuentes',
        'faq.subtitle': 'Respuestas a las consultas más comunes',
        'faq.q1.question': '¿Con qué frecuencia debo visitar al dentista?',
        'faq.q1.answer': 'Recomendamos una visita cada 6 meses para limpiezas profesionales y revisiones. Sin embargo, dependiendo de tu salud dental, tu dentista puede sugerir visitas más frecuentes.',
        'faq.q2.question': '¿Cuánto dura un tratamiento de blanqueamiento?',
        'faq.q2.answer': 'Los resultados pueden durar entre 1 a 3 años dependiendo de tus hábitos (alimentación, higiene, tabaco). Con cuidados apropiados y seguimiento, puedes mantener tu sonrisa brillante por mucho tiempo.',
        'faq.q3.question': '¿Los implantes dentales son dolorosos?',
        'faq.q3.answer': 'No. El procedimiento se realiza con anestesia local, por lo que no sentirás dolor durante la cirugía. Después, la mayoría de los pacientes experimentan solo molestias leves que se manejan con medicamentos suaves.',
        'faq.q4.question': '¿Aceptan seguros médicos?',
        'faq.q4.answer': 'Sí, trabajamos con múltiples compañías de seguros. Contacta con nosotros para verificar si tu seguro tiene cobertura en nuestra clínica y qué procedimientos están incluidos.',
        'contact.title': 'Contáctanos',
        'contact.subtitle': 'Estamos aquí para ayudarte. Agenda tu consulta hoy',
        'contact.address.title': 'Dirección',
        'contact.phone.title': 'Teléfono',
        'contact.email.title': 'Email',
        'contact.social.title': 'Redes Sociales',
        'form.name.label': 'Nombre Completo',
        'form.email.label': 'Email',
        'form.phone.label': 'Teléfono',
        'form.service.label': 'Servicio de Interés',
        'form.service.placeholder': 'Selecciona un servicio',
        'form.service.cleaning': 'Limpieza Dental',
        'form.service.whitening': 'Blanqueamiento',
        'form.service.implants': 'Implantes',
        'form.service.orthodontics': 'Ortodoncia',
        'form.service.root': 'Tratamiento de Conducto',
        'form.service.cosmetic': 'Odontología Estética',
        'form.service.consultation': 'Consulta General',
        'form.message.label': 'Mensaje',
        'form.submit': 'Enviar Consulta',
        'footer.desc': 'Clínica dental moderna comprometida con tu salud y bienestar',
        'footer.quick.title': 'Enlaces Rápidos',
        'footer.services.title': 'Servicios',
        'footer.follow.title': 'Síguenos'
    },
    en: {
        'hero.title': 'Smiles That Transform Lives',
        'hero.subtitle': 'Cutting-edge dental innovation in Providencia. Experience, technology, and excellence in every treatment.',
        'hero.cta': 'Schedule Consultation',
        'hero.learn': 'Learn About Services',
        'features.expertise.title': 'Certified Experts',
        'features.expertise.desc': 'Highly trained professionals with international experience',
        'features.technology.title': 'Cutting-Edge Technology',
        'features.technology.desc': 'State-of-the-art equipment for precise diagnostics',
        'features.quality.title': 'Guaranteed Quality',
        'features.quality.desc': 'Committed to excellence in every procedure',
        'features.care.title': 'Personalized Care',
        'features.care.desc': 'Human and dedicated treatment for each patient',
        'about.title': 'About Us',
        'about.subtitle': 'Over a decade transforming smiles in Providencia',
        'about.vision.title': 'Our Vision',
        'about.vision.desc': 'At Labident, we believe that a healthy smile is fundamental to each person\'s overall well-being. We are dedicated to providing exceptional dental services using the latest technologies and updated techniques in a welcoming and professional environment.',
        'about.mission.title': 'Our Mission',
        'about.mission.desc': 'To offer dental treatments of the highest quality, combining clinical experience, technological innovation, and a personalized human approach. We commit to educating our patients about oral health and providing comprehensive solutions that improve their quality of life.',
        'about.values.title': 'Our Values',
        'about.values.item1': 'Excellence in every procedure',
        'about.values.item2': 'Unwavering professional ethics',
        'about.values.item3': 'Continuous innovation',
        'about.values.item4': 'Commitment to patient satisfaction',
        'about.stats.patients': 'Patients Treated',
        'about.stats.years': 'Years of Experience',
        'about.stats.satisfaction': 'Patient Satisfaction',
        'services.title': 'Our Services',
        'services.subtitle': 'Comprehensive solutions for your dental health',
        'services.cleaning.title': 'Professional Dental Cleaning',
        'services.cleaning.desc': 'Complete hygiene to prevent diseases and keep your smile bright',
        'services.whitening.title': 'Teeth Whitening',
        'services.whitening.desc': 'Advanced techniques to safely and effectively brighten your smile',
        'services.implants.title': 'Dental Implants',
        'services.implants.desc': 'Permanent dental replacement with the latest implant technology',
        'services.orthodontics.title': 'Orthodontics',
        'services.orthodontics.desc': 'Traditional and invisible orthodontics to perfectly align your teeth',
        'services.root.title': 'Root Canal Treatment',
        'services.root.desc': 'Save your tooth with painless and modern procedures',
        'services.cosmetic.title': 'Aesthetic Dentistry',
        'services.cosmetic.desc': 'Smile transformation with veneers, crowns, and personalized designs',
        'services.cta': 'Learn more →',
        'portfolio.title': 'Success Stories',
        'portfolio.subtitle': 'Real transformations that make us proud',
        'portfolio.case1.title': 'Professional Whitening',
        'portfolio.case1.desc': 'Complete transformation in 3 sessions',
        'portfolio.case2.title': 'Invisible Orthodontics',
        'portfolio.case2.desc': 'Perfect alignment in 18 months',
        'portfolio.case3.title': 'Complete Reconstruction',
        'portfolio.case3.desc': 'Comprehensive implants and dental aesthetics',
        'testimonials.title': 'What Our Patients Say',
        'testimonials.subtitle': 'Real testimonials from people who trusted us',
        'testimonials.test1.text': '"Excellent professional care. The team is very friendly and treatments are top quality. My smile has improved incredibly."',
        'testimonials.test1.name': 'María González',
        'testimonials.test1.treatment': 'Whitening',
        'testimonials.test2.text': '"The best dentist I\'ve been to. Professional, modern, and very careful. The implant process was much more comfortable than I expected."',
        'testimonials.test2.name': 'Carlos Mendoza',
        'testimonials.test2.treatment': 'Implants',
        'testimonials.test3.text': '"Impressive attention to detail. They explained everything step by step and now I have a perfect smile thanks to orthodontic treatment."',
        'testimonials.test3.name': 'Ana Martínez',
        'testimonials.test3.treatment': 'Orthodontics',
        'blog.title': 'Articles of Interest',
        'blog.subtitle': 'Tips and updates on dental health',
        'blog.article1.title': 'How to Care for Your Teeth at Home?',
        'blog.article1.desc': 'Professional tips to maintain optimal oral hygiene...',
        'blog.article2.title': 'Advantages of Invisible Orthodontics',
        'blog.article2.desc': 'Discover why more and more people are choosing this option...',
        'blog.article3.title': 'Dental Implants: Everything You Need to Know',
        'blog.article3.desc': 'Complete information about this revolutionary treatment...',
        'faq.title': 'Frequently Asked Questions',
        'faq.subtitle': 'Answers to the most common questions',
        'faq.q1.question': 'How often should I visit the dentist?',
        'faq.q1.answer': 'We recommend a visit every 6 months for professional cleanings and check-ups. However, depending on your dental health, your dentist may suggest more frequent visits.',
        'faq.q2.question': 'How long does whitening treatment last?',
        'faq.q2.answer': 'Results can last between 1 to 3 years depending on your habits (diet, hygiene, tobacco). With proper care and follow-up, you can maintain your bright smile for a long time.',
        'faq.q3.question': 'Are dental implants painful?',
        'faq.q3.answer': 'No. The procedure is performed with local anesthesia, so you won\'t feel pain during surgery. Afterwards, most patients experience only mild discomfort that is managed with mild medications.',
        'faq.q4.question': 'Do you accept health insurance?',
        'faq.q4.answer': 'Yes, we work with multiple insurance companies. Contact us to verify if your insurance has coverage at our clinic and which procedures are included.',
        'contact.title': 'Contact Us',
        'contact.subtitle': 'We are here to help. Schedule your consultation today',
        'contact.address.title': 'Address',
        'contact.phone.title': 'Phone',
        'contact.email.title': 'Email',
        'contact.social.title': 'Social Media',
        'form.name.label': 'Full Name',
        'form.email.label': 'Email',
        'form.phone.label': 'Phone',
        'form.service.label': 'Service of Interest',
        'form.service.placeholder': 'Select a service',
        'form.service.cleaning': 'Dental Cleaning',
        'form.service.whitening': 'Whitening',
        'form.service.implants': 'Implants',
        'form.service.orthodontics': 'Orthodontics',
        'form.service.root': 'Root Canal Treatment',
        'form.service.cosmetic': 'Aesthetic Dentistry',
        'form.service.consultation': 'General Consultation',
        'form.message.label': 'Message',
        'form.submit': 'Send Inquiry',
        'footer.desc': 'Modern dental clinic committed to your health and well-being',
        'footer.quick.title': 'Quick Links',
        'footer.services.title': 'Services',
        'footer.follow.title': 'Follow Us'
    }
};

let currentLang = 'es';

// Language toggle buttons
document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const lang = btn.dataset.lang;
        if (lang !== currentLang) {
            currentLang = lang;
            updateLanguage(lang);
            
            // Update active state
            document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        }
    });
});

function updateLanguage(lang) {
    // Update all elements with data-translate attribute
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.dataset.translate;
        if (translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });
    
    // Update form placeholders
    updateFormLabels();
}

function updateFormLabels() {
    const lang = currentLang === 'es' ? 'es' : 'en';
    document.querySelectorAll('[data-placeholder-es], [data-placeholder-en]').forEach(element => {
        const attrName = lang === 'es' ? 'data-placeholder-es' : 'data-placeholder-en';
        if (element.hasAttribute(attrName)) {
            element.placeholder = element.getAttribute(attrName);
        }
    });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '#0') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Close FAQ when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.faq-item')) {
        document.querySelectorAll('.faq-item').forEach(item => {
            item.classList.remove('active');
        });
    }
});

// Animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.feature-card, .service-card, .testimonial-card, .portfolio-card, .blog-card');
    animateElements.forEach(el => observer.observe(el));
});

// Initialize form labels
updateFormLabels();

// Modal/Popup Functionality
const contactModal = document.getElementById('contactModal');
const closeModalBtn = document.getElementById('closeModal');
const openModalBtns = document.querySelectorAll('.open-modal');
const modalContactForm = document.getElementById('modalContactForm');

// Open modal
if (openModalBtns.length > 0) {
    openModalBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            if (contactModal) {
                contactModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });
}

// Close modal
if (closeModalBtn && contactModal) {
    closeModalBtn.addEventListener('click', () => {
        contactModal.classList.remove('active');
        document.body.style.overflow = '';
    });
}

// Close modal when clicking outside
if (contactModal) {
    contactModal.addEventListener('click', (e) => {
        if (e.target === contactModal) {
            contactModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

// Handle modal form submission
if (modalContactForm) {
    modalContactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(modalContactForm);
        const data = Object.fromEntries(formData);
        
        // Here you would typically send the data to a server
        console.log('Modal form submitted:', data);
        
        // Show success message
        alert('¡Gracias por tu consulta! Nos pondremos en contacto contigo pronto.');
        
        // Reset form
        modalContactForm.reset();
        
        // Close modal
        if (contactModal) {
            contactModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

// Close modal with ESC key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && contactModal && contactModal.classList.contains('active')) {
        contactModal.classList.remove('active');
        document.body.style.overflow = '';
    }
});

