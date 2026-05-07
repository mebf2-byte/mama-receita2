// ==================== ESTADO DE ÁUDIO ====================
let estadoAudio = {
    tocando: false,
    parado: false,
    filaFala: [],
    indiceAtual: 0,
    utteranceAtual: null
};

// (Removida verificação periódica de travamento para evitar erros quando a
// função de verificação não está presente.)


// Dados das receitas
const receitas = {
    1: {
        titulo: "Pudim",

        imagem: "imagens/pudim.jpg",

        ingredientes: [
            "1 lata de leite condensado",
            "1 lata de leite",
            "5 gemas",
            "1 xícara de açúcar (para a calda)"
        ],

        modoPreparo: [
            "Coloque o açúcar em uma panela e deixe derreter até dourar",
            "Despeje a calda em uma forma de pudim",
            "No liquidificador, bata o leite condensado, leite e gemas",
            "Despeje a mistura na forma com a calda",
            "Cozinhe em banho-maria por 50 minutos",
            "Deixe esfriar completamente antes de desformar"
        ]
    },
    2: {
        titulo: "Torta de Limão",
        imagem: "imagens/mousselimão.jpg",
        ingredientes: [
            "2 xícaras de biscoito de água e sal",
            "100g de manteiga derretida",
            "1 lata de leite condensado",
            "4 gemas",
            "Suco de 4 limões",
            "3 claras para o merengue",
            "6 colheres de sopa de açúcar"
        ],
        modoPreparo: [
            "Triture o biscoito e misture com a manteiga derretida",
            "Coloque em uma forma e aperte bem para fazer a base",
            "Misture leite condensado, gemas e suco de limão",
            "Despeje sobre a base",
            "Asse a 180°C por 15 minutos",
            "Bata as claras em neve com o açúcar",
            "Coloque o merengue sobre a torta",
            "Asse novamente por 10 minutos até dourar"
        ]
    },
    3: {
    titulo: "Mousse de Maracujá",

    imagem: "imagens/maracujá.jpg",

    ingredientes: [
        "1 xícara de suco de maracujá",
        "1 xícara de leite condensado",
        "1 lata de leite",
        "Suco de 1 limão",
        "2 colheres de sopa de gelatina em pó"
    ],

    modoPreparo: [
        "Dissolva a gelatina em 1/2 xícara de água quente",
        "Deixe esfriar um pouco",
        "Misture o suco de maracujá, leite condensado e leite",
        "Adicione o suco de limão",
        "Junte a gelatina dissolvida",
        "Bata tudo no liquidificador",
        "Despeje em taças e deixe na geladeira por 4 horas"
    ]
},
   4: {
    titulo: "Bolo de Chocolate",

    imagem: "imagens/bolochocolate.jpg",

    ingredientes: [
        "2 xícaras de farinha de trigo",
        "1 xícara de açúcar",
        "3/4 xícara de chocolate em pó",
        "2 ovos",
        "1/2 xícara de óleo",
        "1 xícara de leite",
        "1 colher de sopa de fermento em pó",
        "1 pitada de sal"
    ],

    modoPreparo: [
        "Pré-aqueça o forno a 180°C",
        "Em uma tigela, misture farinha, açúcar, chocolate em pó e sal",
        "Em outra tigela, bata os ovos com óleo e leite",
        "Misture os ingredientes secos com os líquidos",
        "Adicione o fermento em pó",
        "Despeje a massa em uma forma untada",
        "Leve ao forno por 30 a 35 minutos",
        "Deixe esfriar antes de desformar"
    ]
},
    5: {
    titulo: "Brigadeiro",

    imagem: "imagens/brigadeiro.jpg",

    ingredientes: [
        "1 lata de leite condensado",
        "4 colheres de sopa de chocolate em pó",
        "1 colher de sopa de manteiga",
        "Granulado de chocolate para cobrir"
    ],

    modoPreparo: [
        "Em uma panela, misture o leite condensado com o chocolate em pó",
        "Adicione a manteiga",
        "Cozinhe em fogo médio, mexendo sempre",
        "Quando desgrudar do fundo da panela, retire do fogo",
        "Deixe esfriar",
        "Faça bolinhas com as mãos úmidas",
        "Passe no granulado de chocolate"
    ]
},
    6: {
        titulo: "Pavê",
        ingredientes: [
            "1 pacote de biscoito champagne",
            "2 latas de leite condensado",
            "1 lata de leite",
            "200g de chocolate em pó",
            "2 colheres de sopa de manteiga",
            "Calda de frutas vermelhas"
        ],
        modoPreparo: [
            "Dissolva o chocolate em pó com a manteiga",
            "Misture com o leite condensado",
            "Molhe o biscoito na calda de frutas",
            "Faça camadas alternando biscoito molhado e creme de chocolate",
            "Termine com uma camada de creme",
            "Deixe na geladeira por 4 horas",
            "Decore com frutas vermelhas antes de servir"
        ]
    },
    7: {
        titulo: "Salgados Diversos",
        ingredientes: [
            "Para as coxinhas: 3 xícaras de farinha de trigo, 1 xícara de água, sal",
            "Recheio: frango desfiado, cebola, alho",
            "Para os pastéis: 3 xícaras de farinha de trigo, 1 ovo, sal",
            "Para os folhados: massa folhada pronta, queijo, presunto"
        ],
        modoPreparo: [
            "Prepare a massa das coxinhas: misture farinha, água e sal",
            "Cozinhe o frango com cebola e alho",
            "Monte as coxinhas com a massa e o recheio",
            "Frite até dourar",
            "Prepare a massa dos pastéis com farinha, ovo e sal",
            "Recheie com carne ou vegetais",
            "Frite os pastéis",
            "Corte a massa folhada em quadrados, recheie com queijo e presunto",
            "Asse os folhados até dourar"
        ]
    },
    8: {
    titulo: "Lasanha",

    imagem: "imagens/lasanha.jpg",

    ingredientes: [
        "500g de carne moída",
        "1 cebola picada",
        "3 dentes de alho picados",
        "2 latas de molho de tomate",
        "Sal e pimenta a gosto",
        "Folhas de lasanha",
        "500g de queijo meia cura",
        "2 xícaras de leite",
        "3 colheres de sopa de manteiga",
        "3 colheres de sopa de farinha de trigo"
    ],

    modoPreparo: [
        "Refogue a cebola e o alho em manteiga",
        "Adicione a carne moída e cozinhe até dourar",
        "Despeje o molho de tomate e deixe cozinhar por 20 minutos",
        "Prepare o molho branco: derreta a manteiga e adicione a farinha",
        "Adicione o leite mexendo sempre até engrossar",
        "Ralie o queijo",
        "Em uma forma, faça camadas alternando molho de carne, folhas de lasanha, molho branco e queijo",
        "Termine com molho branco e queijo",
        "Asse a 180°C por 30 minutos"
    ]
},
9: {
    titulo: "Strogonoff",

    imagem: "imagens/strogonoff.jpg",

    ingredientes: [
        "500g de carne ou frango em tiras",
        "2 colheres de sopa de óleo",
        "1 cebola grande picada",
        "3 dentes de alho picados",
        "200g de cogumelo fatiado",
        "1 xícara de caldo de carne",
        "1 colher de sopa de mostarda",
        "1 xícara de creme de leite",
        "Sal e pimenta a gosto"
    ],

    modoPreparo: [
        "Aqueça o óleo e frite a carne até dourar",
        "Retire a carne e reserve",
        "Na mesma panela, refogue a cebola, alho e cogumelo",
        "Adicione a mostarda e o caldo de carne",
        "Retorne a carne à panela",
        "Deixe cozinhar por 15 minutos",
        "Desligue o fogo e adicione o creme de leite",
        "Tempere com sal e pimenta",
        "Sirva quente com batata palha ou arroz"
    ]
},
   10: {
    titulo: "Pão de Queijo",

    imagem: "imagens/pao-de-queijo.jpg",

    ingredientes: [
        "1 xícara de leite",
        "1/2 xícara de óleo",
        "2 xícaras de polvilho azedo",
        "2 ovos",
        "2 xícaras de queijo meia cura ralado",
        "1 colher de chá de sal"
    ],

    modoPreparo: [
        "Pré-aqueça o forno a 200°C",
        "Aqueça o leite e o óleo sem deixar fervir",
        "Em uma tigela, misture o polvilho, sal, ovos e queijo",
        "Despeje o leite quente e misture bem até virar uma massa homogênea",
        "Deixe esfriar um pouco",
        "Com uma colher, coloque a massa em formas de pão de queijo",
        "Asse por 15 a 20 minutos até dourar"
    ]
},
    11: {
        titulo: "Panqueca",
        ingredientes: [
            "1 xícara de leite",
            "1 ovo",
            "1 xícara de farinha de trigo",
            "1 colher de chá de fermento em pó",
            "1 colher de sopa de açúcar",
            "1 pitada de sal",
            "Manteiga para untar a frigideira"
        ],
        modoPreparo: [
            "Em um recipiente, bata o ovo com o leite",
            "Adicione a farinha, fermento, açúcar e sal",
            "Misture bem até obter uma massa homogênea",
            "Aqueça uma frigideira antiaderente com manteiga",
            "Despeje um pouco de massa e deixe cozinhar",
            "Quando formar bolhas, vire a panqueca",
            "Cozinhe o outro lado até dourar",
            "Sirva quente com frutas, mel ou calda de chocolate"
        ]
    },
    12: {
        titulo: "Escondidinho",
        ingredientes: [
            "500g de carne seca",
            "6 bananas da terra",
            "2 colheres de sopa de manteiga",
            "1 xícara de leite",
            "1 cebola picada",
            "3 dentes de alho picados",
            "Sal e pimenta a gosto"
        ],
        modoPreparo: [
            "Cozinhe a carne seca até ficar morna e depois desfarinhe",
            "Refogue a cebola e alho",
            "Adicione a carne desfiada",
            "Cozinhe as bananas da terra",
            "Amasse as bananas com manteiga e leite",
            "Em um refratário, coloque uma camada de purê de banana",
            "Adicione a carne refogada",
            "Termine com outra camada de purê",
            "Asse a 180°C por 20 minutos"
        ]
    },
    13: {
        titulo: "Torta Salgada",
        ingredientes: [
            "1 massa folhada pronta",
            "2 xícaras de brócolis",
            "1 xícara de cenoura",
            "1 cebola picada",
            "2 ovos",
            "1 xícara de leite",
            "1 xícara de queijo ralado",
            "Sal e pimenta a gosto"
        ],
        modoPreparo: [
            "Pré-aqueça o forno a 180°C",
            "Coloque a massa folhada em uma forma",
            "Distribua o brócolis, cenoura e cebola na massa",
            "Bata os ovos com o leite, sal e pimenta",
            "Despeje sobre os vegetais",
            "Polvilhe o queijo ralado",
            "Asse por 30 a 35 minutos até dourar",
            "Deixe esfriar um pouco antes de servir"
        ]
    }
};

// ==================== RECEITAS DE SALGADOS DIVERSOS ====================
// Para adicionar uma imagem a cada salgado, inclua a propriedade
// `imagem: 'imagens/nome-da-imagem.jpg'` em cada objeto abaixo.
// Exemplo:
// 1: { titulo: "Coxinha", imagem: 'imagens/coxinha.jpg', ingredientes: [...], modoPreparo: [...] }
const receitasSalgados = {
    1: {
        titulo: "Coxinha",
        imagem: 'imagens/coxinha.jpg',
        ingredientes: [
            "3 xícaras de farinha de trigo",
            "1 xícara de água",
            "Sal a gosto",
            "500g de frango desfiado",
            "1 cebola picada",
            "3 dentes de alho picados",
            "Óleo para fritar"
        ],
        modoPreparo: [
            "Prepare a massa: misture farinha, água e sal",
            "Cozinhe o frango com cebola e alho",
            "Molde a massa com o frango no centro",
            "Forme em cone ou gota",
            "Frite em óleo quente até dourar",
            "Retire do óleo e coloque em papel absorvente"
        ]
    },
    2: {
        titulo: "Pastel",
        imagem: 'imagens/pastel.jpg',
        ingredientes: [
            "3 xícaras de farinha de trigo",
            "1 ovo",
            "Sal a gosto",
            "500g de carne moída",
            "1 cebola picada",
            "Óleo para fritar"
        ],
        modoPreparo: [
            "Prepare a massa: misture farinha, ovo e sal",
            "Deixe descansar por 30 minutos",
            "Refogue a carne moída com cebola",
            "Abra a massa e recheie",
            "Dobre e feche bem",
            "Frite em óleo quente até dourar"
        ]
    },
    3: {
        titulo: "Enroladinho",
        imagem: 'imagens/enroladinho.jpg',
        ingredientes: [
            "Massa folhada pronta",
            "200g de presunto fatiado",
            "200g de queijo meia cura fatiado",
            "1 ovo para pincelar",
            "Óleo para fritar"
        ],
        modoPreparo: [
            "Corte a massa folhada em retângulos",
            "Coloque presunto e queijo em cada retângulo",
            "Enrole e feche bem",
            "Pincele com ovo batido",
            "Frite em óleo quente até dourar",
            "Sirva quente"
        ]
    },
    4: {
        titulo: "Empada",
        imagem: 'imagens/empada.jpg',
        ingredientes: [
            "Massa para empada pronta",
            "300g de frango desfiado",
            "1 cebola picada",
            "1 xícara de caldo de carne",
            "1 colher de sopa de manteiga",
            "Sal e pimenta a gosto"
        ],
        modoPreparo: [
            "Refogue a cebola em manteiga",
            "Adicione o frango desfiado",
            "Despeje o caldo de carne",
            "Cozinhe até engrossar",
            "Coloque em formas de empada",
            "Cubra com mais massa",
            "Asse a 180°C por 20 minutos"
        ]
    },
    5: {
        titulo: "Quibe",
        imagem: 'imagens/quibe.jpg',
        ingredientes: [
            "2 xícaras de trigo para quibe",
            "500g de carne moída",
            "1 cebola picada",
            "3 dentes de alho picados",
            "Sal, pimenta e cominho a gosto",
            "Óleo para fritar"
        ],
        modoPreparo: [
            "Hidrate o trigo para quibe em água morna",
            "Misture com carne moída, cebola e alho",
            "Tempere com sal, pimenta e cominho",
            "Molde em formato de limão ou oval",
            "Frite em óleo quente até dourar",
            "Retire e coloque em papel absorvente"
        ]
    },
    6: {
        titulo: "Folhado",
        imagem: 'imagens/folhado.jpg',
        ingredientes: [
            "Massa folhada pronta",
            "200g de queijo meia cura ralado",
            "100g de presunto picado",
            "1 ovo para pincelar",
            "Sal e pimenta a gosto"
        ],
        modoPreparo: [
            "Corte a massa folhada em quadrados",
            "Misture queijo, presunto, sal e pimenta",
            "Coloque o recheio no centro",
            "Dobre ou forme conforme desejado",
            "Pincele com ovo batido",
            "Asse a 200°C por 15 minutos até dourar"
        ]
    }
};

// ==================== ADICIONAR RECEITAS FALTANDO AO ARRAY GERAL ====================
// Adicione estas receitas ao objeto 'receitas' que já existe
Object.assign(receitas, {
    7: {
        titulo: "Pão de Queijo",
        ingredientes: [
            "1 xícara de leite",
            "1/2 xícara de óleo",
            "2 xícaras de polvilho azedo",
            "2 ovos",
            "2 xícaras de queijo meia cura ralado",
            "1 colher de chá de sal"
        ],
        modoPreparo: [
            "Pré-aqueça o forno a 200°C",
            "Aqueça o leite e o óleo sem deixar fervir",
            "Em uma tigela, misture o polvilho, sal, ovos e queijo",
            "Despeje o leite quente e misture bem até virar uma massa homogênea",
            "Deixe esfriar um pouco",
            "Com uma colher, coloque a massa em formas de pão de queijo",
            "Asse por 15 a 20 minutos até dourar"
        ]
    }
});

// ==================== MODAL SALGADOS ====================
function abrirModalSalgados() {
    const modal = document.getElementById('modalSalgados');
    if (modal) modal.style.display = 'flex';
}

function fecharModalSalgados() {
    const modal = document.getElementById('modalSalgados');
    if (modal) modal.style.display = 'none';
}

window.onclick = function(event) {
    const modal = document.getElementById('modalSalgados');
    if (modal && event.target === modal) {
        modal.style.display = 'none';
    }
    
    const modalAdicionar = document.getElementById('modalAdicionar');
    if (modalAdicionar && event.target === modalAdicionar) {
        modalAdicionar.style.display = 'none';
    }
}



// ==================== VOLTAR AO TOPO DO MODAL ====================
function voltarAoTopoModal(modalElement) {
    if (modalElement) {
        modalElement.scrollTop = 0;
        modalElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// ==================== EXIBIR RECEITA DE SALGADO ====================
function exibirReceitaSalgado(id) {
    const receita = receitasSalgados[id];
    
    if (!receita) {
        alert('Receita não encontrada!');
        return;
    }
    
    const modal = document.createElement('div');
    modal.className = 'modal-recipe-view';
    modal.innerHTML = `
        <div class="modal-receita-custom salgado-large">
            <button class="btn-voltar-modal" onclick="this.parentElement.parentElement.remove()" tabindex="0" title="Voltar">← Voltar</button>
            <span class="fechar-modal" onclick="this.parentElement.parentElement.remove()">&times;</span>
            <h1>${receita.titulo}</h1>
            <div class="badge-custom">🍟 Salgado Delicioso</div>
            <div class="salgado-imagem-container">
                <img src="${receita.imagem ? receita.imagem : 'https://via.placeholder.com/1000x420?text=' + encodeURIComponent(receita.titulo)}" alt="Imagem ${receita.titulo}" class="salgado-imagem-receita">
            </div>
            
            <section class="secao-ingredientes">
                <h2>Ingredientes</h2>
                <ul>
                    ${receita.ingredientes.map(i => `<li>${i}</li>`).join('')}
                </ul>
            </section>
            
            <section class="secao-preparo">
                <h2>Modo de Preparo</h2>
                <ol>
                    ${receita.modoPreparo.map(p => `<li>${p}</li>`).join('')}
                </ol>
            </section>
            
            <div class="botoes-receita-modal botoes-salgado-modal">
                <button id="btnOuvirSalgado-${id}" onclick="toggleAudioSalgado(${id})" tabindex="0" class="btn-receita-acao btn-ouvir">
                    🔊 Ouvir Receita
                </button>
                <button onclick="reiniciarAudioSalgado(${id})" tabindex="0" class="btn-receita-acao btn-reiniciar" title="Reiniciar áudio">
                    ↺ Reiniciar
                </button>
                <button onclick="voltarAoTopoModal(this.closest('.modal-receita-custom'))" tabindex="0" class="btn-receita-acao btn-inicio" title="Voltar para o início">
                    ← Início
                </button>
                <button onclick="this.parentElement.parentElement.parentElement.remove()" tabindex="0" class="btn-receita-acao btn-fechar">
                    ✕ Fechar
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

// Ler áudio da receita de salgado por id
function lerReceitaSalgado(id) {
    const receita = receitasSalgados[id];
    if (!receita) return;
    const titulo = receita.titulo || '';
    const ingredientes = receita.ingredientes || [];
    const modoPreparo = receita.modoPreparo || [];

    let fila = [`Receita de ${titulo}.`];
    if (ingredientes.length) {
        fila.push('Ingredientes:');
        ingredientes.forEach((ing, i) => fila.push(`Ingrediente ${i+1}: ${ing}`));
    }
    if (modoPreparo.length) {
        fila.push('Modo de Preparo:');
        modoPreparo.forEach((p, i) => fila.push(`Passo ${i+1}: ${p}`));
    }
    fila.push('Fim da receita. Aproveite!');

    // marcar contexto de execução (para controles específicos)
    estadoAudio.context = { tipo: 'salgado', id };
    prepararFila(fila);
    falarProximo();
}

// Alterna play/pause para um salgado específico (usa estadoAudio global)
function toggleAudioSalgado(id) {
    try {
        estadoAudio.lastActivityTime = Date.now();
        const btn = document.getElementById(`btnOuvirSalgado-${id}`);
        // se já está tocando este mesmo salgado -> pausar
        if (estadoAudio.tocando && estadoAudio.context && estadoAudio.context.tipo === 'salgado' && String(estadoAudio.context.id) === String(id)) {
            pararAudio();
            if (btn) btn.textContent = '▶ Retomar';
            return;
        }

        // se está pausado neste mesmo salgado -> retomar
        if (estadoAudio.parado && estadoAudio.context && estadoAudio.context.tipo === 'salgado' && String(estadoAudio.context.id) === String(id)) {
            retomar();
            if (btn) btn.textContent = '⏸ Pausar';
            return;
        }

        // caso contrário, iniciar leitura deste salgado (cancelando qualquer outra)
        if ('speechSynthesis' in window) speechSynthesis.cancel();
        estadoAudio.tocando = false;
        estadoAudio.parado = false;
        estadoAudio.indiceAtual = 0;
        estadoAudio.filaFala = [];
        estadoAudio.utteranceAtual = null;
        estadoAudio.errosConsecutivos = 0;
        estadoAudio.context = { tipo: 'salgado', id };
        lerReceitaSalgado(id);
        if (btn) btn.textContent = '⏸ Pausar';
    } catch (e) {
        console.error('❌ Erro em toggleAudioSalgado:', e);
        estadoAudio.errosConsecutivos++;
    }
}

// Toggle para receitas customizadas
function toggleAudioCustom(titulo) {
    try {
        estadoAudio.lastActivityTime = Date.now();
        // se já está tocando este mesmo custom -> pausar
        if (estadoAudio.tocando && estadoAudio.context && estadoAudio.context.tipo === 'custom' && String(estadoAudio.context.id) === String(titulo)) {
            pararAudio();
            const b = document.getElementById(`btnOuvirCustom-${escape(titulo)}`);
            if (b) b.textContent = '▶ Retomar';
            return;
        }

        // se está pausado neste mesmo custom -> retomar
        if (estadoAudio.parado && estadoAudio.context && estadoAudio.context.tipo === 'custom' && String(estadoAudio.context.id) === String(titulo)) {
            retomar();
            const b = document.getElementById(`btnOuvirCustom-${escape(titulo)}`);
            if (b) b.textContent = '⏸ Pausar';
            return;
        }

        // caso contrário, iniciar leitura deste custom (cancelando qualquer outra)
        if ('speechSynthesis' in window) speechSynthesis.cancel();
        estadoAudio.tocando = false;
        estadoAudio.parado = false;
        estadoAudio.indiceAtual = 0;
        estadoAudio.filaFala = [];
        estadoAudio.utteranceAtual = null;
        estadoAudio.errosConsecutivos = 0;
        estadoAudio.context = { tipo: 'custom', id: titulo };
        // abrir modal e ler (se já aberto, usar lerReceitaFromModal)
        const modalRoot = Array.from(document.querySelectorAll('.modal-receita-custom')).find(m => (m.querySelector('h1')?.textContent || '') === titulo);
        if (modalRoot) {
            lerReceitaFromModal(modalRoot);
        } else {
            // tentar abrir a receita personalizada padrão
            exibirReceitaPersonalizada(titulo);
            // após abrir, buscar o modal e iniciar
            setTimeout(() => {
                const modalNow = Array.from(document.querySelectorAll('.modal-receita-custom')).find(m => (m.querySelector('h1')?.textContent || '') === titulo);
                if (modalNow) lerReceitaFromModal(modalNow);
            }, 200);
        }
        const b = document.getElementById(`btnOuvirCustom-${escape(titulo)}`);
        if (b) b.textContent = '⏸ Pausar';
    } catch (e) {
        console.error('❌ Erro em toggleAudioCustom:', e);
        estadoAudio.errosConsecutivos++;
    }
}

function reiniciarAudioCustom(titulo) {
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    estadoAudio.tocando = false;
    estadoAudio.parado = false;
    estadoAudio.indiceAtual = 0;
    estadoAudio.filaFala = [];
    estadoAudio.utteranceAtual = null;
    estadoAudio.context = { tipo: 'custom', id: titulo };
    // inicia novamente
    toggleAudioCustom(titulo);
}

// Reinicia o áudio do salgado do início
function reiniciarAudioSalgado(id) {
    // cancela qualquer fala e reinicia a fila
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    estadoAudio.tocando = false;
    estadoAudio.parado = false;
    estadoAudio.indiceAtual = 0;
    estadoAudio.filaFala = [];
    // iniciar novamente
    lerReceitaSalgado(id);
    const btn = document.getElementById(`btnOuvirSalgado-${id}`);
    if (btn) btn.textContent = '⏸ Pausar';
}

// ==================== VOLTAR AO TOPO ====================
function voltarAoTopo() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Descer ao final da página
function descerAoFinal() {
    window.scrollTo({
        top: document.documentElement.scrollHeight,
        behavior: 'smooth'
    });
}

// ==================== MOSTRAR BOTÕES FLUTUANTES (quando rolar) ====================
window.addEventListener('scroll', function() {
    const btnVoltarTopo = document.getElementById('btnVoltarTopo');
    const btnDescerFinal = document.getElementById('btnDescerFinal');
    const docHeight = document.documentElement.scrollHeight;
    const windowHeight = window.innerHeight;
    const scrollPos = window.scrollY;
    
    // Mostrar botão voltar ao topo quando rolar mais de 400px
    if (btnVoltarTopo) {
        if (scrollPos > 400) {
            btnVoltarTopo.style.display = 'block';
        } else {
            btnVoltarTopo.style.display = 'none';
        }
    }
    
    // Mostrar botão descer ao final quando não estiver no final (deixar margem de 200px)
    if (btnDescerFinal) {
        if (scrollPos < docHeight - windowHeight - 200) {
            btnDescerFinal.style.display = 'block';
        } else {
            btnDescerFinal.style.display = 'none';
        }
    }
});

// ==================== NARRAÇÃO ESTRUTURADA ====================
function prepararFila(textos) {
    estadoAudio.filaFala = textos;
    estadoAudio.indiceAtual = 0;
}

function falarProximo() {
    if (estadoAudio.indiceAtual < estadoAudio.filaFala.length) {
        // evitar falar duplicado se já está falando
        if ('speechSynthesis' in window && speechSynthesis.speaking && !speechSynthesis.paused) return;

        const texto = estadoAudio.filaFala[estadoAudio.indiceAtual];
        
        if ('speechSynthesis' in window) {
                const utterance = new SpeechSynthesisUtterance(texto);
            utterance.lang = 'pt-BR';
            utterance.rate = 1;
            utterance.pitch = 1;
            utterance.volume = 1;
            // aplicar voz conforme preferência de gênero ou voz previamente selecionada
                // refresh available voices
                const voicesNow = speechSynthesis.getVoices() || [];
                estadoAudio.availableVoices = voicesNow;

                // Função auxiliar para validar se uma voz é válida
                function validarVoz(voz) {
                    if (!voz) return false;
                    if (typeof voz !== 'object' || !voz.name) return false;
                    return voicesNow.some(v => v.name === voz.name && v.lang === voz.lang);
                }

                try {
                    // Primeiro: tentar voiceSelected cacheada
                    if (estadoAudio.voiceSelected && validarVoz(estadoAudio.voiceSelected)) {
                        utterance.voice = estadoAudio.voiceSelected;
                    }

                    // Se não, procurar por match no nome (pode ter sido descartada)
                    if (!utterance.voice && estadoAudio.voiceSelected && estadoAudio.voiceSelected.name) {
                        const match = voicesNow.find(v => v.name === estadoAudio.voiceSelected.name);
                        if (match) {
                            utterance.voice = match;
                            estadoAudio.voiceSelected = match; // atualizar cache
                        }
                    }

                    // Se ainda não tem voz, selecionar por gênero
                    if (!utterance.voice) {
                        const prefs = JSON.parse(localStorage.getItem('preferencesAcessibilidade') || '{}');
                        const prefGenero = estadoAudio.genero || prefs.avatarHome || 'female';
                        const voz = getVoiceForGenero(prefGenero);
                        if (voz && voicesNow.find(v => v.name === voz.name)) {
                            utterance.voice = voz;
                            estadoAudio.voiceSelected = voz;
                        }
                    }

                    // Fallback: primeira voz disponível
                    if (!utterance.voice && voicesNow.length > 0) {
                        utterance.voice = voicesNow[0];
                        estadoAudio.voiceSelected = voicesNow[0];
                        console.warn('Usando fallback de voz:', voicesNow[0].name);
                    }
                } catch (e) {
                    console.error('❌ Erro crítico ao selecionar voz:', e);
                    estadoAudio.errosConsecutivos++;
                }

                // log para diagnóstico (importante para restaurar som)
                console.debug('Iniciando fala:', { texto, voice: utterance.voice ? { name: utterance.voice.name, lang: utterance.voice.lang } : null });

            estadoAudio.utteranceAtual = utterance;
            
            utterance.onstart = function() {
                try {
                    estadoAudio.lastActivityTime = Date.now();
                    estadoAudio.errosConsecutivos = 0;
                    sincronizarGestoComFala(texto);
                    console.debug('✓ Iniciando utterance:', { texto: texto.substring(0, 50), voice: utterance.voice?.name });
                } catch (e) {
                    console.error('❌ Erro em utterance.onstart:', e);
                    estadoAudio.errosConsecutivos++;
                }
            };
            
            utterance.onend = function() {
                try {
                    estadoAudio.lastActivityTime = Date.now();
                    estadoAudio.errosConsecutivos = 0;
                    console.debug('✓ Utterance finalizada:', { indice: estadoAudio.indiceAtual, total: estadoAudio.filaFala.length });
                    estadoAudio.indiceAtual++;
                    
                    if (estadoAudio.indiceAtual < estadoAudio.filaFala.length) {
                        // Pequena pausa entre frases
                        setTimeout(() => {
                            falarProximo();
                        }, 350);
                    } else {
                        finalizarAudio();
                    }
                } catch (e) {
                    console.error('❌ Erro em utterance.onend:', e);
                    estadoAudio.errosConsecutivos++;
                    finalizarAudio();
                }
            };
            
            utterance.onerror = function(event) {
                try {
                    console.error('❌ Erro na utterance:', { error: event.error, indice: estadoAudio.indiceAtual });
                    estadoAudio.errosConsecutivos++;
                    estadoAudio.ultimoErroUtterance = event.error;
                    
                    // Se temos muitos erros, parar de tentar
                    if (estadoAudio.errosConsecutivos >= 3) {
                        console.error('❌ Muitos erros seguidos. Parando áudio.');
                        finalizarAudio();
                        return;
                    }
                    
                    estadoAudio.indiceAtual++;
                    // tentar seguir para o próximo trecho
                    setTimeout(() => falarProximo(), 200);
                } catch (e) {
                    console.error('❌ Erro em utterance.onerror:', e);
                    finalizarAudio();
                }
            };
            
            estadoAudio.tocando = true;
            estadoAudio.parado = false;
            atualizarBotaoAudio();
            atualizarBotaosAudioHome();
            animarAvatar();
            // atualizar botão do contexto (ex.: salgado)
            if (estadoAudio.context && estadoAudio.context.tipo === 'salgado') {
                const bid = `btnOuvirSalgado-${estadoAudio.context.id}`;
                const b = document.getElementById(bid);
                if (b) b.textContent = '⏸ Pausar';
            }
            speechSynthesis.speak(utterance);
        }
    } else {
        // nada para falar
        finalizarAudio();
    }
}

function finalizarAudio() {
    estadoAudio.tocando = false;
    estadoAudio.parado = false;
    estadoAudio.filaFala = [];
    estadoAudio.indiceAtual = 0;
    estadoAudio.context = null;
    estadoAudio.utteranceAtual = null;
    atualizarBotaoAudio();
    atualizarBotaosAudioHome();
    pararAnimacaoAvatar();
    // garantir que não fique nenhuma fala pendente
    try { if ('speechSynthesis' in window) speechSynthesis.cancel(); } catch(e) { }
    // resetar botão do salgado caso exista
    // procuramos qualquer botão btnOuvirSalgado-* e o restauramos
    const matches = document.querySelectorAll('[id^="btnOuvirSalgado-"]');
    if (matches && matches.length) {
        matches.forEach(b => { if (b) b.textContent = '🔊 Ouvir Receita'; });
    }
    // restaurar também botões de receitas personalizadas
    const matchesCustom = document.querySelectorAll('[id^="btnOuvirCustom-"]');
    if (matchesCustom && matchesCustom.length) {
        matchesCustom.forEach(b => { if (b) b.textContent = '🔊 Ouvir Receita'; });
    }
}

// Heurística para selecionar uma voz do speechSynthesis com base no gênero preferido
function getVoiceForGenero(genero) {
    if (!('speechSynthesis' in window)) return null;
    let voices = speechSynthesis.getVoices();
    // se ainda não carregou vozes, retorna null (o browser preencherá em onvoiceschanged)
    if (!voices || voices.length === 0) return null;

    // prioriza vozes pt-*
    const vocesPt = voices.filter(v => v.lang && v.lang.toLowerCase().startsWith('pt'));
    // padrões de nomes comuns (melhora probabilidade de mapear gênero)
    const femininoRegex = /female|feminino|luciana|isabela|maria|fernanda|sophia|ana|juliana|paula/i;
    const masculinoRegex = /male|masculino|jo[aã]o|gabriel|carlos|ricardo|pedro|daniel|paulo|eduardo/i;

    const pool = vocesPt.length ? vocesPt.concat(voices) : voices;

    if (genero === 'female' || (typeof genero === 'string' && genero.toLowerCase().includes('female'))) {
        let candidato = pool.find(v => femininoRegex.test(v.name));
        if (candidato) return candidato;
        // tentar por descrição/lang
        candidato = pool.find(v => /female|feminino/i.test(v.name + ' ' + (v.lang || '')));
        if (candidato) return candidato;
    }

    if (genero === 'male' || (typeof genero === 'string' && genero.toLowerCase().includes('male'))) {
        let candidato = pool.find(v => masculinoRegex.test(v.name));
        if (candidato) return candidato;
        candidato = pool.find(v => /male|masculino/i.test(v.name + ' ' + (v.lang || '')));
        if (candidato) return candidato;
    }

    // fallback: preferir pt-BR, depois qualquer pt, depois a primeira disponível
    const ptbr = pool.find(v => /pt[-_]?br/i.test(v.lang || ''));
    if (ptbr) return ptbr;
    if (vocesPt.length) return vocesPt[0];
    return voices[0] || null;
}

// Configura e registra vozes disponíveis do speechSynthesis
function setupVoices() {
    if (!('speechSynthesis' in window)) return;

    const carregar = () => {
        const voices = speechSynthesis.getVoices() || [];
        estadoAudio.availableVoices = voices;
        console.log('Voices disponíveis (speechSynthesis):', voices.map(v => ({ name: v.name, lang: v.lang })));

        // tentar selecionar uma voz baseada na preferência salva ou no gênero atual
        try {
            const prefs = JSON.parse(localStorage.getItem('preferencesAcessibilidade') || '{}');
            const prefGenero = estadoAudio.genero || prefs.avatarHome || null;
            const selecionada = getVoiceForGenero(prefGenero);
            if (selecionada) {
                estadoAudio.voiceSelected = selecionada;
                console.log('Voz selecionada automaticamente:', selecionada.name, selecionada.lang);
            } else if (voices.length) {
                // fallback para primeira voz pt-BR ou primeira voz disponível
                const fallback = voices.find(v => /pt[-_]?br/i.test(v.lang)) || voices[0];
                estadoAudio.voiceSelected = fallback;
                console.log('Voz fallback selecionada:', fallback.name, fallback.lang);
            }
        } catch (e) {
            // silencioso
        }
    };

    // executar imediatamente (pode retornar vazio se ainda não carregou), e também quando onvoiceschanged disparar
    carregar();
    speechSynthesis.onvoiceschanged = carregar;
}

function pararAudio() {
    if (!('speechSynthesis' in window)) return;
    
    speechSynthesis.pause();
    estadoAudio.tocando = false;
    estadoAudio.parado = true;
    atualizarBotaoAudio();
    atualizarBotaosAudioHome();
    pararAnimacaoAvatar();
    atualizarBotoesContextuais();
}

function atualizarBotoesContextuais() {
    if (!estadoAudio.context) return;
    if (estadoAudio.context.tipo === 'salgado') {
        const bid = `btnOuvirSalgado-${estadoAudio.context.id}`;
        const b = document.getElementById(bid);
        if (b) b.textContent = estadoAudio.tocando ? '⏸ Pausar' : '▶ Retomar';
    }
    if (estadoAudio.context.tipo === 'custom') {
        const bid = `btnOuvirCustom-${escape(estadoAudio.context.id)}`;
        const b = document.getElementById(bid);
        if (b) b.textContent = estadoAudio.tocando ? '⏸ Pausar' : '▶ Retomar';
    }
}

function retomar() {
    if (!('speechSynthesis' in window)) return;
    
    if (speechSynthesis.paused) {
        speechSynthesis.resume();
        estadoAudio.parado = false;
        estadoAudio.tocando = true;
        atualizarBotaoAudio();
        atualizarBotaosAudioHome();
        animarAvatar();
        atualizarBotoesContextuais();
        return;
    }
    
    // Fallback: se não estava pausado, continua falarProximo
    if (estadoAudio.filaFala.length > 0 && !estadoAudio.tocando) {
        estadoAudio.parado = false;
        falarProximo();
    }
}

function pararAudioCompletar() {
    if ('speechSynthesis' in window) {
        speechSynthesis.cancel();
    }
    estadoAudio.tocando = false;
    estadoAudio.parado = false;
    estadoAudio.indiceAtual = 0;
    estadoAudio.filaFala = [];
    estadoAudio.utteranceAtual = null;
    atualizarBotaoAudio();
    atualizarBotaosAudioHome();
    pararAnimacaoAvatar();
}

function atualizarBotaoAudio() {
    const botao = document.getElementById('btnOuvir');
    const botaoParar = document.getElementById('btnPararAudio');
    if (!botao) return;
    
    if (estadoAudio.tocando) {
        // Áudio tocando: mostrar botão de pausar
        botao.textContent = '⏸ Pausar';
        botao.classList.add('audio-tocando');
        botao.onclick = pararAudio;
        if (botaoParar) botaoParar.style.display = 'inline-block';
    } else if (estadoAudio.parado) {
        // Áudio pausado: mostrar botão de retomar
        botao.textContent = '▶ Retomar';
        botao.classList.add('audio-tocando');
        botao.onclick = retomar;
        if (botaoParar) botaoParar.style.display = 'inline-block';
    } else {
        // Áudio não iniciado: mostrar botão de ouvir
        botao.textContent = '🔊 Ouvir';
        botao.classList.remove('audio-tocando');
        botao.onclick = toggleAudio;
        if (botaoParar) botaoParar.style.display = 'none';
    }
}

// ==================== ANIMAÇÃO DO AVATAR ====================
function animarAvatar() {
    const avatar = document.getElementById('avatarDisplay') || document.getElementById('avatarHome');
    if (avatar) avatar.classList.add('animando');
}

function pararAnimacaoAvatar() {
    const avatar = document.getElementById('avatarDisplay') || document.getElementById('avatarHome');
    if (avatar) avatar.classList.remove('animando');
}

// ==================== NARRAÇÃO DA HOME ====================
function iniciarNarrativaHome() {
    const botaoNarrar = document.getElementById('btnNarrarHome');
    const botaoParar = document.getElementById('btnPararAudioHome');
    if (!botaoNarrar) return;
    
    botaoNarrar.onclick = function() {
        if (estadoAudio.tocando) {
            pararAudio();
        } else if (estadoAudio.parado) {
            retomar();
        } else {
            iniciarNarracao();
        }
        atualizarBotaosAudioHome();
    };
    
    if (botaoParar) {
        botaoParar.onclick = pararAudioCompletar;
    }
}

function atualizarBotaosAudioHome() {
    const botaoNarrar = document.getElementById('btnNarrarHome');
    const botaoParar = document.getElementById('btnPararAudioHome');
    
    if (!botaoNarrar) return;
    
    if (estadoAudio.tocando) {
        botaoNarrar.textContent = '⏸ Pausar';
        if (botaoParar) botaoParar.style.display = 'inline-block';
    } else if (estadoAudio.parado) {
        botaoNarrar.textContent = '▶ Retomar';
        if (botaoParar) botaoParar.style.display = 'inline-block';
    } else {
        botaoNarrar.textContent = '🔊 Ouvir Apresentação';
        if (botaoParar) botaoParar.style.display = 'none';
    }
}

function iniciarNarracao() {
    const fila = [
        'Bem-vindo ao site de Receitas Acessíveis!',
        'Aqui você encontra receitas deliciosas narradas e com avatares interativos.',
        'Temos receitas doces como Pudim, Torta de Limão, Mousse de Maracujá, Bolo de Chocolate, Brigadeiro e Pavê.',
        'Na seção de salgados, você encontra Salgados Diversos, Lasanha, Strogonoff, Pão de Queijo, Panqueca, Escondidinho e Torta Salgada.',
        'Você pode buscar qualquer receita usando a barra de busca.',
        'Clique em Aumentar Fonte para melhorar a legibilidade.',
        'Use o Modo Alto Contraste para facilitar a visualização.',
        'Ative o Modo Disléxico para uma fonte mais apropriada.',
        'Adicione suas próprias receitas e nós as tornaremos acessíveis!',
        'Clique em qualquer receita para ver os detalhes completos, ingredientes e modo de preparo.',
        'Cada receita tem um avatar para melhor compreensão.',
        'Aproveite e bom cozinhando!'
    ];
    
    prepararFila(fila);
    falarProximo();
    atualizarBotaosAudioHome();
}

// ==================== LER RECEITA NA PÁGINA INDIVIDUAL ====================
function toggleAudio() {
    if (estadoAudio.tocando) {
        pararAudio();
    } else if (estadoAudio.parado) {
        retomar();
    } else {
        lerReceitaCompleta();
    }
}

function lerReceitaCompleta() {
    const titulo = document.getElementById('tituloReceita')?.textContent || '';
    const ingredientes = Array.from(document.querySelectorAll('#ingredientes li'))
        .map(li => li.textContent);
    const modoPreparo = Array.from(document.querySelectorAll('#modoPreparo li'))
        .map(li => li.textContent);
    
    // Criar fila de narração estruturada
    let fila = [`Receita de ${titulo}.`];
    
    fila.push('Ingredientes:');
    ingredientes.forEach((ing, index) => {
        fila.push(`Ingrediente ${index + 1}: ${ing}`);
    });
    
    fila.push('Modo de Preparo:');
    modoPreparo.forEach((passo, index) => {
        fila.push(`Passo ${index + 1}: ${passo}`);
    });
    
    fila.push('Fim da receita. Aproveite!');
    
    // marcar contexto como página de receita (para controle de botões na página)
    estadoAudio.context = { tipo: 'pagina', id: titulo || 'pagina' };
    prepararFila(fila);
    falarProximo();
}

// ==================== TROCAR AVATAR ====================
function trocarAvatar() {
    const selectAvatar = document.getElementById('selectAvatar');
    if (!selectAvatar) return;
    
    const avatarSelecionado = selectAvatar.value;
    const avatarDisplay = document.getElementById('avatarDisplay');
    
    if (avatarDisplay) {
        avatarDisplay.textContent = avatares[avatarSelecionado].emoji;
        avatarDisplay.style.fontSize = '60px';
        avatarDisplay.style.display = 'flex';
        avatarDisplay.style.alignItems = 'center';
        avatarDisplay.style.justifyContent = 'center';
    }
    
    estadoAudio.avatarAtual = avatarSelecionado;
}



// ==================== AUMENTAR FONTE ====================
function aumentarFonte() {
    const root = document.documentElement;
    const tamanhoAtual = parseFloat(getComputedStyle(root).getPropertyValue('--font-size-base'));
    
    if (tamanhoAtual < 32) {
        let novoTamanho = tamanhoAtual + 2;
        root.style.setProperty('--font-size-base', novoTamanho + 'px');
    }
    
    salvarPreferencias();
}

// ==================== DIMINUIR FONTE ====================
function diminuirFonte() {
    const root = document.documentElement;
    const tamanhoAtual = parseFloat(getComputedStyle(root).getPropertyValue('--font-size-base'));
    
    if (tamanhoAtual > 12) {
        let novoTamanho = tamanhoAtual - 2;
        root.style.setProperty('--font-size-base', novoTamanho + 'px');
    }
    
    salvarPreferencias();
}

// ==================== ALTO CONTRASTE ====================
function alternarContraste() {
    const body = document.body;
    body.classList.toggle('alto-contraste');
    
    const botao = document.getElementById('btnContraste');
    if (body.classList.contains('alto-contraste')) {
        botao.textContent = '✓ Alto Contraste';
    } else {
        botao.textContent = 'Alto Contraste';
    }
    
    salvarPreferencias();
}

// ==================== MODO DISLÉXICO ====================
function alternarDislexia() {
    const body = document.body;
    body.classList.toggle('modo-dislexia');
    
    const botao = document.getElementById('btnDislexia');
    if (body.classList.contains('modo-dislexia')) {
        botao.textContent = '✓ Modo Disléxico';
        if (!document.querySelector('link[href*="OpenDyslexic"]')) {
            const link = document.createElement('link');
            link.href = 'https://fonts.googleapis.com/css2?family=OpenDyslexic&display=swap';
            link.rel = 'stylesheet';
            document.head.appendChild(link);
        }
    } else {
        botao.textContent = 'Modo Disléxico';
    }
    
    salvarPreferencias();
}

// ==================== BUSCAR RECEITA ====================
function buscarReceita() {
    const termoBusca = document.getElementById('inputBusca').value.toLowerCase();
    
    if (termoBusca === '') {
        alert('Digite um termo para buscar!');
        return;
    }
    
    const cards = document.querySelectorAll('.card-receita');
    let encontrou = false;
    
    cards.forEach(card => {
        const titulo = card.querySelector('h3')?.textContent.toLowerCase() || 
                      card.querySelector('h2')?.textContent.toLowerCase() || '';
        const descricao = card.querySelector('p')?.textContent.toLowerCase() || '';
        
        // excluir Pão de Queijo da pesquisa
        if (titulo.includes('pão de queijo')) {
            card.style.display = 'none';
            return;
        }

        if (titulo.includes(termoBusca) || descricao.includes(termoBusca)) {
            card.style.display = 'block';
            encontrou = true;
        } else {
            card.style.display = 'none';
        }
    });
    
    if (!encontrou) {
        alert('Nenhuma receita encontrada com: ' + termoBusca);
    }
    // Mostrar botão voltar para iniciar
    const btnVoltar = document.getElementById('btnVoltarInicio');
    if (btnVoltar) btnVoltar.style.display = 'inline-block';
    // esconder sugestões
    const sugest = document.getElementById('sugestoesBusca');
    if (sugest) sugest.style.display = 'none';

    // se encontrou, focar/centralizar o primeiro card correspondente
    if (encontrou) {
        // remover foco anterior
        document.querySelectorAll('.card-receita').forEach(card => card.classList.remove('card-single-focused'));
        const primeiro = Array.from(document.querySelectorAll('.card-receita')).find(c => c.style.display !== 'none');
        if (primeiro) {
            primeiro.classList.add('card-single-focused');
            primeiro.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }
}

// Voltar para a visualização inicial (limpar busca e mostrar todas as receitas)
function voltarInicio() {
    const input = document.getElementById('inputBusca');
    if (input) input.value = '';
    document.querySelectorAll('.card-receita').forEach(card => {
        card.style.display = 'block';
        card.classList.remove('card-single-focused');
    });
    const btnVoltar = document.getElementById('btnVoltarInicio');
    if (btnVoltar) btnVoltar.style.display = 'none';
    const sugest = document.getElementById('sugestoesBusca');
    if (sugest) sugest.style.display = 'none';
    indiceSugestaoAtiva = -1;
}

// Mostrar sugestões enquanto digita
function mostrarSugestoes(termo) {
    const container = document.getElementById('sugestoesBusca');
    if (!container) return;
    const texto = termo.trim().toLowerCase();
    if (!texto) {
        container.style.display = 'none';
        container.innerHTML = '';
        indiceSugestaoAtiva = -1;
        return;
    }

    // coletar titulos das receitas e receitas salvas
    const titulos = [];
    for (const id in receitas) {
        // remover Pão de Queijo da pesquisa/sugestões
        const ttitle = receitas[id].titulo || '';
        if (ttitle.toLowerCase().includes('pão de queijo')) continue;
        if (ttitle.toLowerCase().includes(texto)) titulos.push(ttitle);
    }

    const receitasSalvas = JSON.parse(localStorage.getItem('receitasCustom')) || {};
    for (const t in receitasSalvas) {
        if (t.toLowerCase().includes(texto) && !titulos.includes(t) && !t.toLowerCase().includes('pão de queijo')) titulos.push(t);
    }

    if (titulos.length === 0) {
        container.style.display = 'none';
        container.innerHTML = '';
        return;
    }

    // construir lista com suporte a seleção via teclado
    container.innerHTML = '';
    const ul = document.createElement('ul');
    ul.style.listStyle = 'none';
    ul.style.margin = '0';
    ul.style.padding = '6px';

    titulos.slice(0, 10).forEach((t, idx) => {
        const li = document.createElement('li');
        li.setAttribute('data-index', idx);
        li.style.padding = '8px 6px';
        li.style.cursor = 'pointer';
        li.style.borderBottom = '1px solid #eee';
        li.textContent = t;
        li.onclick = () => selecionarSugestao(t);
        li.onmouseover = () => setSugestaoAtiva(idx);
        ul.appendChild(li);
    });

    container.appendChild(ul);
    container.style.display = 'block';
    // resetar índice ativo
    indiceSugestaoAtiva = -1;
}

// define visualmente a sugestão ativa
function setSugestaoAtiva(idx) {
    const container = document.getElementById('sugestoesBusca');
    if (!container) return;
    const lis = container.querySelectorAll('li');
    lis.forEach(li => li.classList.remove('active'));
    if (idx >= 0 && lis[idx]) {
        lis[idx].classList.add('active');
        indiceSugestaoAtiva = idx;
    } else {
        indiceSugestaoAtiva = -1;
    }
}

// Quando o usuário clica em uma sugestão
function selecionarSugestao(titulo) {
    // fechar sugestões
    const container = document.getElementById('sugestoesBusca');
    if (container) container.style.display = 'none';
    const input = document.getElementById('inputBusca');
    if (input) input.value = titulo;

    // procurar cards que correspondam ao título
    const cards = document.querySelectorAll('.card-receita');
    let achouCard = false;
    cards.forEach(card => {
        const h3 = card.querySelector('h3')?.textContent || card.querySelector('h2')?.textContent || '';
        if (h3.trim().toLowerCase() === titulo.trim().toLowerCase() || h3.toLowerCase().includes(titulo.trim().toLowerCase())) {
            card.style.display = 'block';
            achouCard = true;
        } else {
            card.style.display = 'none';
        }
    });

    // se não achou card (provavelmente receita personalizada), abrir modal personalizado
    const receitasSalvas = JSON.parse(localStorage.getItem('receitasCustom')) || {};
    if (!achouCard && receitasSalvas[titulo]) {
        exibirReceitaPersonalizada(titulo);
    }

    // destacar e centralizar a receita encontrada (visual única)
    document.querySelectorAll('.card-receita').forEach(card => card.classList.remove('card-single-focused'));
    const primeiroMatch = Array.from(cards).find(card => {
        const h3 = card.querySelector('h3')?.textContent || card.querySelector('h2')?.textContent || '';
        return (h3.trim().toLowerCase() === titulo.trim().toLowerCase() || h3.toLowerCase().includes(titulo.trim().toLowerCase()));
    });
    if (primeiroMatch) {
        primeiroMatch.classList.add('card-single-focused');
        // rolar para a receita
        primeiroMatch.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    // mostrar botão voltar
    const btnVoltar = document.getElementById('btnVoltarInicio');
    if (btnVoltar) btnVoltar.style.display = 'inline-block';
}

// ==================== MODAL - ADICIONAR RECEITA ====================
function abrirModalAdicionar() {
    const modal = document.getElementById('modalAdicionar');
    if (modal) modal.style.display = 'flex';
}

function fecharModalAdicionar() {
    const modal = document.getElementById('modalAdicionar');
    if (modal) modal.style.display = 'none';
}

// ==================== TORNAR RECEITA ACESSÍVEL ====================
function tornarReceitaAcessivel() {
    const titulo = document.getElementById('novoTituloReceita').value.trim();
    const descricao = document.getElementById('novaDescricaoReceita').value.trim();
    const imagemUrl = document.getElementById('novoImagemReceita')?.value.trim() || '';
    const ingredientesTexto = document.getElementById('novoIngredientesReceita').value.trim();
    const moDoPreparoTexto = document.getElementById('novoModoPreparo').value.trim();
    const categoria = document.querySelector('input[name="categoria"]:checked').value;
    
    if (!titulo || !descricao || !ingredientesTexto || !moDoPreparoTexto) {
        alert('Por favor, preencha todos os campos: nome, descrição, ingredientes e modo de preparo!');
        return;
    }
    
    // Parsear ingredientes e modo de preparo (cada linha é um item)
    const ingredientes = ingredientesTexto.split('\n').map(i => i.trim()).filter(i => i);
    const modoPreparo = moDoPreparoTexto.split('\n').map(p => p.trim()).filter(p => p);
    
    const receita = {
        ingredientes,
        modoPreparo,
        dicas: []
    };
    
    // Salvar receita personalizada com descrição e imagem
    salvarReceitaCustom(titulo, receita, categoria, imagemUrl, descricao);
    
    // Criar card visível
    const gridId = categoria === 'doce' ? 'gridDoces' : 'gridSalgadas';
    const grid = document.getElementById(gridId);
    
    if (grid) {
        const novoCard = document.createElement('article');
        novoCard.className = 'card-receita card-receita-custom';
        novoCard.setAttribute('data-titulo', titulo);
        novoCard.innerHTML = `
            <div class="badge-custom">✨ Adicionada por você</div>
            <img src="${imagemUrl || 'https://via.placeholder.com/300x200?text=' + encodeURIComponent(titulo)}" 
                 alt="Foto da receita ${titulo}">
            <h3>${titulo}</h3>
            <p>${descricao}</p>
            <div style="display:flex;gap:8px;align-items:center;">
                <button onclick="exibirReceitaPersonalizada('${titulo}')" tabindex="0" class="btn-ver-receita">Ver Receita</button>
                <button onclick="removerReceitaPersonalizada('${titulo}')" tabindex="0" class="btn-remover-receita" title="Remover">🗑️</button>
            </div>
        `;
        grid.appendChild(novoCard);
    }
    
    // Limpar formulário
    document.getElementById('novoTituloReceita').value = '';
    document.getElementById('novaDescricaoReceita').value = '';
    document.getElementById('novoImagemReceita').value = '';
    document.getElementById('novoIngredientesReceita').value = '';
    document.getElementById('novoModoPreparo').value = '';
    fecharModalAdicionar();
    
    alert('✅ Receita adicionada com sucesso!');
}

// ==================== PARSEAR RECEITA ====================
function parseReceitaTexto(texto) {
    const linhas = texto.split('\n').filter(l => l.trim());
    
    const receita = {
        ingredientes: [],
        modoPreparo: [],
        dicas: []
    };
    
    let secaoAtual = null;
    
    linhas.forEach(linha => {
        const linhaLower = linha.toLowerCase();
        
        if (linhaLower.includes('ingrediente')) {
            secaoAtual = 'ingredientes';
        } else if (linhaLower.includes('modo') || linhaLower.includes('preparo')) {
            secaoAtual = 'modoPreparo';
        } else if (linhaLower.includes('dica')) {
            secaoAtual = 'dicas';
        } else if (linha.trim()) {
            if (secaoAtual && receita[secaoAtual] !== undefined) {
                receita[secaoAtual].push(linha.trim());
            }
        }
    });
    
    return receita;
}

// ==================== EXIBIR RECEITA PERSONALIZADA ====================
function exibirReceitaPersonalizada(titulo) {
    const receitasSalvas = JSON.parse(localStorage.getItem('receitasCustom')) || {};
    
    if (!receitasSalvas[titulo]) {
        alert('Receita não encontrada!');
        return;
    }
    
    const dados = receitasSalvas[titulo];
    
    const modal = document.createElement('div');
    modal.className = 'modal-recipe-view';
    modal.innerHTML = `
        <div class="modal-receita-custom">
            <button class="btn-voltar-modal" onclick="this.parentElement.parentElement.remove()" tabindex="0" title="Voltar">← Voltar</button>
            <span class="fechar-modal" onclick="this.parentElement.parentElement.remove()">&times;</span>
            <h1>${titulo}</h1>
            <div class="badge-custom">✨ Receita Personalizada</div>
            ${dados.imagem ? `
            <div class="receita-custom-imagem-container">
                <img src="${dados.imagem}" alt="Imagem ${titulo}" class="receita-custom-imagem">
            </div>
            ` : ''}
            
            <section class="secao-ingredientes">
                <h2>Ingredientes</h2>
                <ul>
                    ${dados.receita.ingredientes.map(i => `<li>${i}</li>`).join('')}
                </ul>
            </section>
            
            <section class="secao-preparo">
                <h2>Modo de Preparo</h2>
                <ol>
                    ${dados.receita.modoPreparo.map(p => `<li>${p}</li>`).join('')}
                </ol>
            </section>
            
            ${dados.receita.dicas.length > 0 ? `
            <section class="secao-dicas">
                <h2>💡 Dicas</h2>
                <ul>
                    ${dados.receita.dicas.map(d => `<li>${d}</li>`).join('')}
                </ul>
            </section>
            ` : ''}
            
            <div class="botoes-receita-modal botoes-custom-modal">
                <button id="btnOuvirCustom-${escape(titulo)}" onclick="toggleAudioCustom('${titulo.replace(/'/g, "\\'") }')" tabindex="0" class="btn-receita-acao btn-ouvir">
                    🔊 Ouvir Receita
                </button>
                <button id="btnReiniciarCustom-${escape(titulo)}" onclick="reiniciarAudioCustom('${titulo.replace(/'/g, "\\'") }')" tabindex="0" class="btn-receita-acao btn-reiniciar" title="Reiniciar áudio">
                    ↺ Reiniciar
                </button>
                <button onclick="voltarAoTopoModal(this.closest('.modal-receita-custom'))" tabindex="0" class="btn-receita-acao btn-inicio" title="Voltar para o início">
                    ← Início
                </button>
                <button onclick="removerReceitaPersonalizada('${titulo}'); this.parentElement.parentElement.parentElement.remove()" tabindex="0" class="btn-receita-acao btn-remover" title="Remover receita">
                    🗑️ Remover
                </button>
                <button onclick="this.parentElement.parentElement.parentElement.remove()" tabindex="0" class="btn-receita-acao btn-fechar">
                    ✕ Fechar
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

// Remove receita personalizada (do localStorage e da DOM)
function removerReceitaPersonalizada(titulo) {
    let receitas = JSON.parse(localStorage.getItem('receitasCustom')) || {};
    if (!receitas[titulo]) {
        console.warn(`⚠️ Receita "${titulo}" não encontrada no localStorage`);
        return;
    }
    delete receitas[titulo];
    localStorage.setItem('receitasCustom', JSON.stringify(receitas));
    console.log(`🗑️ Receita "${titulo}" removida do localStorage`);
    
    // remover cards correspondentes
    document.querySelectorAll('.card-receita-custom').forEach(card => {
        const t = card.getAttribute('data-titulo') || card.querySelector('h3')?.textContent;
        if (t && t.trim().toLowerCase() === titulo.trim().toLowerCase()) {
            card.remove();
            console.log(`✅ Card "${titulo}" removido da DOM`);
        }
    });
}

// Lê/ora a receita a partir do conteúdo do modal (recebe o container .modal-receita-custom)
function lerReceitaFromModal(modalRoot) {
    if (!modalRoot) return;
    const titulo = modalRoot.querySelector('h1')?.textContent || '';
    const ingredientes = Array.from(modalRoot.querySelectorAll('section.secao-ingredientes li')).map(li => li.textContent);
    const modoPreparo = Array.from(modalRoot.querySelectorAll('section.secao-preparo li')).map(li => li.textContent);
    let fila = [`Receita de ${titulo}.`];
    if (ingredientes.length) {
        fila.push('Ingredientes:');
        ingredientes.forEach((ing, i) => fila.push(`Ingrediente ${i+1}: ${ing}`));
    }
    if (modoPreparo.length) {
        fila.push('Modo de Preparo:');
        modoPreparo.forEach((p, i) => fila.push(`Passo ${i+1}: ${p}`));
    }
    fila.push('Fim da receita. Aproveite!');
    // marcar contexto para controle dos botões específicos
    estadoAudio.context = { tipo: 'custom', id: titulo };
    prepararFila(fila);
    falarProximo();
}

// ==================== SALVAR RECEITA ====================
function salvarReceitaCustom(titulo, receita, categoria, imagem, descricao) {
    let receitas = JSON.parse(localStorage.getItem('receitasCustom')) || {};
    receitas[titulo] = { receita, categoria, imagem: imagem || '', descricao: descricao || '' };
    localStorage.setItem('receitasCustom', JSON.stringify(receitas));
    console.log(`💾 Receita "${titulo}" salva no localStorage`);
}

// ==================== CARREGAR RECEITAS SALVAS ====================
function carregarReceitasSalvas() {
    const receitasSalvas = JSON.parse(localStorage.getItem('receitasCustom')) || {};
    
    console.log('📚 Carregando receitas salvas do localStorage...', Object.keys(receitasSalvas).length, 'receitas encontradas');
    
    for (const [titulo, dados] of Object.entries(receitasSalvas)) {
        const gridId = dados.categoria === 'doce' ? 'gridDoces' : 'gridSalgadas';
        const grid = document.getElementById(gridId);
        
        if (grid) {
            // Verificar se card já existe para evitar duplicatas
            const cardExistente = grid.querySelector(`[data-titulo="${titulo}"]`);
            if (cardExistente) {
                console.log(`⚠️ Card já existe para "${titulo}", pulando...`);
                continue;
            }
            
            const novoCard = document.createElement('article');
            novoCard.className = 'card-receita card-receita-custom';
            novoCard.setAttribute('data-titulo', titulo);
            novoCard.innerHTML = `
                <div class="badge-custom">✨ Suas Receitas</div>
                <img src="${dados.imagem || 'https://via.placeholder.com/300x200?text=' + encodeURIComponent(titulo)}" 
                     alt="Foto da receita ${titulo}">
                <h3>${titulo}</h3>
                <p>${dados.descricao || (dados.receita.ingredientes.slice(0, 2).join(', ') + '...')}</p>
                <div style="display:flex;gap:8px;align-items:center;">
                    <button onclick="exibirReceitaPersonalizada('${titulo}')" tabindex="0" class="btn-ver-receita">Ver Receita</button>
                    <button onclick="removerReceitaPersonalizada('${titulo}')" tabindex="0" class="btn-remover-receita" title="Remover">🗑️</button>
                </div>
            `;
            grid.appendChild(novoCard);
            console.log(`✅ Receita "${titulo}" carregada com sucesso`);
        }
    }
}

// ==================== SALVAR PREFERÊNCIAS ====================
function salvarPreferencias() {
    const root = document.documentElement;
    const body = document.body;
    const fontSize = getComputedStyle(root).getPropertyValue('--font-size-base').trim();
    
    const preferencias = {
        fontSize: fontSize,
        altoContraste: body.classList.contains('alto-contraste'),
        modoDislexia: body.classList.contains('modo-dislexia')
    };
    
    localStorage.setItem('preferencesAcessibilidade', JSON.stringify(preferencias));
}

// ==================== CARREGAR PREFERÊNCIAS ====================
function carregarPreferencias() {
    const preferencias = JSON.parse(localStorage.getItem('preferencesAcessibilidade'));
    
    if (preferencias) {
        const root = document.documentElement;
        const body = document.body;
        
        if (preferencias.fontSize) {
            root.style.setProperty('--font-size-base', preferencias.fontSize);
        }
        
        if (preferencias.altoContraste) {
            body.classList.add('alto-contraste');
            const botao = document.getElementById('btnContraste');
            if (botao) botao.textContent = '✓ Alto Contraste';
        }
        
        if (preferencias.modoDislexia) {
            body.classList.add('modo-dislexia');
            const botao = document.getElementById('btnDislexia');
            if (botao) botao.textContent = '✓ Modo Disléxico';
            
            const link = document.createElement('link');
            link.href = 'https://fonts.googleapis.com/css2?family=OpenDyslexic&display=swap';
            link.rel = 'stylesheet';
            document.head.appendChild(link);
        }
        // Restaurar avatar/voz salvo (se houver)
        if (preferencias.avatarHome) {
            const select = document.getElementById('selectAvatarHome');
            if (select) select.value = preferencias.avatarHome;
            const avatarHome = document.getElementById('avatarHome');
            if (avatarHome) {
                avatarHome.textContent = preferencias.avatarHome === 'male' ? '👨' : '👩';
            }
            estadoAudio.genero = preferencias.avatarHome;
        }
    }
}

// ==================== CARREGAR RECEITA DA URL ====================
function carregarReceitaDaURL() {

    const params = new URLSearchParams(window.location.search);
    const idReceita = params.get('id');

    if (idReceita && receitas[idReceita]) {

        const receita = receitas[idReceita];

        // Título
        document.getElementById('tituloReceita').textContent = receita.titulo;

        // Imagem
        const imagem = document.getElementById('imagemReceita');

        if (receita.imagem) {
            imagem.src = receita.imagem;
        }

        imagem.alt = `Foto da receita ${receita.titulo}`;

        // Ingredientes
        const ingredientesList = document.getElementById('ingredientes');

        ingredientesList.innerHTML = receita.ingredientes
            .map(ing => `<li>${ing}</li>`)
            .join('');

        // Modo de preparo
        const preparoList = document.getElementById('modoPreparo');

        preparoList.innerHTML = receita.modoPreparo
            .map(passo => `<li>${passo}</li>`)
            .join('');

    } else {

        console.log("Receita não encontrada");

    }
}

// Executar ao carregar página
document.addEventListener('DOMContentLoaded', carregarReceitaDaURL);

// (listener para botão específico da página de receita removido por preferência do usuário)





// ==================== NAVEGAÇÃO POR TECLADO ====================
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        const inputBusca = document.getElementById('inputBusca');
        if (inputBusca) {
            inputBusca.value = '';
            document.querySelectorAll('.card-receita').forEach(card => {
                card.style.display = 'block';
            });
        }
        fecharModalAdicionar();
        pararAudio();
    }
    
    if (event.key === 'Enter' && event.target.id === 'inputBusca') {
        const container = document.getElementById('sugestoesBusca');
        const temSugest = container && container.style.display !== 'none' && container.querySelectorAll('li').length > 0;
        if (!temSugest) buscarReceita();
    }
});

// ==================== MUDAR AVATAR HOME ====================
function mudarAvatarHome() {
    const selectAvatarHome = document.getElementById('selectAvatarHome');
    if (!selectAvatarHome) return;
    
    const avatarSelecionado = selectAvatarHome.value; // 'female' ou 'male'
    const avatarHome = document.getElementById('avatarHome');
    if (avatarHome) {
        if (avatarSelecionado === 'female') avatarHome.textContent = '👩';
        else if (avatarSelecionado === 'male') avatarHome.textContent = '👨';
    }

    // salvar preferência e informar o gerador de voz
    let prefs = JSON.parse(localStorage.getItem('preferencesAcessibilidade')) || {};
    prefs.avatarHome = avatarSelecionado;
    localStorage.setItem('preferencesAcessibilidade', JSON.stringify(prefs));
    // guarda gênero para seleção de voz
    estadoAudio.genero = avatarSelecionado;
    // tentar selecionar voz imediatamente quando o usuário troca o avatar
    try {
        const voz = getVoiceForGenero(avatarSelecionado);
        if (voz) {
            estadoAudio.voiceSelected = voz;
            console.log('Voz selecionada ao trocar avatar:', voz.name, voz.lang);
        }
    } catch (e) { /* silencioso */ }
}

// ==================== SISTEMA DE TRADUÇÃO PARA LIBRAS ====================

/**
 * Drag and Drop para Zona de Receita
 */
function handleDragOver(event) {
    event.preventDefault();
    event.stopPropagation();
    document.getElementById('zonaDrop').classList.add('drag-over');
}

function handleDragLeave(event) {
    event.preventDefault();
    event.stopPropagation();
    document.getElementById('zonaDrop').classList.remove('drag-over');
}

function handleDrop(event) {
    event.preventDefault();
    event.stopPropagation();
    document.getElementById('zonaDrop').classList.remove('drag-over');
    
    const files = event.dataTransfer.files;
    if (files.length > 0) {
        handleFileUpload({ target: { files: files } });
    }
}

/**
 * Upload/Leitura de Arquivo
 */
function handleFileUpload(event) {
    const files = event.target.files;
    if (files.length === 0) return;
    
    const file = files[0];
    const reader = new FileReader();
    
    reader.onload = function(e) {
        document.getElementById('textareaReceita').value = e.target.result;
    };
    
    reader.readAsText(file);
}

// ==================== SISTEMA VLIBRAS - DUAS MÃOS INTERATIVAS ====================

const gestosVLibras = {
    bemvindo: { tipo: 'abrir', descricao: '👋 Bem-vindo' },
    receita: { tipo: 'girar', descricao: '📖 Receita' },
    ingrediente: { tipo: 'abrir', descricao: '🥄 Ingrediente' },
    preparacao: { tipo: 'girar', descricao: '👨‍🍳 Modo de Preparo' },
    assar: { tipo: 'subir', descricao: '🔥 Assar/Cozinhar' },
    concluido: { tipo: 'descer', descricao: '✅ Pronto/Concluído' },
    misturar: { tipo: 'girar', descricao: '🌀 Misturar' },
    procurar: { tipo: 'abrir', descricao: '🔍 Procurar' },
    adicionar: { tipo: 'subir', descricao: '➕ Adicionar' },
    palmas: { tipo: 'fechar', descricao: '👏 Comemorar' }
};

let estadoGestoVLibras = {
    ultimoGesto: null,
    animandoAtualmente: false
};

/**
 * Executa um gesto aleatório nas mãos VLibras
 */
function executarGestoAleatorioVLibras() {
    if (estadoGestoVLibras.animandoAtualmente) return;

    const nomes = Object.keys(gestosVLibras);
    const nomeGesto = nomes[Math.floor(Math.random() * nomes.length)];
    executarGestoVLibras(nomeGesto);
}

/**
 * Executa um gesto específico nas mãos VLibras
 * @param {string} nomeGesto - Nome do gesto (ex: 'receita', 'ingrediente')
 */
function executarGestoVLibras(nomeGesto) {
    if (!gestosVLibras[nomeGesto]) return;

    const config = gestosVLibras[nomeGesto];
    const maoEsq = document.getElementById('vlibrasHandLeft');
    const maoDir = document.getElementById('vlibrasHandRight');
    const avatar = document.getElementById('vlibrasAvatar');

    // Bloqueia execução simultânea
    estadoGestoVLibras.animandoAtualmente = true;
    estadoGestoVLibras.ultimoGesto = nomeGesto;

    // Adiciona classes de animação
    maoEsq.classList.add(`gesto-${config.tipo}`);
    maoDir.classList.add(`gesto-${config.tipo}`);
    avatar.style.animation = 'pulsarVLibras 0.6s ease-out';

    // Atualiza informações do gesto
    document.getElementById('vlibrasNomeGesto').textContent = nomeGesto.charAt(0).toUpperCase() + nomeGesto.slice(1);
    document.getElementById('vlibrasDescricaoGesto').textContent = config.descricao;

    // Remove animação após conclusão
    setTimeout(() => {
        maoEsq.classList.remove(`gesto-${config.tipo}`);
        maoDir.classList.remove(`gesto-${config.tipo}`);
        avatar.style.animation = '';
        estadoGestoVLibras.animandoAtualmente = false;
    }, 600);
}

/**
 * Sincroniza gestos VLibras com a narração/fala
 * @param {string} texto - Texto a ser analisado para identificar gesto
 */
function sincronizarGestoVLibras(texto) {
    const textoLower = texto.toLowerCase();

    // Mapeia palavras-chave para gestos
    const mapeamentoGestos = {
        'receita|prato|preparo|fazer': 'receita',
        'ingrediente|misture|açúcar|farinha|ovo|leite': 'ingrediente',
        'preparo|modo|passo|primeiro|segundo|terceiro': 'preparacao',
        'assa|forno|quente|cozinha|cozinhar|fogo': 'assar',
        'pronto|concluído|finaliz|terminou|feito': 'concluido',
        'mistur|mexe|agite': 'misturar',
        'procur|busca|encontra': 'procurar',
        'adiciona|coloca|coloque|acrescenta': 'adicionar',
        'parabéns|uau|legal|ótimo|comemora': 'palmas'
    };

    for (const [palavras, gesto] of Object.entries(mapeamentoGestos)) {
        const regex = new RegExp(`\\b(${palavras})\\b`, 'i');
        if (regex.test(textoLower)) {
            executarGestoVLibras(gesto);
            return;
        }
    }
}

/**
 * Integração com sistema de narração para sincronizar gestos
 * Esta função é chamada quando inicia a narração
 */
function iniciarNarraoComGestosVLibras() {
    // Se avatar7 (Libras) está selecionado, ativa os gestos
    const avatarSelecionado = document.getElementById('selectAvatarHome').value;
    if (avatarSelecionado === 'avatar7') {
        // Executa gesto de boas-vindas
        executarGestoVLibras('bemvindo');
    }
}

// ==================== SUPORTE A TECLADO E ACESSIBILIDADE ====================

document.addEventListener('DOMContentLoaded', () => {
    const vlibrasHands = document.querySelector('.vlibras-hands');
    if (vlibrasHands) {
        vlibrasHands.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                executarGestoAleatorioVLibras();
            }
        });
    }
    // carregar receitas salvas do localStorage para a home
    carregarReceitasSalvas();
    // carregar preferências (inclui avatar/voz)
    try { carregarPreferencias(); } catch(e) { }
    try { setupVoices(); } catch(e) { }

    // configurar eventos da busca para sugestões
    const inputBusca = document.getElementById('inputBusca');
    if (inputBusca) {
        inputBusca.addEventListener('input', (e) => {
            mostrarSugestoes(e.target.value);
        });

        // ajustar posição do container de sugestões quando focado
        inputBusca.addEventListener('focus', (e) => {
            const sugest = document.getElementById('sugestoesBusca');
            if (sugest && inputBusca.value.trim()) mostrarSugestoes(inputBusca.value);
        });
        
        // navegação por teclado nas sugestões
        inputBusca.addEventListener('keydown', (e) => {
            const container = document.getElementById('sugestoesBusca');
            const lis = container ? Array.from(container.querySelectorAll('li')) : [];
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                e.stopPropagation();
                if (lis.length === 0) return;
                let next = indiceSugestaoAtiva + 1;
                if (next >= lis.length) next = 0;
                setSugestaoAtiva(next);
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                e.stopPropagation();
                if (lis.length === 0) return;
                let prev = indiceSugestaoAtiva - 1;
                if (prev < 0) prev = lis.length - 1;
                setSugestaoAtiva(prev);
            } else if (e.key === 'Enter') {
                // se houver sugestão ativa, seleciona-a; se houver lista, seleciona a primeira
                if (container && container.style.display !== 'none' && lis.length > 0) {
                    e.preventDefault();
                    e.stopPropagation();
                    let escolha = null;
                    if (indiceSugestaoAtiva >= 0 && lis[indiceSugestaoAtiva]) escolha = lis[indiceSugestaoAtiva].textContent;
                    else escolha = lis[0].textContent;
                    if (escolha) selecionarSugestao(escolha);
                    return;
                }
            }
        });
    }
    // garantir que os botões de narracao estejam configurados corretamente
    try { iniciarNarrativaHome(); } catch(e) { /* ignora se não existir */ }
    try { iniciarNarraoComGestosVLibras(); } catch(e) { /* ignora se não existir */ }
});






