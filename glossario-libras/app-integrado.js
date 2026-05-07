// ==================== VARIÁVEIS GLOBAIS ====================
const grid = document.getElementById('grid');
const modal = document.getElementById('modal');
const closeModal = document.getElementById('closeModal');
const modalTitle = document.getElementById('modalTitle');
const modalImage = document.getElementById('modalImage');
const modalVideo = document.getElementById('modalVideo');
const modalText = document.getElementById('modalText');
const modalCategory = document.getElementById('modalCategory');
const modalDifficulty = document.getElementById('modalDifficulty');
const videoCaption = document.getElementById('videoCaption');
const sendToChatBtn = document.getElementById('sendToChat');
const shareBtn = document.getElementById('shareBtn');
const messages = document.getElementById('messages');
const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');
const themeToggle = document.getElementById('themeToggle');
const fontToggle = document.getElementById('fontToggle');
const searchInput = document.getElementById('searchInput');
const categoryBtns = document.querySelectorAll('.filter-btn');

let resources = [];
let currentResource = null;
let currentFilter = 'all';

// ==================== INICIALIZAÇÃO ====================

document.addEventListener('DOMContentLoaded', () => {
    // Carregar recursos
    fetch('resources.json')
        .then(r => r.json())
        .then(data => {
            resources = data;
            renderGrid();
            
            // Inicializar avatar de Libras
            const avatarContainer = document.getElementById('avatarContainer') || 
                                   document.querySelector('.hero') ||
                                   document.querySelector('main');
            
            if (avatarContainer && typeof inicializarAvatarLibras === 'function') {
                inicializarAvatarLibras(avatarContainer);
                executarEventoGestos('boas_vindas');
            }
        })
        .catch(err => {
            console.error('Erro ao carregar recursos:', err);
            addMessage('bot', '❌ Erro ao carregar o glossário. Tente novamente.');
        });
    
    // Carregar preferências salvas
    loadPreferences();
    
    // Configurar listeners
    setupEventListeners();
});

// ==================== RENDER GRID ====================

function renderGrid(filtered = null) {
    grid.innerHTML = '';
    const toRender = filtered || resources;
    
    toRender.forEach(r => {
        const card = document.createElement('article');
        card.className = 'card';
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `${r.title} - ${r.category}`);
        card.tabIndex = 0;
        card.innerHTML = `
            <img src="${r.image}" alt="${r.title}" class="card-image">
            <div class="card-body">
                <h3 class="card-title">${r.title}</h3>
                <span class="card-category">${r.category}</span>
                <div class="card-footer">
                    <i class="fas fa-video"></i> <span>${r.difficulty || 'Básico'}</span>
                </div>
            </div>
        `;
        
        card.addEventListener('click', () => {
            openModal(r);
            // Sincronizar gestos com o sinal
            if (typeof sincronizarGestosComAudio === 'function') {
                sincronizarGestosComAudio(`Aprendendo: ${r.title}`);
            }
        });
        
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openModal(r);
                if (typeof sincronizarGestosComAudio === 'function') {
                    sincronizarGestosComAudio(`Aprendendo: ${r.title}`);
                }
            }
        });
        
        grid.appendChild(card);
    });
}

// ==================== MODAL ====================

function openModal(r) {
    currentResource = r;
    modalTitle.textContent = r.title;
    modalImage.src = r.image;
    modalImage.alt = r.title;
    modalVideo.src = r.video_url;
    modalVideo.poster = r.image;
    modalText.textContent = r.text;
    modalCategory.textContent = r.category.toUpperCase();
    modalDifficulty.textContent = `Nível: ${r.difficulty || 'Básico'}`;
    videoCaption.textContent = `Vídeo: ${r.title} em LIBRAS`;
    modal.showModal();
    document.body.style.overflow = 'hidden';
    
    // Reproduzir evento de sucesso
    if (typeof executarEventoGestos === 'function') {
        executarEventoGestos('aprender_sinal');
    }
}

function closeModalWindow() {
    modal.close();
    document.body.style.overflow = '';
    modalVideo.pause();
    
    if (typeof pararAvatar === 'function') {
        pararAvatar();
    }
}

closeModal.addEventListener('click', closeModalWindow);

modal.addEventListener('cancel', () => {
    document.body.style.overflow = '';
    modalVideo.pause();
});

// ==================== EVENTOS DO MODAL ====================

sendToChatBtn.addEventListener('click', () => {
    if (!currentResource) return;
    
    addMessage('user', `Quero aprender: ${currentResource.title}`);
    botReplyForResource(currentResource);
    closeModalWindow();
    
    if (typeof executarEventoGestos === 'function') {
        executarEventoGestos('compartilhar');
    }
});

shareBtn.addEventListener('click', () => {
    if (!currentResource) return;
    
    const text = `Aprenda o sinal: ${currentResource.title} - Glossário Visual LIBRAS`;
    
    if (navigator.share) {
        navigator.share({
            title: 'Glossário LIBRAS',
            text: text,
            url: window.location.href
        });
    } else {
        // Fallback: copiar para clipboard
        navigator.clipboard.writeText(text).then(() => {
            addMessage('bot', '✅ Link copiado! Compartilhe com seus amigos.');
        });
    }
    
    if (typeof executarEventoGestos === 'function') {
        executarEventoGestos('sucesso');
    }
});

// ==================== CHAT ====================

function setupEventListeners() {
    chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = chatInput.value.trim();
        
        if (!text) return;
        
        addMessage('user', text);
        
        // Sincronizar gestos com mensagem do usuário
        if (typeof sincronizarGestosComAudio === 'function') {
            sincronizarGestosComAudio(text);
        }
        
        handleBot(text);
        chatInput.value = '';
        chatInput.focus();
    });
    
    themeToggle.addEventListener('click', toggleTheme);
    fontToggle.addEventListener('click', toggleFont);
    searchInput.addEventListener('input', handleSearch);
    
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', handleCategoryFilter);
    });
}

function addMessage(who, text, meta = {}) {
    const el = document.createElement('div');
    el.className = `message ${who === 'bot' ? 'bot' : 'user'}`;
    el.setAttribute('role', 'article');
    
    const textEl = document.createElement('div');
    textEl.textContent = text;
    el.appendChild(textEl);
    
    // Adicionar botão de vídeo se houver
    if (meta.video) {
        const btn = document.createElement('button');
        btn.innerHTML = '<i class="fas fa-play"></i> Ver em LIBRAS';
        btn.className = 'message-video-btn';
        btn.addEventListener('click', () => playInlineVideo(meta.video));
        el.appendChild(btn);
    }
    
    messages.appendChild(el);
    messages.scrollTop = messages.scrollHeight;
    
    // Animar entrada de mensagem
    el.style.opacity = '0';
    el.style.animation = 'slideUp 0.3s ease forwards';
}

function handleBot(text) {
    const textLower = text.toLowerCase();
    
    // Procurar por recurso específico
    const found = resources.find(r => r.title.toLowerCase() === textLower);
    if (found) {
        botReplyForResource(found);
        return;
    }
    
    // Saudações
    if (/olá|oi|opa|e aí|hey|opa/i.test(textLower)) {
        const respostas = [
            '👋 Olá! Bem-vindo ao Glossário Visual LIBRAS! Explore os sinais disponíveis.',
            '😊 Oi! Que tal aprender um novo sinal hoje?',
            '🤟 Salve! Temos vários sinais para você aprender.'
        ];
        addMessage('bot', respostas[Math.floor(Math.random() * respostas.length)]);
        
        if (typeof executarEventoGestos === 'function') {
            executarEventoGestos('boas_vindas');
        }
        return;
    }
    
    // Agradecimentos
    if (/obrigado|valeu|thanks|brigadão|muito obrigado/i.test(textLower)) {
        addMessage('bot', '😊 De nada! Qualquer dúvida, é só chamar.');
        
        if (typeof executarEventoGestos === 'function') {
            executarEventoGestos('legal');
        }
        return;
    }
    
    // Perguntas sobre Libras
    if (/como aprend|como faz|como se faz|o que é libras|libras é/i.test(textLower)) {
        addMessage('bot', '📚 LIBRAS é a Língua Brasileira de Sinais. Explore nossos vídeos para aprender! Clique em um card ou pesquise um sinal.');
        
        if (typeof executarEventoGestos === 'function') {
            executarEventoGestos('aprender_sinal');
        }
        return;
    }
    
    // Busca genérica
    if (/buscar|procur|acha|tem|existe/i.test(textLower)) {
        addMessage('bot', '🔍 Use a barra de busca acima ou filtre por categorias para encontrar o sinal que deseja aprender!');
        
        if (typeof executarEventoGestos === 'function') {
            executarEventoGestos('busca_realizada');
        }
        return;
    }
    
    // Resposta padrão
    addMessage('bot', '🤔 Desculpe, não entendi muito bem. Clique em um sinal para aprender ou use a busca. Como posso ajudar?');
    
    if (typeof executarEventoGestos === 'function') {
        executarEventoGestos('erro');
    }
}

function botReplyForResource(r) {
    addMessage('bot', `📚 ${r.title}\n\n${r.text}`, { video: r.video_url });
    
    if (typeof executarEventoGestos === 'function') {
        executarEventoGestos('aprender_sinal');
    }
}

function playInlineVideo(url) {
    const r = resources.find(res => res.video_url === url);
    if (r) {
        openModal(r);
    }
}

// ==================== TEMAS E PREFERÊNCIAS ====================

function toggleTheme() {
    document.body.classList.toggle('high-contrast');
    const isHighContrast = document.body.classList.contains('high-contrast');
    localStorage.setItem('theme', isHighContrast ? 'high-contrast' : 'normal');
    
    // Atualizar descrição do avatar
    if (typeof estadoAvatar !== 'undefined') {
        const descricao = document.querySelector('.gesto-descricao');
        if (descricao) {
            descricao.textContent = isHighContrast ? 
                'Modo Alto Contraste ativado' : 
                'Pronto para interpretar';
        }
    }
}

function toggleFont() {
    document.body.classList.toggle('large-text');
    const isLargeText = document.body.classList.contains('large-text');
    localStorage.setItem('fontSize', isLargeText ? 'large' : 'normal');
    
    // Atualizar descrição do avatar
    if (typeof estadoAvatar !== 'undefined') {
        const descricao = document.querySelector('.gesto-descricao');
        if (descricao) {
            descricao.textContent = isLargeText ? 
                'Fonte aumentada' : 
                'Pronto para interpretar';
        }
    }
}

function loadPreferences() {
    if (localStorage.getItem('theme') === 'high-contrast') {
        document.body.classList.add('high-contrast');
        themeToggle.setAttribute('aria-pressed', 'true');
    }
    
    if (localStorage.getItem('fontSize') === 'large') {
        document.body.classList.add('large-text');
        fontToggle.setAttribute('aria-pressed', 'true');
    }
}

// ==================== BUSCA E FILTROS ====================

function handleSearch(e) {
    const query = e.target.value.toLowerCase();
    const filtered = resources.filter(r =>
        r.title.toLowerCase().includes(query) ||
        r.text.toLowerCase().includes(query) ||
        r.category.toLowerCase().includes(query)
    );
    
    renderGrid(filtered);
    
    if (filtered.length > 0) {
        if (typeof executarEventoGestos === 'function') {
            executarEventoGestos('busca_realizada');
        }
    } else {
        if (typeof executarEventoGestos === 'function') {
            executarEventoGestos('erro');
        }
    }
}

function handleCategoryFilter(e) {
    const btn = e.target;
    categoryBtns.forEach(b => b.setAttribute('aria-pressed', 'false'));
    btn.setAttribute('aria-pressed', 'true');
    
    currentFilter = btn.dataset.category;
    const filtered = currentFilter === 'all'
        ? resources
        : resources.filter(r => r.category === currentFilter);
    
    renderGrid(filtered);
    
    if (typeof executarEventoGestos === 'function') {
        executarEventoGestos('navegar');
    }
}

// ==================== UTILITÁRIOS ====================

function escapeHtml(s) {
    return s
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#039;');
}

// ==================== ANIMAÇÃO DE ENTRADA ====================

if (typeof executarEventoGestos === 'function') {
    window.addEventListener('load', () => {
        setTimeout(() => {
            executarEventoGestos('boas_vindas');
        }, 500);
    });
}

console.log('✅ Glossário Visual LIBRAS carregado com sucesso!');
