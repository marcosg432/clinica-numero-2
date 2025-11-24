// ===== MENU MOBILE =====
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Fechar menu ao clicar em um link
const navLinks = document.querySelectorAll('.nav-menu a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// ===== CARROSSEL PRINCIPAL =====
let currentSlide = 0;
let carouselInterval;
let slides, dots;

function showSlide(index) {
    if (!slides || slides.length === 0) return;
    
    // Remove active de todos os slides
    slides.forEach(slide => slide.classList.remove('active'));
    if (dots) {
        dots.forEach(dot => dot.classList.remove('active'));
    }
    
    // Adiciona active no slide atual
    if (slides[index]) {
        slides[index].classList.add('active');
    }
    if (dots && dots[index]) {
        dots[index].classList.add('active');
    }
}

function nextSlide() {
    if (!slides || slides.length === 0) return;
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

function startCarousel() {
    stopCarousel(); // Garante que não há múltiplos intervalos
    if (slides && slides.length > 0) {
        carouselInterval = setInterval(nextSlide, 3000);
    }
}

function stopCarousel() {
    if (carouselInterval) {
        clearInterval(carouselInterval);
        carouselInterval = null;
    }
}

// Inicializar carrossel quando o DOM estiver pronto
function initCarousel() {
    slides = document.querySelectorAll('.carousel-slide');
    dots = document.querySelectorAll('.dot');
    
    if (slides.length > 0) {
        // Garantir que o primeiro slide está ativo
        currentSlide = 0;
        showSlide(currentSlide);
        
        // Iniciar auto-play
        startCarousel();
        
        // Event listeners para os dots
        if (dots.length > 0) {
            dots.forEach((dot, index) => {
                dot.addEventListener('click', () => {
                    currentSlide = index;
                    showSlide(currentSlide);
                    stopCarousel();
                    startCarousel(); // Reinicia o auto-play após clique nos dots
                });
            });
        }
        
        // Pausar ao passar o mouse sobre o carrossel
        const carouselContainer = document.querySelector('.carousel-container');
        if (carouselContainer) {
            carouselContainer.addEventListener('mouseenter', stopCarousel);
            carouselContainer.addEventListener('mouseleave', startCarousel);
        }
    }
}

// Aguardar o DOM estar pronto
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCarousel);
} else {
    initCarousel();
}

// ===== CARROSSEL ANTES E DEPOIS =====
let currentBeforeAfter = 0;
let beforeAfterSlides, prevBeforeAfter, nextBeforeAfter;

function showBeforeAfter(index) {
    if (!beforeAfterSlides || beforeAfterSlides.length === 0) return;
    
    beforeAfterSlides.forEach(slide => slide.classList.remove('active'));
    
    // Desktop: mostra 3 por vez, Mobile: 1 por vez
    const isMobile = window.innerWidth <= 768;
    const slidesToShow = isMobile ? 1 : 3;
    
    for (let i = 0; i < slidesToShow; i++) {
        const slideIndex = (index + i) % beforeAfterSlides.length;
        if (beforeAfterSlides[slideIndex]) {
            beforeAfterSlides[slideIndex].classList.add('active');
        }
    }
}

function nextBeforeAfterSlide() {
    if (!beforeAfterSlides || beforeAfterSlides.length === 0) return;
    const isMobile = window.innerWidth <= 768;
    const step = 1; // Move 1 slide por vez
    currentBeforeAfter = (currentBeforeAfter + step) % beforeAfterSlides.length;
    showBeforeAfter(currentBeforeAfter);
}

function prevBeforeAfterSlide() {
    if (!beforeAfterSlides || beforeAfterSlides.length === 0) return;
    const isMobile = window.innerWidth <= 768;
    const step = 1;
    currentBeforeAfter = (currentBeforeAfter - step + beforeAfterSlides.length) % beforeAfterSlides.length;
    showBeforeAfter(currentBeforeAfter);
}

// Inicializar carrossel antes/depois
function initBeforeAfterCarousel() {
    beforeAfterSlides = document.querySelectorAll('.before-after-slide');
    prevBeforeAfter = document.getElementById('prevBeforeAfter');
    nextBeforeAfter = document.getElementById('nextBeforeAfter');
    
    if (beforeAfterSlides.length > 0) {
        // Garantir que os primeiros slides estejam ativos
        currentBeforeAfter = 0;
        showBeforeAfter(currentBeforeAfter);
        
        // Event listeners para os botões
        if (prevBeforeAfter) {
            prevBeforeAfter.addEventListener('click', prevBeforeAfterSlide);
        }
        
        if (nextBeforeAfter) {
            nextBeforeAfter.addEventListener('click', nextBeforeAfterSlide);
        }
        
        // Ajustar ao redimensionar a janela
        window.addEventListener('resize', () => {
            showBeforeAfter(currentBeforeAfter);
        });
    }
}

// Aguardar o DOM estar pronto
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initBeforeAfterCarousel);
} else {
    initBeforeAfterCarousel();
}

// ===== MODAL DE TRATAMENTOS =====
const treatmentCards = document.querySelectorAll('.treatment-card-page');
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
const modalBody = document.getElementById('modalBody');

// Dados dos tratamentos
const treatmentsData = {
    implante: {
        title: 'Implante Dentário',
        image: 'imagens/tratamento-implante.jpg',
        description: `
            <p>O implante dentário é a solução mais moderna e eficaz para repor dentes perdidos. Utilizamos tecnologia de ponta e materiais de alta qualidade para garantir resultados duradouros e naturais.</p>
            <h3>Etapas do Procedimento:</h3>
            <ul>
                <li><strong>1. Avaliação Inicial:</strong> Exame clínico completo, radiografias e planejamento personalizado do tratamento.</li>
                <li><strong>2. Preparação:</strong> Análise da estrutura óssea e definição do melhor tipo de implante para cada caso.</li>
                <li><strong>3. Cirurgia de Implantação:</strong> Procedimento realizado com anestesia local, minimamente invasivo e indolor.</li>
                <li><strong>4. Processo de Osseointegração:</strong> Período de 3 a 6 meses para o implante se integrar ao osso.</li>
                <li><strong>5. Colocação da Prótese:</strong> Instalação da coroa ou prótese sobre o implante.</li>
                <li><strong>6. Acompanhamento:</strong> Consultas de controle para garantir o sucesso do tratamento.</li>
            </ul>
            <p>Nossos implantes são feitos de titânio, material biocompatível que oferece alta taxa de sucesso e durabilidade.</p>
        `
    },
    clareamento: {
        title: 'Clareamento Dental',
        image: 'imagens/tratamento-clareamento.jpg',
        description: `
            <p>Recupere o brilho e a cor natural dos seus dentes com nosso tratamento de clareamento dental. Oferecemos opções para clareamento em consultório e caseiro, sempre com acompanhamento profissional.</p>
            <h3>Tipos de Clareamento:</h3>
            <ul>
                <li><strong>Clareamento em Consultório:</strong> Procedimento realizado em uma única sessão, com resultados imediatos e mais intensos.</li>
                <li><strong>Clareamento Caseiro:</strong> Tratamento realizado em casa com moldeiras personalizadas e gel clareador de alta qualidade.</li>
                <li><strong>Clareamento Combinado:</strong> Combinação dos dois métodos para resultados ainda melhores.</li>
            </ul>
            <h3>Fases do Tratamento:</h3>
            <ul>
                <li><strong>1. Avaliação:</strong> Análise da cor atual dos dentes e definição do objetivo do clareamento.</li>
                <li><strong>2. Limpeza Profissional:</strong> Remoção de tártaro e placa bacteriana antes do procedimento.</li>
                <li><strong>3. Aplicação do Gel:</strong> Uso de produtos seguros e eficazes, com proteção das gengivas.</li>
                <li><strong>4. Ativação:</strong> Em alguns casos, utilizamos luz LED para potencializar o efeito.</li>
                <li><strong>5. Manutenção:</strong> Orientações para manter os resultados por mais tempo.</li>
            </ul>
            <p>O clareamento dental é seguro e não danifica a estrutura dos dentes quando realizado por profissionais qualificados.</p>
        `
    },
    ortodontia: {
        title: 'Ortodontia',
        image: 'imagens/tratamento-ortodontia.jpg',
        description: `
            <p>A ortodontia corrige a posição dos dentes e problemas de mordida, proporcionando um sorriso alinhado e uma função mastigatória adequada. Oferecemos diversas opções de aparelhos, incluindo aparelhos estéticos e invisíveis.</p>
            <h3>Tipos de Aparelhos:</h3>
            <ul>
                <li><strong>Aparelho Fixo Metálico:</strong> Tradicional e eficaz, com brackets metálicos.</li>
                <li><strong>Aparelho Estético:</strong> Brackets de cerâmica ou safira, quase invisíveis.</li>
                <li><strong>Alinhadores Invisíveis:</strong> Placas transparentes removíveis, tecnologia de ponta.</li>
                <li><strong>Aparelho Autoligado:</strong> Sistema mais moderno, com menor atrito e tratamento mais rápido.</li>
            </ul>
            <h3>Fases do Tratamento:</h3>
            <ul>
                <li><strong>1. Diagnóstico:</strong> Exames clínicos, radiografias e moldes para planejamento completo.</li>
                <li><strong>2. Instalação:</strong> Colocação do aparelho escolhido, com orientações de higiene e cuidados.</li>
                <li><strong>3. Ajustes Periódicos:</strong> Consultas mensais para ajustes e acompanhamento do progresso.</li>
                <li><strong>4. Finalização:</strong> Remoção do aparelho e instalação de contenção para manter os resultados.</li>
                <li><strong>5. Contenção:</strong> Uso de aparelho de contenção para garantir a estabilidade do tratamento.</li>
            </ul>
            <p>O tempo de tratamento varia conforme a complexidade do caso, geralmente entre 18 e 36 meses.</p>
        `
    },
    proteses: {
        title: 'Próteses Dentárias',
        image: 'imagens/tratamento-proteses.jpg',
        description: `
            <p>As próteses dentárias restauram a função mastigatória e a estética do sorriso. Oferecemos próteses fixas e removíveis, sempre com materiais de alta qualidade e tecnologia digital.</p>
            <h3>Tipos de Próteses:</h3>
            <ul>
                <li><strong>Próteses Fixas:</strong> Coroas e pontes fixadas sobre dentes ou implantes, não removíveis.</li>
                <li><strong>Próteses Removíveis:</strong> Próteses totais ou parciais que podem ser removidas para higienização.</li>
                <li><strong>Próteses sobre Implantes:</strong> Próteses fixas ou removíveis apoiadas em implantes dentários.</li>
                <li><strong>Próteses Estéticas:</strong> Feitas com materiais que imitam perfeitamente a cor e textura dos dentes naturais.</li>
            </ul>
            <h3>Processo de Confecção:</h3>
            <ul>
                <li><strong>1. Planejamento:</strong> Avaliação clínica e definição do tipo de prótese mais adequada.</li>
                <li><strong>2. Moldagem:</strong> Captura digital ou moldes tradicionais para confecção precisa.</li>
                <li><strong>3. Prova:</strong> Teste da prótese para verificar ajuste, cor e formato.</li>
                <li><strong>4. Finalização:</strong> Acabamento e polimento para garantir conforto e estética.</li>
                <li><strong>5. Instalação:</strong> Colocação definitiva da prótese com ajustes finais.</li>
                <li><strong>6. Acompanhamento:</strong> Consultas de controle para garantir a adaptação e funcionalidade.</li>
            </ul>
            <p>Utilizamos materiais de última geração, como zircônia e cerâmica, para garantir durabilidade e naturalidade.</p>
        `
    },
    endodontia: {
        title: 'Endodontia (Tratamento de Canal)',
        image: 'imagens/tratamento-endodontia.jpg',
        description: `
            <p>O tratamento de canal (endodontia) salva dentes que seriam perdidos, removendo a polpa infectada e restaurando a função do dente. Realizamos o procedimento com técnicas modernas e anestesia local, garantindo conforto durante todo o processo.</p>
            <h3>Quando é Necessário:</h3>
            <ul>
                <li>Cáries profundas que atingem a polpa do dente</li>
                <li>Traumatismos dentários</li>
                <li>Infecções e abscessos</li>
                <li>Fraturas que expõem a polpa</li>
            </ul>
            <h3>Etapas do Tratamento:</h3>
            <ul>
                <li><strong>1. Diagnóstico:</strong> Exame clínico e radiográfico para identificar a necessidade do tratamento.</li>
                <li><strong>2. Anestesia:</strong> Anestesia local para garantir total conforto durante o procedimento.</li>
                <li><strong>3. Acesso:</strong> Abertura controlada para acesso aos canais radiculares.</li>
                <li><strong>4. Limpeza e Desinfecção:</strong> Remoção da polpa infectada e desinfecção completa dos canais.</li>
                <li><strong>5. Obturação:</strong> Preenchimento dos canais com material específico e selamento.</li>
                <li><strong>6. Restauração:</strong> Restauração do dente com coroa ou restauração adequada.</li>
            </ul>
            <p>O tratamento de canal moderno é indolor e permite manter o dente natural, evitando a necessidade de extração.</p>
        `
    },
    periodontia: {
        title: 'Periodontia',
        image: 'imagens/tratamento-periodontia.jpg',
        description: `
            <p>A periodontia trata as doenças que afetam as gengivas e os tecidos de suporte dos dentes. Oferecemos tratamentos preventivos e curativos para manter sua saúde bucal em dia.</p>
            <h3>Doenças Tratadas:</h3>
            <ul>
                <li><strong>Gengivite:</strong> Inflamação inicial das gengivas, reversível com tratamento adequado.</li>
                <li><strong>Periodontite:</strong> Doença mais avançada que afeta os tecidos de suporte dos dentes.</li>
                <li><strong>Retração Gengival:</strong> Perda de tecido gengival que expõe a raiz do dente.</li>
            </ul>
            <h3>Fases do Tratamento:</h3>
            <ul>
                <li><strong>1. Diagnóstico:</strong> Avaliação clínica e radiográfica para identificar a extensão da doença.</li>
                <li><strong>2. Raspagem e Alisamento:</strong> Remoção de tártaro e placa bacteriana das raízes dos dentes.</li>
                <li><strong>3. Tratamento Cirúrgico:</strong> Quando necessário, procedimentos para regeneração dos tecidos.</li>
                <li><strong>4. Manutenção:</strong> Consultas periódicas para controle e prevenção de recidivas.</li>
                <li><strong>5. Orientação de Higiene:</strong> Instruções personalizadas para cuidados em casa.</li>
            </ul>
            <p>O tratamento periodontal é essencial para manter a saúde bucal e prevenir a perda dos dentes.</p>
        `
    },
    estetica: {
        title: 'Estética Dental',
        image: 'imagens/tratamento-estetica.jpg',
        description: `
            <p>A estética dental transforma sorrisos através de procedimentos que harmonizam forma, cor e função. Oferecemos diversos tratamentos para você ter o sorriso dos seus sonhos.</p>
            <h3>Procedimentos Estéticos:</h3>
            <ul>
                <li><strong>Facetas de Porcelana:</strong> Laminados finos que recobrem a face anterior dos dentes.</li>
                <li><strong>Lentes de Contato Dental:</strong> Facetas ultra finas para correções mínimas.</li>
                <li><strong>Bonding:</strong> Aplicação de resina para corrigir pequenos defeitos.</li>
                <li><strong>Contorno Estético:</strong> Ajuste da forma dos dentes para harmonizar o sorriso.</li>
                <li><strong>Clareamento Dental:</strong> Tratamento para clarear os dentes.</li>
            </ul>
            <h3>Processo de Transformação:</h3>
            <ul>
                <li><strong>1. Planejamento Digital:</strong> Visualização do resultado final antes do tratamento.</li>
                <li><strong>2. Preparação:</strong> Preparo mínimo ou nenhum preparo dos dentes, dependendo da técnica.</li>
                <li><strong>3. Confecção:</strong> Criação das facetas ou restaurações em laboratório especializado.</li>
                <li><strong>4. Aplicação:</strong> Instalação definitiva com materiais de última geração.</li>
                <li><strong>5. Ajustes Finais:</strong> Polimento e acabamento para perfeição.</li>
            </ul>
            <p>Nossos tratamentos estéticos são personalizados para cada paciente, garantindo resultados naturais e duradouros.</p>
        `
    },
    cirurgia: {
        title: 'Cirurgia Oral',
        image: 'imagens/tratamento-cirurgia.jpg',
        description: `
            <p>A cirurgia oral abrange diversos procedimentos cirúrgicos realizados na boca, desde extrações simples até cirurgias mais complexas. Nossa equipe é especializada e utiliza técnicas modernas para garantir conforto e segurança.</p>
            <h3>Procedimentos Realizados:</h3>
            <ul>
                <li><strong>Extrações Dentárias:</strong> Remoção de dentes comprometidos ou inclusos.</li>
                <li><strong>Cirurgia de Implantes:</strong> Instalação de implantes dentários.</li>
                <li><strong>Remoção de Dentes do Siso:</strong> Extração de terceiros molares.</li>
                <li><strong>Enxertos Ósseos:</strong> Regeneração de tecido ósseo para implantes.</li>
                <li><strong>Biópsias:</strong> Coleta de tecido para análise patológica.</li>
                <li><strong>Frenectomias:</strong> Correção de freios labiais ou linguais.</li>
            </ul>
            <h3>Etapas do Procedimento:</h3>
            <ul>
                <li><strong>1. Avaliação Pré-Operatória:</strong> Exames clínicos e radiográficos completos.</li>
                <li><strong>2. Planejamento:</strong> Definição da técnica cirúrgica mais adequada.</li>
                <li><strong>3. Anestesia:</strong> Anestesia local ou sedação, conforme necessário.</li>
                <li><strong>4. Procedimento Cirúrgico:</strong> Realização da cirurgia com técnicas minimamente invasivas.</li>
                <li><strong>5. Pós-Operatório:</strong> Orientações detalhadas para recuperação.</li>
                <li><strong>6. Acompanhamento:</strong> Consultas de controle para verificar a cicatrização.</li>
            </ul>
            <p>Utilizamos tecnologia de ponta e protocolos modernos para garantir procedimentos seguros e com recuperação rápida.</p>
        `
    }
};

// Abrir modal
treatmentCards.forEach(card => {
    card.addEventListener('click', (e) => {
        const treatmentType = card.getAttribute('data-treatment');
        const treatment = treatmentsData[treatmentType];
        
        if (treatment && modalBody && modalOverlay) {
            modalBody.innerHTML = `
                <h2>${treatment.title}</h2>
                <img src="${treatment.image}" alt="${treatment.title}">
                ${treatment.description}
            `;
            modalOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    });
});

// Fechar modal
if (modalClose) {
    modalClose.addEventListener('click', () => {
        if (modalOverlay) {
            modalOverlay.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
}

if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            modalOverlay.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
}

// Fechar modal com ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay && modalOverlay.classList.contains('active')) {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// ===== SCROLL SUAVE =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== ANIMAÇÃO AO SCROLL =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar elementos para animação
document.querySelectorAll('.treatment-card, .review-card, .about-content, .appointment-content').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

