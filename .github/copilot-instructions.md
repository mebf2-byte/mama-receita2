# 🍳 Receitas Acessíveis - Instruções para Agentes de IA

## Visão Geral do Projeto

**Receitas Acessíveis** é um site de receitas culinária (doces e salgados) focado em acessibilidade universal. O projeto prioriza inclusão através de múltiplas camadas de suporte (visual, auditivo, neurológico).

### Arquitetura Essencial

- **Frontend Puro**: HTML5 + Vanilla CSS + Vanilla JavaScript (sem frameworks externos)
- **Estrutura**: Duas páginas principais (`index.html` e `receita.html`) + assets estáticos
- **Dados**: Hard-coded no `script.js` (objeto `receitas`) + persistência local via `localStorage`
- **Sem Backend/API**: Aplicação totalmente client-side

### Fluxo de Dados

```
index.html (Home) ←→ receita.html (Detalhe)
         ↓
    script.js (lógica compartilhada)
         ↓
localStorage (preferências + receitas customizadas)
```

## Core Features (Por Camada)

### 1. **Acessibilidade - Transformações Visuais**

Implementadas via CSS classes + localStorage:

- **Aumentar/Diminuir Fonte**: `aumentarFonte()` / `diminuirFonte()` 
  - Lê `--font-size-base` via `getComputedStyle(document.documentElement)`
  - Incrementa/decrementa em +2px/-2px
  - Persiste em localStorage['preferencesAcessibilidade'].fontSize
  - Limite: min 12px, max 32px
  - Todos os elementos escalam proporcionalmente via `calc(var(--font-size-base) * fator)`

- **Alto Contraste**: `alternarContraste()`
  - Toggle de classe `.alto-contraste` no body
  - CSS override: preto (#000) + amarelo (#ffff00)
  - Scope: Todos elementos filho via `body.alto-contraste button`, `body.alto-contraste .card-receita`, etc.
  - Botões de áudio também inclusos (`.btn-narrar-home`, `#btnOuvir`)

- **Modo Disléxico**: `alternarDislexia()`
  - Carrega Google Fonts (OpenDyslexic) dinamicamente se não existir
  - Toggle de classe `.modo-dislexia` no body
  - Aplicado globalmente: `body.modo-dislexia { font-family: 'OpenDyslexic' }`
  - Inclui botões de áudio: letter-spacing 0.05em para melhor legibilidade

### 2. **Acessibilidade - Audio (Text-to-Speech)**

Usa Web Speech API nativa do navegador com gerenciamento de fila:

- **Estados de Áudio** (`estadoAudio` object):
  ```javascript
  {
    tocando: boolean,      // Áudio está tocando agora
    parado: boolean,       // Pausado (permite retomar)
    filaFala: string[],    // Fila de textos para falar
    indiceAtual: number,   // Índice atual na fila
    utteranceAtual: SpeechSynthesisUtterance
  }
  ```

- **Fluxo Básico**:
  1. `prepararFila(textos[])` - Carrega array de strings na fila
  2. `falarProximo()` - Fala primeiro item, event listener `onend` chama recursivamente
  3. Estados: **Tocando** → **Parado** (pause) → **Retomar** → **Parar Completo** (reset fila)

- **Funções Principais**:
  - `falarProximo()` - Processa fila com `SpeechSynthesisUtterance` + event listeners
  - `pararAudio()` - Pausa (permite retomar)
  - `retomar()` - Continua de onde parou
  - `pararAudioCompletar()` - Para e reseta índice (reinicia do zero)
  - `atualizarBotaoAudio()` - Sincroniza UI com estado (botão mostra "⏸ Pausar", "▶ Retomar", ou "🔊 Ouvir")

- **Contextos de Uso**:
  - **Home**: `iniciarNarracao()` prepara fila com apresentação do site + avatar personalizável
  - **Receita**: `toggleAudio()` / `lerReceitaCompleta()` lê ingredientes + modo de preparo estruturado
  - Ambos usam `atualizarBotaoAudio()` e `atualizarBotaosAudioHome()` para sincronizar botões

### 3. **Sistema de Receitas**

**Receitas Hard-coded** (13 predefinidas em `script.js` linhas 1-650):
```javascript
const receitas = {
  1: { titulo: "Pudim", ingredientes: [...], modoPreparo: [...] },
  2: { titulo: "Torta de Limão", ... },
  // ... até 13 (incluindo pão de queijo, panqueca, escondidinho, etc.)
}
```

**Receitas de Salgados Diversos** (6 subcategorias em `receitasSalgados`):
- Separate object para modalização da seção "Salgados Diversos"
- Funções: `exibirReceitaSalgado(id)`, `lerReceitaSalgado(id)`

**Receitas Customizadas** (user-added):
- Modal `abrirModalAdicionar()` coleta título + texto completo da receita
- `parseReceitaTexto()` extrai ingredientes/modo/dicas via regex (busca por "ingrediente", "modo", "dica")
- `salvarReceitaCustom()` persiste em localStorage['receitasCustom']
- `carregarReceitasSalvas()` renderiza no grid correspondente (doces/salgadas)
- Cards custom têm badge "✨ Suas Receitas" e border destaque

**Navegação de Receita**:
- Link em card: `location.href = "receita.html?id=<receita_id>"`
- `carregarReceitaDaURL()` (on DOMContentLoaded) lê query param `?id=X`
- Popula `#tituloReceita`, `#ingredientes`, `#modoPreparo`

### 4. **Avatar & Narrativa**

Elementos visuais e narrativos:

- **Avatar Home**: 7 avatares emoji selecionáveis
  - `selectAvatarHome` → `mudarAvatarHome()`
  - avatar1-6: Pessoas variadas para voz sintetizada
  - **avatar7 (🤟 Libras)**: Novo! Intérprete de Libras com painel de transcrição
  - Armazenado em localStorage

- **Painel de Libras** (novo):
  - Ativado quando `avatar7` é selecionado
  - Exibe intérprete 🤟 com animação de bounce infinito
  - Mostra instruções de uso
  - Exibe transcrição em tempo real da narração (linha por linha)
  - Auto-scroll acompanha fala
  - Compatível com Alto Contraste e Modo Disléxico
  - Funções: `gerenciarPainelLibras()`, `criarPainelLibras()`, `adicionarTranscricaoLibras()`

- **Animação**: `animarAvatar()` pisca avatar durante audio
  - Intervalo 500ms enquanto `estáFalando === true`

### 5. **Busca & Filtros**

- `buscarReceita()`: Busca case-insensitive no título/descrição
- Filtra grid dinamicamente

## Convenções do Projeto

### Nomes de Variáveis/Funções

- **Português**: Todas as funções, variáveis, classes CSS em português (ex: `btnContraste`, `alternarContraste`)
- **Prefixos**: `btn` = button, `secao` = section, `modal` = modal
- **CSS**: BEM-like com hífens (`.secao-receitas`, `.card-receita`, `.botoes-acessibilidade`)
- **Padrão de Estado**: `estadoAudio`, `avatares`, `receitas` (variáveis globais críticas)

### localStorage Keys

- `preferencesAcessibilidade`: JSON com `fontSize`, `contraste`, `dislexia`, `avatarHome`
- `receitasCustom`: JSON com receitas adicionadas pelo usuário
  - Formato: `{ "titulo": { titulo, ingredientes, modoPreparo, categoria } }`

### Estrutura de Dados - Receitas Customizadas

```javascript
// localStorage['receitasCustom'] example
{
  "Bolo da Vó": {
    receita: {
      ingredientes: ["farinha", "açúcar", "ovos"],
      modoPreparo: ["Passo 1", "Passo 2"],
      dicas: ["Dica 1", "Dica 2"]
    },
    categoria: "doce"
  }
}
```

Quando um usuário adiciona uma receita via `abrirModalAdicionar()`:
1. `parseReceitaTexto()` extrai 3 seções (ingredientes, modoPreparo, dicas)
2. `salvarReceitaCustom()` guarda no localStorage
3. `carregarReceitasSalvas()` reconstrói cards com badge "✨ Suas Receitas"
4. `exibirReceitaPersonalizada()` cria modal dinâmico com conteúdo

### Estrutura CSS

- **Variables**: `:root` define `--font-size-base`, `--cor-primaria`, `--cor-secundaria`, `--cor-texto`, `--cor-fundo`
- **Modo Alto Contraste**: Override completo via `body.alto-contraste` + child selectors
- **Responsividade**: Media queries básicas (mobile-first)

### Acessibilidade HTML

- **tabindex="0"** em todos botões/links interativos
- **title** em botões de acessibilidade
- **alt** descritivo em imagens (ex: "Foto de um pudim de leite condensado com calda de caramelo")
- **semantic HTML**: `<header>`, `<main>`, `<section>`, `<article>`, `<footer>`

## Workflows Comuns para IA

### Adicionar Nova Receita ao Hard-coded

1. **`script.js`**: Adicionar entrada em `const receitas` com novo ID (ex: 14):
   ```javascript
   14: {
       titulo: "Seu Título",
       ingredientes: ["...", "..."],
       modoPreparo: ["Passo 1", "Passo 2"]
   }
   ```
2. **`index.html`**: Adicionar `<article class="card-receita">` no grid correspondente (`#gridDoces` ou `#gridSalgadas`)
3. **Link**: Usar `href="receita.html?id=14"` no botão "Ver Receita"
4. **Imagem**: Colocar arquivo `.jpg` no root (ex: `minhaReceita.jpg`)
5. **Teste**: Verificar navegação home → receita detalhada

### Adicionar Salgado Diverso

1. **`script.js`**: Adicionar entrada em `const receitasSalgados` (ex: ID 7):
   ```javascript
   7: {
       titulo: "Meu Salgado",
       ingredientes: [...],
       modoPreparo: [...]
   }
   ```
2. **`index.html`**: Adicionar `<article class="card-salgado">` no modal `#modalSalgados`
3. **Função**: `exibirReceitaSalgado(7)` já funciona automaticamente

### Modificar Tema de Cores

1. Alterar `:root` variables em `style.css`:
   - `--cor-primaria` (botões, headers)
   - `--cor-secundaria` (links, destaques)
   - `--cor-texto`, `--cor-fundo`
2. Verificar compatibilidade com `.alto-contraste` overrides
3. Testar em ambos os modos: normal + alto contraste

### Adicionar Nova Função de Acessibilidade

1. Criar função em `script.js` (ex: `alternarNovoModo()`)
2. Adicionar botão em `.botoes-acessibilidade` (`index.html` e `receita.html`)
3. Aplicar CSS class no body (pattern: `.modo-novo-recurso`)
4. Integrar em `salvarPreferencias()` e `carregarPreferencias()`
5. Testar persistência em localStorage após recarregar

### Usar Avatar de Libras

1. **Ativar**: Selecionar "🤟 Libras - Intérprete" no dropdown `selectAvatarHome`
2. **Painel aparece** com:
   - Intérprete 🤟 animado
   - Instruções de uso
   - Área de transcrição vazia (pronta para receber conteúdo)
3. **Iniciar narração**: Clique "🔊 Ouvir Apresentação"
4. **Transcrição sincroniza**: Cada frase aparece em tempo real no painel
5. **Combinações**: Funciona junto com Alto Contraste, Aumentar Fonte e Modo Disléxico

**Nota**: A transcrição é preenchida automaticamente pela função `adicionarTranscricaoLibras()` que é chamada em `utterance.onend` na função `falarProximo()`

### Debug de Audio

- Verificar se navegador suporta `window.speechSynthesis`
- Console logs em `falarProximo()` para diagnosticar fila
- Testar `window.speechSynthesis.cancel()` se travado
- Verificar eventos: `utterance.onend`, `utterance.onerror`
- Nota: Speech API pode não funcionar sem https (localhost OK)

## Armadilhas Comuns

1. **Receita não navega**: Verificar query param em receita.html (`?id=X`)
   - Solução: Inspecionar URL, verificar ID da receita em `script.js`

2. **Fonte não aumenta**: CSS variable `--font-size-base` pode estar hard-coded em elemento específico
   - Solução: Procurar `font-size: 16px;` (sem `var()`) e substituir por `font-size: var(--font-size-base);`

3. **Audio não funciona**: Alguns navegadores bloqueiam Speech API
   - Solução: Testar em localhost OK, verificar permissões do navegador
   - Conferir se `window.speechSynthesis` existe (`'speechSynthesis' in window`)

4. **localStorage limpo**: User limpou cache do browser → receitas customizadas perdidas
   - Solução: Adicionar export/import de receitas

5. **Modal não fecha**: Click foi fora `.modal-conteudo` vs `.modal` (backdrop)
   - Solução: Revisar eventos `window.onclick` em `script.js`

6. **Áudio trava**: Fila não ativa `onend` event
   - Solução: Verificar se `speechSynthesis.cancel()` foi chamado antes
   - Testar `pararAudioCompletar()` para resetar completamente

7. **Alto contraste não afeta botões**: Seletor CSS muito específico
   - Padrão: `body.alto-contraste .btn-class` (genérico) vs `#idEspecifico.btn-class` (específico ganha)
   - Solução: Aumentar especificidade com `body.alto-contraste #id.class`

## Referências Rápidas

| Arquivo | Responsabilidade |
|---------|------------------|
| `index.html` | Home com grid de receitas + modal de customização |
| `receita.html` | Detalhe de receita com audio player |
| `script.js` | Lógica: receitas, audio, acessibilidade, localStorage |
| `style.css` | Estilo: cores, layouts, acessibilidade visuais |

## Performance & Limites

- **Sem assets remotos**: Google Fonts carregado dinamicamente (Disléxico)
- **Sem caching**: localStorage é única persistência
- **Sem otimização**: 1261 linhas JS em um arquivo único
- **Mobile-friendly**: Viewport meta tag presente, grids responsivos
- **Sem bundler/transpiler**: Vanilla JS, roda direto no navegador

## Fluxo de Inicialização (DOMContentLoaded)

No `script.js`, a sequência de inicialização é:
1. `carregarPreferencias()` - Restaura temas/font-size salvos
2. Carrega avatar salvo do select `#selectAvatarHome`
3. `mudarAvatarHome()` - Sincroniza emoji do avatar
4. `iniciarNarrativaHome()` - Configura listeners de áudio
5. `carregarReceitasSalvas()` - Popula cards customizadas
6. `carregarReceitaDaURL()` - Se em receita.html, carrega dados

Isto garante que ao abrir a página, todas as preferências estejam aplicadas antes de renderizar.

## Sincronização Entre Páginas

As duas páginas (`index.html` e `receita.html`) compartilham o mesmo `script.js`:

- **localStorage é o único estado persistido** entre navegações
- Preferências de acessibilidade sincronizam automaticamente (tema, fonte, avatar)
- Receitas customizadas aparecem em ambas as páginas via `carregarReceitasSalvas()`
- `carregarReceitaDaURL()` é específico de receita.html e executa no DOMContentLoaded

**Pattern**: Sempre salvar em localStorage via `salvarPreferencias()` após mudanças críticas
