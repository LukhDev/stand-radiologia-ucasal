/* ==========================================================================
   DATABASES & STATIC DATA
   ========================================================================== */

const TECH_DATA = {
  rx: {
    title: "Rayos X (Radiografía Digital)",
    desc: "La evolución de la placa de Rayos X tradicional. Utiliza sensores digitales avanzados que reducen la radiación al mínimo y revelan al instante fracturas, neumonías y cuerpos extraños.",
    fact: "El primer rayo X de la historia se tomó en 1895. ¡Hizo visible los huesos de una mano humana por primera vez!",
    img: "assets/rayos_x.png"
  },
  tc: {
    title: "Tomografía Computada (TC)",
    desc: "Combina Rayos X con procesamiento informático avanzado para generar rebanadas tridimensionales ultra-detalladas del cuerpo en milisegundos. Permite realizar escaneos completos del cuerpo en segundos.",
    fact: "Los tomógrafos modernos giran a velocidades increíbles, completando una vuelta alrededor del paciente en menos de 0.3 segundos, capturando cientos de cortes por giro.",
    img: "assets/tomografia.jpg"
  },
  rm: {
    title: "Resonancia Magnética (RM)",
    desc: "La tecnología más limpia y sofisticada. Utiliza campos magnéticos gigantescos y ondas de radio (sin radiación ionizante) para excitar los átomos de hidrógeno del cuerpo, logrando una nitidez asombrosa en tejidos blandos.",
    fact: "El campo magnético de un resonador de 3 Tesla es unas 60.000 veces más fuerte que el de la Tierra. Puede atraer objetos de metal desde varios metros si no se siguen las normas de seguridad.",
    img: "assets/resonancia.png"
  },
  eco: {
    title: "Ecografía / Ultrasonido",
    desc: "Emplea ondas de sonido de alta frecuencia para crear imágenes de órganos en movimiento y flujos sanguíneos en tiempo real. Es 100% segura para mujeres embarazadas y niños.",
    fact: "El ultrasonido funciona exactamente igual que el sonar de los barcos y el sistema de navegación de los murciélagos: emite sonido y mide el tiempo que tarda el eco en regresar.",
    img: "assets/ecografia.png"
  },
  mn: {
    title: "Medicina Nuclear (PET / SPECT)",
    desc: "Estudia el funcionamiento celular. Se inyecta una dosis minúscula de un trazador radioactivo (radiofármaco) y una cámara especial detecta la radiación emitida, mostrando cómo las células metabolizan los azúcares.",
    fact: "A diferencia de las radiografías que muestran cómo se 've' un órgano, la Medicina Nuclear muestra cómo 'funciona' metabólicamente ese órgano en tiempo real.",
    img: "assets/medicina_nuclear.jpg"
  },
  hemo: {
    title: "Hemodinamia y Cardiología Intervencionista",
    desc: "El quirófano del futuro. Se inserta un microcatéter por una arteria y, guiado por pantallas de Rayos X de alta frecuencia en vivo, el profesional asiste en destapar arterias obstruidas e implantar stents.",
    fact: "Los especialistas en Hemodinamia trabajan con trajes de plomo de hasta 8 kilos para protegerse de la radiación constante durante los procedimientos quirúrgicos.",
    img: "assets/hemodinamia.png"
  }
};

const STEP_DATA = {
  1: {
    title: "Recibimos al paciente",
    desc: "Le damos la bienvenida, controlamos su orden médica, respondemos sus dudas con empatía y explicamos detalladamente en qué consiste el estudio para transmitirle tranquilidad.",
    img: "assets/paso1.png"
  },
  2: {
    title: "Preparamos el estudio",
    desc: "Posicionamos correctamente al paciente en el equipo según la zona a examinar, colocamos los accesorios de escaneo correspondientes (bobinas, transductores) y aplicamos todas las medidas de radioprotección necesarias.",
    img: "assets/paso2.png"
  },
  3: {
    title: "Operamos el equipo",
    desc: "Desde la consola blindada exterior, programamos los parámetros específicos en el software de adquisición e iniciamos la captura digital del estudio de forma precisa, supervisando al paciente.",
    img: "assets/paso3.png"
  },
  4: {
    title: "Obtenemos las imágenes",
    desc: "Procesamos la información adquirida, optimizamos el contraste y la nitidez digital mediante filtros, y validamos la calidad médica de las imágenes obtenidas en pantalla.",
    img: "assets/paso4.png"
  },
  5: {
    title: "Colaboramos con el equipo médico",
    desc: "Enviamos las imágenes procesadas al sistema clínico (PACS) y dialogamos directamente con el médico radiólogo o especialista para ayudar en la detección precisa de lesiones o patologías.",
    img: "assets/paso5.png"
  }
};

/* ==========================================================================
   APP INITIALIZATION & STATE
   ========================================================================== */

let currentStep = 1;

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initTechShowcase();
  initStepper();
  initModal();
});

/* ==========================================================================
   1. NAVIGATION & SCROLL PROGRESS
   ========================================================================== */

function initNavigation() {
  const links = document.querySelectorAll(".nav-links a");
  
  // Smooth scrolling for sidebar links
  links.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = link.getAttribute("href");
      const targetSection = document.querySelector(targetId);
      
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // Smooth scrolling for the "Comenzar" button
  const startBtn = document.getElementById("start-btn");
  if (startBtn) {
    startBtn.addEventListener("click", (e) => {
      e.preventDefault();
      const targetSection = document.getElementById("que-hacemos");
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  }

  // Scroll spy & reading progress bar
  window.addEventListener("scroll", () => {
    const sections = document.querySelectorAll("section");
    const navItems = document.querySelectorAll(".nav-links li");
    const scrollPosition = window.scrollY + window.innerHeight / 3;

    // 1. Highlight active dot in sidebar
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const id = section.getAttribute("id");

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        navItems.forEach(item => {
          item.classList.remove("active");
          const link = item.querySelector("a");
          if (link.getAttribute("href") === `#${id}`) {
            item.classList.add("active");
          }
        });
      }
    });

    // 2. Reading progress bar fill
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (window.scrollY / docHeight) * 100;
    const progressFill = document.getElementById("reading-progress");
    if (progressFill) {
      progressFill.style.width = scrollPercent + "%";
    }
  });
}

/* ==========================================================================
   2. SECCIÓN 2: EXPLORÁ NUESTRA TECNOLOGÍA
   ========================================================================== */

function initTechShowcase() {
  const cards = document.querySelectorAll(".tech-item-card");
  
  cards.forEach(card => {
    card.addEventListener("click", () => {
      // Remove active from all cards
      cards.forEach(c => c.classList.remove("active"));
      // Add active to current
      card.classList.add("active");

      const techKey = card.getAttribute("data-tech");
      updateTechDisplay(techKey);
    });
  });
}

function updateTechDisplay(key) {
  const data = TECH_DATA[key];
  if (!data) return;

  const panel = document.getElementById("tech-display-panel");
  const img = document.getElementById("tech-display-img");
  const title = document.getElementById("tech-display-title");
  const desc = document.getElementById("tech-display-desc");
  const fact = document.getElementById("tech-display-fact");
  const laser = panel.querySelector(".tech-laser-scan");

  // Animate panel change
  panel.style.opacity = 0;
  panel.style.transform = "translateY(8px)";
  panel.style.transition = "opacity 0.25s ease, transform 0.25s ease";

  setTimeout(() => {
    img.src = data.img;
    img.alt = data.title;
    title.textContent = data.title;
    desc.textContent = data.desc;
    fact.textContent = data.fact;

    // Reset scanner animation
    laser.style.animation = "none";
    laser.offsetHeight; // trigger reflow
    laser.style.animation = "laser-bounce 3.5s infinite linear";

    panel.style.opacity = 1;
    panel.style.transform = "translateY(0)";
  }, 250);
}

/* ==========================================================================
   3. SECCIÓN 3: UN DÍA EN BIOIMÁGENES (STEPPER)
   ========================================================================== */

function initStepper() {
  const prevBtn = document.getElementById("prev-step-btn");
  const nextBtn = document.getElementById("next-step-btn");
  const indicatorItems = document.querySelectorAll(".step-indicator");

  prevBtn.addEventListener("click", () => {
    if (currentStep > 1) {
      currentStep--;
      updateStep(currentStep);
    }
  });

  nextBtn.addEventListener("click", () => {
    if (currentStep < 5) {
      currentStep++;
      updateStep(currentStep);
    }
  });

  // Clicking directly on step indicators
  indicatorItems.forEach(indicator => {
    indicator.addEventListener("click", () => {
      const stepNum = parseInt(indicator.getAttribute("data-step"));
      currentStep = stepNum;
      updateStep(currentStep);
    });
  });

  // Load first step
  updateStep(1);
}

function updateStep(stepNum) {
  const data = STEP_DATA[stepNum];
  if (!data) return;

  const card = document.getElementById("step-card");
  const img = document.getElementById("step-img");
  const badge = document.getElementById("step-badge");
  const title = document.getElementById("step-title");
  const desc = document.getElementById("step-desc");
  const prevBtn = document.getElementById("prev-step-btn");
  const nextBtn = document.getElementById("next-step-btn");
  const laser = card.querySelector(".step-laser-scan");

  // Update Stepper indicators
  const indicators = document.querySelectorAll(".step-indicator");
  const lines = document.querySelectorAll(".step-line");

  indicators.forEach(ind => {
    const indNum = parseInt(ind.getAttribute("data-step"));
    ind.classList.remove("active", "completed");
    
    if (indNum === stepNum) {
      ind.classList.add("active");
    } else if (indNum < stepNum) {
      ind.classList.add("completed");
    }
  });

  // Update lines
  lines.forEach((line, index) => {
    line.classList.remove("filled");
    if (index < stepNum - 1) {
      line.classList.add("filled");
    }
  });

  // Animate card content transition
  card.style.opacity = 0;
  card.style.transform = "translateY(8px)";
  card.style.transition = "opacity 0.25s ease, transform 0.25s ease";

  setTimeout(() => {
    img.src = data.img;
    img.alt = data.title;
    badge.textContent = `PASO ${stepNum} DE 5`;
    title.textContent = data.title;
    desc.textContent = data.desc;

    // Button disabled states
    if (stepNum === 1) {
      prevBtn.classList.add("disabled");
    } else {
      prevBtn.classList.remove("disabled");
    }

    if (stepNum === 5) {
      nextBtn.classList.add("disabled");
    } else {
      nextBtn.classList.remove("disabled");
    }

    // Reset scanner animation
    laser.style.animation = "none";
    laser.offsetHeight; // trigger reflow
    laser.style.animation = "laser-bounce 3.5s infinite linear";

    card.style.opacity = 1;
    card.style.transform = "translateY(0)";
  }, 250);
}

/* ==========================================================================
   4. SECCIÓN FINAL / MODAL DIALOG
   ========================================================================== */

function initModal() {
  const moreInfoBtn = document.getElementById("more-info-btn");
  const modal = document.getElementById("info-modal");
  const closeBtn = document.getElementById("close-modal-btn");
  const closeCta = document.getElementById("close-modal-cta");

  function openModal() {
    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden"; // disable scroll
  }

  function closeModal() {
    modal.classList.add("hidden");
    document.body.style.overflow = ""; // restore scroll
  }

  moreInfoBtn.addEventListener("click", openModal);
  closeBtn.addEventListener("click", closeModal);
  closeCta.addEventListener("click", closeModal);

  // Close when clicking outside the box
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });
}
