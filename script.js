// JavaScript para carrossel e interações do site

document.addEventListener('DOMContentLoaded', function() {
    initializeCarousel();
    setupLinkInteractions();
    setupProfileImage();
});

// Inicializar carrossel
function initializeCarousel() {
    const slides = document.querySelectorAll('.carousel-slide');
    const indicators = document.querySelectorAll('.indicator');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    let currentSlide = 0;
    let autoSlideInterval;
    
    // Função para mostrar slide
    function showSlide(index) {
        // Remover classe active de todos os slides e indicadores
        slides.forEach(slide => slide.classList.remove('active'));
        indicators.forEach(indicator => indicator.classList.remove('active'));
        
        // Adicionar classe active ao slide e indicador atual
        slides[index].classList.add('active');
        indicators[index].classList.add('active');
        
        currentSlide = index;
    }
    
    // Função para próximo slide
    function nextSlide() {
        const nextIndex = (currentSlide + 1) % slides.length;
        showSlide(nextIndex);
    }
    
    // Função para slide anterior
    function prevSlide() {
        const prevIndex = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(prevIndex);
    }
    
    // Auto-play do carrossel
    function startAutoSlide() {
        autoSlideInterval = setInterval(nextSlide, 4000); // Muda a cada 4 segundos
    }
    
    function stopAutoSlide() {
        clearInterval(autoSlideInterval);
    }
    
    // Event listeners para botões
    nextBtn.addEventListener('click', () => {
        nextSlide();
        stopAutoSlide();
        startAutoSlide(); // Reinicia o auto-play
    });
    
    prevBtn.addEventListener('click', () => {
        prevSlide();
        stopAutoSlide();
        startAutoSlide(); // Reinicia o auto-play
    });
    
    // Event listeners para indicadores
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            showSlide(index);
            stopAutoSlide();
            startAutoSlide(); // Reinicia o auto-play
        });
    });
    
    // Pausar auto-play no hover
    const carouselContainer = document.querySelector('.carousel-container');
    carouselContainer.addEventListener('mouseenter', stopAutoSlide);
    carouselContainer.addEventListener('mouseleave', startAutoSlide);
    
    // Iniciar auto-play
    startAutoSlide();
    
    // Navegação por teclado
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            prevSlide();
            stopAutoSlide();
            startAutoSlide();
        } else if (e.key === 'ArrowRight') {
            nextSlide();
            stopAutoSlide();
            startAutoSlide();
        }
    });
}

// Configurar interações dos links
function setupLinkInteractions() {
    const linkCards = document.querySelectorAll('.link-card');
    
    linkCards.forEach(card => {
        // Efeito de hover
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(8px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
        });
        
        // Efeito de clique
        card.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Animação de clique
            this.style.transform = 'translateX(4px) scale(0.98)';
            setTimeout(() => {
                this.style.transform = 'translateX(8px) scale(1)';
            }, 100);
            
            // Mostrar modal de confirmação
            const platform = this.dataset.platform;
            showLinkModal(platform);
        });
    });
}

// Mostrar modal de link
function showLinkModal(platform) {
    const platformNames = {
        youtube: 'YouTube',
        instagram: 'Instagram',
        tiktok: 'TikTok',
        discord: 'Discord'
    };
    
    const platformUrls = {
        youtube: 'https://www.youtube.com/@muriloyer',
        instagram: 'https://www.instagram.com/muriloyer/',
        tiktok: 'https://www.tiktok.com/@muriloyer',
        discord: 'https://discord.gg/CcJpXQtd'
    };
    
    // Criar modal
    const modal = document.createElement('div');
    modal.className = 'link-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>Acessar ${platformNames[platform]}</h3>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-body">
                <p>Você será redirecionado para o ${platformNames[platform]}.</p>
                <div class="modal-buttons">
                    <button class="btn btn-primary" onclick="window.open('${platformUrls[platform]}', '_blank')">
                        <i class="fab fa-${platform}"></i> Ir para ${platformNames[platform]}
                    </button>
                    <button class="btn btn-secondary modal-close">Cancelar</button>
                </div>
            </div>
        </div>
    `;
    
    // Adicionar estilos do modal
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;
    
    const modalContent = modal.querySelector('.modal-content');
    modalContent.style.cssText = `
        background: white;
        border-radius: 12px;
        padding: 32px;
        max-width: 400px;
        width: 90%;
        border: 1px solid #e5e5e5;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
        transform: scale(0.9);
        transition: transform 0.3s ease;
    `;
    
    // Estilos dos elementos do modal
    const modalHeader = modal.querySelector('.modal-header');
    modalHeader.style.cssText = `
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 16px;
    `;
    
    const modalTitle = modal.querySelector('.modal-header h3');
    modalTitle.style.cssText = `
        font-family: 'Playfair Display', serif;
        font-size: 1.3rem;
        font-weight: 600;
        color: #000000;
        margin: 0;
    `;
    
    const modalClose = modal.querySelector('.modal-close');
    modalClose.style.cssText = `
        background: none;
        border: none;
        font-size: 1.5rem;
        color: #666666;
        cursor: pointer;
        padding: 0;
        width: 24px;
        height: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
    `;
    
    const modalBody = modal.querySelector('.modal-body');
    modalBody.style.cssText = `
        margin-bottom: 24px;
    `;
    
    const modalText = modal.querySelector('.modal-body p');
    modalText.style.cssText = `
        color: #666666;
        font-size: 0.95rem;
        margin-bottom: 24px;
        line-height: 1.5;
    `;
    
    const modalButtons = modal.querySelector('.modal-buttons');
    modalButtons.style.cssText = `
        display: flex;
        gap: 12px;
        justify-content: flex-end;
    `;
    
    const btnPrimary = modal.querySelector('.btn-primary');
    btnPrimary.style.cssText = `
        background: #000000;
        color: white;
        border: none;
        border-radius: 8px;
        padding: 12px 20px;
        font-size: 0.9rem;
        font-weight: 500;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 8px;
        transition: background 0.2s ease;
    `;
    
    const btnSecondary = modal.querySelector('.btn-secondary');
    btnSecondary.style.cssText = `
        background: transparent;
        color: #666666;
        border: 1px solid #e5e5e5;
        border-radius: 8px;
        padding: 12px 20px;
        font-size: 0.9rem;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.2s ease;
    `;
    
    btnPrimary.addEventListener('mouseenter', () => {
        btnPrimary.style.background = '#333333';
    });
    
    btnPrimary.addEventListener('mouseleave', () => {
        btnPrimary.style.background = '#000000';
    });
    
    btnSecondary.addEventListener('mouseenter', () => {
        btnSecondary.style.borderColor = '#cccccc';
        btnSecondary.style.color = '#333333';
    });
    
    btnSecondary.addEventListener('mouseleave', () => {
        btnSecondary.style.borderColor = '#e5e5e5';
        btnSecondary.style.color = '#666666';
    });
    
    document.body.appendChild(modal);
    
    // Animar entrada
    setTimeout(() => {
        modal.style.opacity = '1';
        modalContent.style.transform = 'scale(1)';
    }, 10);
    
    // Fechar modal
    const closeModal = () => {
        modal.style.opacity = '0';
        modalContent.style.transform = 'scale(0.9)';
        setTimeout(() => {
            modal.remove();
        }, 300);
    };
    
    modal.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', closeModal);
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
}

// Configurar imagem de perfil
function setupProfileImage() {
    const profileImg = document.getElementById('profile-img');
    
    // Efeito de hover na imagem
    profileImg.addEventListener('mouseenter', function() {
        this.style.filter = 'brightness(1.1)';
    });
    
    profileImg.addEventListener('mouseleave', function() {
        this.style.filter = 'brightness(1)';
    });
    
    // Efeito de clique para trocar imagem
    profileImg.addEventListener('click', function() {
        const images = [
            'imagens/murilo-perfil.jpg',
            'imagens/murilo-saltando.jpg',
            'imagens/murilo-com-moto.jpg'
        ];
        
        const currentSrc = this.src;
        const currentIndex = images.indexOf(currentSrc);
        const nextIndex = (currentIndex + 1) % images.length;
        
        this.style.transform = 'scale(0.9)';
        this.style.opacity = '0.7';
        
        setTimeout(() => {
            this.src = images[nextIndex];
            this.style.transform = 'scale(1.05)';
            this.style.opacity = '1';
            
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
        }, 200);
    });
}

// Adicionar teclas de atalho
document.addEventListener('keydown', function(e) {
    // ESC para fechar modais
    if (e.key === 'Escape') {
        const modal = document.querySelector('.link-modal');
        if (modal) {
            modal.querySelector('.modal-close').click();
        }
    }
    
    // Números 1-4 para acessar links diretamente
    const number = parseInt(e.key);
    if (number >= 1 && number <= 4) {
        const linkCards = document.querySelectorAll('.link-card');
        if (linkCards[number - 1]) {
            linkCards[number - 1].click();
        }
    }
});

// Adicionar efeito de digitação no nome
function typeWriter(element, text, speed = 80) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Inicializar efeito de digitação quando a página carregar
window.addEventListener('load', function() {
    const profileName = document.querySelector('.profile-name');
    const originalText = profileName.textContent;
    
    setTimeout(() => {
        typeWriter(profileName, originalText, 100);
    }, 500);
});

// Efeito parallax removido para evitar movimento dos links