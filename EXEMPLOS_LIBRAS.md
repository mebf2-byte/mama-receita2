# 📚 Exemplos de Uso - Avatar de Libras

## Exemplo 1: Usar Avatar de Libras Básico

### Passo a Passo:

**Passo 1**: Abrir a página inicial
```
→ Página carrega com 6 avatares padrão
```

**Passo 2**: Procurar pelo dropdown "Escolha o Avatar"
```
Antes:
┌────────────────────────────────┐
│ 👩 Mulher - Padrão             │
│ 👨 Homem - Sorridente          │
│ ... 4 mais avatares ...        │
└────────────────────────────────┘

Depois (scroll down):
│ 🤟 Libras - Intérprete  ← NOVO │
└────────────────────────────────┘
```

**Passo 3**: Clicar em "🤟 Libras - Intérprete"
```
Resultado imediato:
• Avatar na home muda para 🤟
• Painel roxo aparece abaixo
• Mostra intérprete animado + instruções
```

**Passo 4**: Clicar em "🔊 Ouvir Apresentação"
```
Enquanto narrador fala:
┌─────────────────────────────────────────┐
│  🤟 (pulando)  │  Bem-vindo ao site...  │
│  Intérprete    │  Aqui você encontra... │
│  de Libras     │  Temos receitas doces  │
│                │  (auto-scroll)         │
└─────────────────────────────────────────┘
```

### Resultado Esperado:
✅ Usuário ouve narração enquanto vê:
- Avatar intérprete animado
- Transcrição em tempo real
- Instruções explicando o que é Libras

---

## Exemplo 2: Combinar Avatar Libras + Alto Contraste

### Cenário:
Usuário com deficiência visual precisa de melhor contraste

### Passo a Passo:

**1. Selecionar Avatar Libras**
```
Dropdown → "🤟 Libras - Intérprete"
Painel roxo aparece
```

**2. Ativar Alto Contraste**
```
Clique botão "Alto Contraste"
```

### Transformação Visual:

**ANTES (Alto Contraste OFF):**
```
Painel roxo:
┌──────────────────────────────────┐
│ Texto branco em fundo roxo/azul  │
│ 🤟 Intérprete de Libras          │
│ 👋 Interpretação em Libras       │
│ Transcrição com fundo roxo       │
└──────────────────────────────────┘
```

**DEPOIS (Alto Contraste ON):**
```
┌─────────────────────────────────────┐  ← Borda amarela
│ Texto AMARELO em fundo PRETO       │
│ 🤟 Intérprete de Libras (amarelo)  │
│ 👋 Interpretação (amarelo)         │
│ ┌─────────────────────────────────┐│
│ │ Transcrição amarela em preto    ││
│ │ (Contraste 7:1 - WCAG AA)      ││
│ └─────────────────────────────────┘│
└─────────────────────────────────────┘
```

**3. Clicar "🔊 Ouvir Apresentação"**
```
Narrador fala enquanto transcrição aparece em AMARELO
sobre fundo PRETO
→ Máxima legibilidade para pessoas com baixa visão
```

### Combinações Possíveis:
✅ Alto Contraste + Libras  
✅ Alto Contraste + Libras + A+ (aumentar fonte)  
✅ Alto Contraste + Libras + Modo Disléxico  
✅ Todas as 3 features juntas

---

## Exemplo 3: Aumentar Fonte com Libras

### Cenário:
Pessoa idosa com dificuldade de leitura

### Passo a Passo:

**1. Selecionar "🤟 Libras - Intérprete"**
```
Painel Libras aparece com fonte 16px (padrão)
```

**2. Clicar "A+" (aumentar fonte)**
```
Clique 1: 16px → 18px
Clique 2: 18px → 20px
Clique 3: 20px → 22px
```

### Comparação Visual:

**ANTES (16px):**
```
Bem-vindo ao site de Receitas Acessíveis!
Aqui você encontra receitas deliciosas...
```

**DEPOIS (22px, 1.4x maior):**
```
Bem-vindo ao site de 
Receitas Acessíveis!
Aqui você encontra receitas
deliciosas narradas e com 
avatares em Libras.
```

**Resultado:**
✅ Todo texto da transcrição fica 1.4x maior  
✅ Instruções do painel também aumentam  
✅ Avatar 🤟 não muda (é emoji, mantém proporção)  
✅ Sem quebra de layout  

---

## Exemplo 4: Usar Modo Disléxico com Libras

### Cenário:
Pessoa com dislexia precisa de fonte apropriada

### Passo a Passo:

**1. Selecionar "🤟 Libras - Intérprete"**
```
Painel com fonte padrão (Segoe UI)
```

**2. Clicar "Modo Disléxico"**
```
Fonte muda para OpenDyslexic (especializada)
```

### Comparação de Fontes:

**ANTES (Segoe UI - fonte comum):**
```
Bem-vindo ao site de Receitas Acessíveis
```

**DEPOIS (OpenDyslexic - fonte disléxica):**
```
Bem-vindo ao site de Receitas Acessíveis
(Letras com espessura variável, mais distintas)
(Espaçamento aumentado entre letras)
```

**Benefícios:**
✅ Letras mais distintas (b ≠ d)  
✅ Maior espaçamento (letter-spacing: 0.05em)  
✅ Reduz confusão visual  
✅ Melhora compreensão de leitura  

---

## Exemplo 5: Pausar, Retomar e Reiniciar

### Cenário:
Usuário quer controlar a velocidade de narração

### Sequência de Eventos:

**Estado 1: Inicial**
```
Botão: 🔊 Ouvir
Transcrição: [vazia, aguardando]
```

**Estado 2: Clique em "🔊 Ouvir Apresentação"**
```
Botão muda para: ⏸ Pausar
Narrador: "Bem-vindo ao site..."
Transcrição: [primeira frase aparece]
```

**Estado 3: Clique em "⏸ Pausar"**
```
Botão muda para: ▶ Retomar
Narrador: [para de falar]
Transcrição: [congela na frase atual]
Usuário pode ler com calma
```

**Estado 4: Clique em "▶ Retomar"**
```
Botão volta para: ⏸ Pausar
Narrador: [continua da frase seguinte]
Transcrição: [continua adicionando]
```

**Estado 5: Clique em "⏹ Parar" (novo botão)**
```
Botão volta para: 🔊 Ouvir
Narrador: [para completamente]
Transcrição: [limpa e volta ao início]
Pronto para nova narração
```

### Código Correspondente:
```javascript
// Usuário clica "🔊 Ouvir"
iniciarNarracao()
→ prepararFila([...12 frases...])
→ falarProximo()

// Loop: para cada frase
falarProximo() {
    speechSynthesis.speak(utterance)
    utterance.onend = adicionarTranscricaoLibras(texto)
}

// Usuário clica "⏸ Pausar"
pararAudio()
→ speechSynthesis.cancel()
→ estado.parado = true

// Usuário clica "▶ Retomar"
retomar()
→ falarProximo() // continua de onde parou

// Usuário clica "⏹ Parar"
pararAudioCompletar()
→ speechSynthesis.cancel()
→ estadoAudio.indiceAtual = 0 // reseta
```

---

## Exemplo 6: Navegando de Avatar para Avatar

### Cenário:
Usuário experimenta todos os avatares

### Sequência:

**1. Começa com Avatar Padrão (👩)**
```
Avatar padrão mostrado
Sem painel Libras
Clica "🔊 Ouvir" → áudio com voz feminina
```

**2. Muda para Avatar de Libras (🤟)**
```
Avatar muda para 🤟
Painel roxo aparece (slide-down animation)
Clica "🔊 Ouvir" → áudio + transcrição Libras
```

**3. Muda de volta para Homem (👨)**
```
Avatar muda para 👨
Painel roxo desaparece (fade-out)
Clica "🔊 Ouvir" → áudio com voz masculina
```

**4. Muda novamente para Libras (🤟)**
```
Avatar muda para 🤟
Painel reaparece (slide-down animation)
Transcrição vazia (pronta para novo conteúdo)
```

### Comportamento:
✅ Múltiplas mudanças sem erros  
✅ localStorage persiste avatar selecionado  
✅ Painel limpa ao trocar  
✅ Sem vazamento de memória  

---

## Exemplo 7: Acessar de um Celular

### Cenário:
Usuário mobile com deficiência auditiva

### Passo a Passo:

**1. Abrir em celular (375x667)**
```
Página se adapta para mobile:
- Header em 1 coluna
- Avatar bem grande
- Botões lado a lado
```

**2. Selecionar Avatar Libras**
```
Painel adapta para 1 coluna em mobile:
- Intérprete 🤟 no topo (60px)
- Instruções abaixo
- Transcrição abaixo (max-height: 150px)
```

**3. Iniciar Narração**
```
┌─────────────────────────────┐  mobile
│      🤟 (pulando)           │
│   Intérprete de Libras      │
├─────────────────────────────┤
│ Bem-vindo ao site...        │
│ Aqui você encontra...       │
│ (scroll para ver mais)      │
└─────────────────────────────┘
```

**4. Gestos no Mobile**
```
- Swipe UP na transcrição → scroll up
- Swipe DOWN → scroll down
- Tap fora → sem ação necessária
- Botão Pausar → fácil de acessar
```

---

## Exemplo 8: Cenário Completo - Pessoa Surda

### Usuário:
- Pessoa surda brasileiro(a)
- Familiarizado(a) com Libras
- Quer aprender receitas

### Fluxo Completo:

**1. Abrir site**
```
Vê layout familiar com receitas
```

**2. Selecionar "🤟 Libras - Intérprete"**
```
Painel aparecer com intérprete 🤟
Lê instruções em português escrito
```

**3. Clicar "🔊 Ouvir Apresentação"**
```
Recebe 2 canais simultâneos:
a) Audio em português falado (para context)
b) Transcrição escrita em tempo real

Vê transcrição de cada frase conforme narrada:
"Bem-vindo ao site de Receitas Acessíveis!"
"Aqui você encontra receitas deliciosas..."
"... narradas e com avatares em Libras."
(cada linha aparece sincronizada)
```

**4. Pausar para ler**
```
Clica "⏸ Pausar"
Lê com calma as frases que já apareceram
Clica "▶ Retomar" para continuar
```

**5. Ativar Alto Contraste**
```
Texto fica amarelo em fundo preto
Melhor para leitura prolongada
```

**6. Clicar em Receita (ex: Pudim)**
```
Vai para página de receita
Vê ingredientes e modo de preparo
Pode ativar áudio/transcrição também
```

### Resultado:
✅ Pessoa surda tem acesso COMPLETO ao conteúdo  
✅ Lê tudo em português escrito + transcrição  
✅ Não precisa de intérprete humano  
✅ Pode acessar 24/7  
✅ Inclusão digital real  

---

## Exemplo 9: Cenário Educacional - Professor com Alunos

### Contexto:
Professor quer ensinar receitas para classe inclusiva

### Uso em Sala:

**1. Projetar em tela grande**
```
Avatar Libras na tela
Alunos surdos veem transcrição
Alunos ouvintes escutam áudio
```

**2. Pausar para discussão**
```
Clique em ⏸ Pausar
Discutem sobre ingredientes
Alunos surdos leem do painel
```

**3. Aumentar fonte para câmera**
```
Clique A+ 3x (16 → 22px)
Câmera de documento consegue ler de longe
```

**4. Ativar Alto Contraste**
```
Melhor visibilidade em iluminação forte
```

### Benefícios:
✅ Alunos surdos e ouvintes juntos  
✅ Professsor usa uma só ferramenta  
✅ Sem custos extras  
✅ Inclusão em educação  

---

## Exemplo 10: Revisão Rápida

### Pessoa em Smartphone - 2 minutos

**1. Tela inicial**
```
Vê receita de "Pudim"
Clica "Ver Receita"
```

**2. Página de Receita**
```
Vê ingredientes
Vê modo de preparo
```

**3. Ativar Libras**
```
Página de receita também tem avatar selector?
[NOTA: Versão atual é só na home, 
 podemos expandir para receita.html depois]
```

**4. Clicar áudio**
```
Clique "🔊 Ouvir"
Lê ingredientes narrados
Transcrição? [não está implementada em receita.html ainda]
```

---

## 🎯 Casos de Uso Recomendados

### ✅ IDEAL PARA:
- Pessoas surdas/deficientes auditivos
- Pessoas com dislexia (combinar com Modo Disléxico)
- Pessoas com baixa visão (combinar com A+ e Alto Contraste)
- Alunos em sala inclusiva
- Educação especial
- Treinamentos com acessibilidade

### ⚠️ BOM PARA:
- Qualquer pessoa que prefira múltiplos canais
- Aprendizado multissensorial
- Situações com ruído ambiente
- Ambientes de trabalho compartilhados

### ❓ TALVEZ ÚTIL:
- Pessoas sem deficiência (curiosidade)
- Testes de acessibilidade
- Conformidade WCAG

---

**Versão**: 1.0  
**Data**: 29 de novembro de 2025
