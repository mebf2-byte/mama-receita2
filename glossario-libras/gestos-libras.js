// ==================== GESTOS DE LIBRAS ANIMADOS ====================
// Sistema de sincronização de gestos com áudio narrado

const gestosLibras = {
    // Gestos básicos
    repouso: { emoji: '🤟', descricao: 'Posição de repouso', tempo: 500 },
    bemvindo: { emoji: '👋', descricao: 'Boas-vindas', tempo: 800 },
    olá: { emoji: '👋', descricao: 'Olá', tempo: 600 },
    
    // Gestos relacionados a comida
    receita: { emoji: '📖', descricao: 'Receita', tempo: 700 },
    comida: { emoji: '🍽️', descricao: 'Comida', tempo: 600 },
    ingrediente: { emoji: '🥄', descricao: 'Ingrediente', tempo: 700 },
    preparacao: { emoji: '👨‍🍳', descricao: 'Preparação', tempo: 800 },
    cozinhar: { emoji: '🍳', descricao: 'Cozinhar', tempo: 700 },
    assar: { emoji: '🔥', descricao: 'Assar', tempo: 600 },
    
    // Gestos de ação
    procurar: { emoji: '🔍', descricao: 'Procurar', tempo: 600 },
    buscar: { emoji: '🔎', descricao: 'Buscar', tempo: 600 },
    adicionar: { emoji: '➕', descricao: 'Adicionar', tempo: 500 },
    misturar: { emoji: '🌀', descricao: 'Misturar', tempo: 700 },
    mexer: { emoji: '🥢', descricao: 'Mexer', tempo: 600 },
    
    // Gestos de conclusão
    pronto: { emoji: '✅', descricao: 'Pronto', tempo: 600 },
    concluido: { emoji: '🎉', descricao: 'Concluído', tempo: 700 },
    palmas: { emoji: '👏', descricao: 'Aplaudindo', tempo: 800 },
    
    // Gestos de sentimento
    feliz: { emoji: '😊', descricao: 'Feliz', tempo: 600 },
    legal: { emoji: '👍', descricao: 'Legal/Ótimo', tempo: 500 },
    love: { emoji: '❤️', descricao: 'Amor/Gosto', tempo: 600 },
    
    // Gestos educativos
    aprender: { emoji: '📚', descricao: 'Aprender', tempo: 700 },
    entender: { emoji: '💡', descricao: 'Entender', tempo: 600 },
    explicar: { emoji: '👆', descricao: 'Explicar', tempo: 600 },
    
    // Gestos de comunicação
    falar: { emoji: '💬', descricao: 'Falar', tempo: 600 },
    perguntar: { emoji: '❓', descricao: 'Perguntar', tempo: 600 },
    responder: { emoji: '✋', descricao: 'Responder', tempo: 600 },
    
    // Gestos de navegação
    voltar: { emoji: '⬅️', descricao: 'Voltar', tempo: 500 },
    ir: { emoji: '➡️', descricao: 'Ir/Próximo', tempo: 500 },
    parar: { emoji: '🛑', descricao: 'Parar', tempo: 600 }
};

// Mapeamento de palavras-chave para gestos
const mapeamentoGestos = {
    // Palavras-chave: [gestos correspondentes]
    'receita': ['receita', 'legal', 'palmas'],
    'ingrediente': ['ingrediente', 'adicionar', 'misturar'],
    'preparação': ['preparacao', 'cozinhar', 'mexer'],
    'buscar': ['procurar', 'buscar', 'legal'],
    'aprenda': ['aprender', 'explicar', 'entender'],
    'olá': ['bemvindo', 'olá', 'legal'],
    'pronto': ['pronto', 'concluido', 'palmas'],
    'obrigado': ['legal', 'love', 'palmas'],
    'chat': ['falar', 'responder', 'love'],
    'compartilhar': ['falar', 'legal', 'palmas'],
    'enviar': ['adicionar', 'ir', 'legal'],
    'fechar': ['voltar', 'concluido'],
    'erro': ['parar', 'entender'],
    'sucesso': ['pronto', 'palmas', 'love']
};

// Estado do avatar e gestos
let estadoAvatar = {
    ativo: false,
    gestoAtual: 'repouso',
    filaGestos: [],
    tocandoGesto: false,
    velocidade: 1 // multiplicador de velocidade
};

// ==================== FUNÇÕES DE GERENCIAMENTO DE GESTOS ====================

/**
 * Inicializa o avatar de Libras
 * @param {HTMLElement} container - Elemento onde o avatar será renderizado
 */
function inicializarAvatarLibras(container) {
    if (!container) return;
    
    estadoAvatar.ativo = true;
    
    // Criar elemento do avatar
    const avatarEl = document.createElement('div');
    avatarEl.id = 'avatar-libras-container';
    avatarEl.className = 'avatar-libras';
    avatarEl.innerHTML = `
        <div class="avatar-gesto-libras" id="avatarGesto" role="img" aria-label="Intérprete de Libras">
            🤟
        </div>
        <div class="avatar-info-libras" id="avatarInfo">
            <span class="gesto-descricao">Pronto para interpretar</span>
        </div>
    `;
    
    container.appendChild(avatarEl);
    
    // Iniciar em repouso
    reproduzirGesto('repouso');
    console.log('✅ Avatar de Libras inicializado');
}

/**
 * Reproduz um gesto específico
 * @param {string} nomGesto - Nome do gesto a reproduzir
 */
function reproduzirGesto(nomGesto) {
    if (!estadoAvatar.ativo || !gestosLibras[nomGesto]) return;
    
    const gesto = gestosLibras[nomGesto];
    const avatarGesto = document.getElementById('avatarGesto');
    const avatarInfo = document.getElementById('avatarInfo');
    
    if (!avatarGesto) return;
    
    estadoAvatar.gestoAtual = nomGesto;
    estadoAvatar.tocandoGesto = true;
    
    // Atualizar visual do gesto
    avatarGesto.textContent = gesto.emoji;
    avatarGesto.classList.add('gesto-ativo');
    
    if (avatarInfo) {
        const descricao = avatarInfo.querySelector('.gesto-descricao');
        if (descricao) descricao.textContent = gesto.descricao;
    }
    
    // Reproduzir por X milissegundos
    const tempoGesto = gesto.tempo / estadoAvatar.velocidade;
    
    setTimeout(() => {
        avatarGesto.classList.remove('gesto-ativo');
        estadoAvatar.tocandoGesto = false;
        
        // Reproduzir próximo gesto se houver fila
        if (estadoAvatar.filaGestos.length > 0) {
            const proximoGesto = estadoAvatar.filaGestos.shift();
            setTimeout(() => reproduzirGesto(proximoGesto), 300);
        } else {
            // Voltar ao repouso
            reproduzirGesto('repouso');
        }
    }, tempoGesto);
}

/**
 * Prepara uma fila de gestos baseado em um texto
 * @param {string} texto - Texto para análise e mapeamento
 */
function prepararFilaGestosDoTexto(texto) {
    if (!texto || !estadoAvatar.ativo) return;
    
    estadoAvatar.filaGestos = [];
    
    // Converter texto para minúsculas
    const textoLower = texto.toLowerCase();
    
    // Procurar por palavras-chave
    let gestosEncontrados = [];
    
    Object.keys(mapeamentoGestos).forEach(palavra => {
        if (textoLower.includes(palavra)) {
            gestosEncontrados = gestosEncontrados.concat(mapeamentoGestos[palavra]);
        }
    });
    
    // Se não encontrou gestos específicos, usar gestos genéricos
    if (gestosEncontrados.length === 0) {
        gestosEncontrados = ['falar', 'explicar', 'legal'];
    }
    
    // Remover duplicatas mantendo ordem
    estadoAvatar.filaGestos = [...new Set(gestosEncontrados)];
    
    // Iniciar reprodução
    if (estadoAvatar.filaGestos.length > 0) {
        const primeiroGesto = estadoAvatar.filaGestos.shift();
        reproduzirGesto(primeiroGesto);
    }
}

/**
 * Executa uma sequência de gestos predefinida
 * @param {string[]} sequencia - Array com nomes de gestos
 */
function executarSequenciaGestos(sequencia) {
    if (!Array.isArray(sequencia) || sequencia.length === 0) return;
    
    estadoAvatar.filaGestos = [...sequencia];
    
    if (estadoAvatar.filaGestos.length > 0) {
        const primeiroGesto = estadoAvatar.filaGestos.shift();
        reproduzirGesto(primeiroGesto);
    }
}

/**
 * Parar o avatar no meio de um gesto
 */
function pararAvatar() {
    estadoAvatar.filaGestos = [];
    estadoAvatar.tocandoGesto = false;
    
    const avatarGesto = document.getElementById('avatarGesto');
    if (avatarGesto) {
        avatarGesto.classList.remove('gesto-ativo');
    }
    
    reproduzirGesto('repouso');
}

/**
 * Definir velocidade dos gestos
 * @param {number} velocidade - Multiplicador de velocidade (1 = normal, 2 = rápido)
 */
function definirVelocidadeGestos(velocidade) {
    estadoAvatar.velocidade = Math.max(0.5, Math.min(2, velocidade));
}

/**
 * Executar gesto simples (sem fila)
 * @param {string} gesto - Nome do gesto
 */
function getoInstantaneo(gesto) {
    if (estadoAvatar.tocandoGesto) return;
    reproduzirGesto(gesto);
}

// ==================== INTEGRAÇÃO COM AUDIO ====================

/**
 * Sincronizar gestos com narração de áudio
 * Deve ser chamada quando um texto é reproduzido via Web Speech API
 */
function sincronizarGestosComAudio(texto) {
    // Executar immediately o gesto preparado
    prepararFilaGestosDoTexto(texto);
}

/**
 * Sequências pré-definidas para eventos comuns
 */
const sequenciasEventos = {
    boas_vindas: ['bemvindo', 'olá', 'love', 'palmas'],
    aprender_sinal: ['aprender', 'explicar', 'entender', 'legal'],
    compartilhar: ['falar', 'legal', 'palmas'],
    busca_realizada: ['procurar', 'pronto', 'legal'],
    erro: ['parar', 'entender', 'voltar'],
    sucesso: ['pronto', 'palmas', 'love', 'palmas'],
    receita_pronta: ['cozinhar', 'pronto', 'palmas', 'love'],
    navegar: ['ir', 'legal'],
    voltar_pagina: ['voltar', 'repouso']
};

/**
 * Executar sequência de evento predefinida
 * @param {string} evento - Nome do evento
 */
function executarEventoGestos(evento) {
    if (sequenciasEventos[evento]) {
        executarSequenciaGestos(sequenciasEventos[evento]);
    }
}

// ==================== EXPORTAR PARA USO GLOBAL ====================
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        gestosLibras,
        estadoAvatar,
        inicializarAvatarLibras,
        reproduzirGesto,
        prepararFilaGestosDoTexto,
        executarSequenciaGestos,
        pararAvatar,
        definirVelocidadeGestos,
        getoInstantaneo,
        sincronizarGestosComAudio,
        sequenciasEventos,
        executarEventoGestos
    };
}

console.log('✅ Sistema de Gestos de Libras carregado');
