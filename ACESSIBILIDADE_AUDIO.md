# ✅ Botões de Áudio com Acessibilidade Integrada

## 🎯 O que foi feito

Os botões de áudio agora são **totalmente responsivos** às configurações de acessibilidade:

### 1. **A+ (Aumentar Fonte) - O botão cresce junto**
   - Quando você clica em A+, TODOS os botões (incluindo de áudio) ficam maiores
   - A fonte aumenta gradualmente: 16px → 18px → 20px → 22px... até 32px
   - Os botões de áudio crescem proporcionalmente

### 2. **A- (Diminuir Fonte) - O botão diminui junto**
   - Quando você clica em A-, TODOS os botões ficam menores
   - A fonte diminui gradualmente de 32px até 12px
   - Os botões de áudio ficam menores proporcionalmente

### 3. **Alto Contraste - Botões mudam de cor**
   - Quando ativado: botões ficam **amarelos com texto preto**
   - Mantém **alta legibilidade** mesmo com fonte grande
   - Quando desativado: volta às cores originais (vermelho/rosa)

### 4. **Modo Disléxico - Fonte apropriada**
   - Os botões de áudio também usam a fonte **OpenDyslexic**
   - Melhor espaçamento entre letras para melhor legibilidade
   - Funciona em combinação com todos os outros modos

## 📝 Mudanças no Código

### **CSS (style.css)**

✅ Botões de áudio agora usam `calc(var(--font-size-base) * 0.9)`:
```css
.btn-narrar-home,
.btn-parar-audio-home,
#btnOuvir,
#btnPararAudio {
    font-size: calc(var(--font-size-base) * 0.9);
    font-family: inherit;
}
```

✅ Estilos de Alto Contraste para botões de áudio:
```css
body.alto-contraste .btn-narrar-home,
body.alto-contraste .btn-parar-audio-home {
    background-color: #ffff00;
    color: #000;
    border: 3px solid #000;
}
```

✅ Estilos de Modo Disléxico para botões de áudio:
```css
body.modo-dislexia .btn-narrar-home,
body.modo-dislexia .btn-parar-audio-home {
    font-family: 'OpenDyslexic', sans-serif;
    letter-spacing: 0.05em;
}
```

### **JavaScript (script.js)**

✅ `aumentarFonte()` - Agora usa CSS custom properties:
```javascript
function aumentarFonte() {
    const root = document.documentElement;
    const tamanhoAtual = parseFloat(getComputedStyle(root).getPropertyValue('--font-size-base'));
    
    if (tamanhoAtual < 32) {
        let novoTamanho = tamanhoAtual + 2;
        root.style.setProperty('--font-size-base', novoTamanho + 'px');
    }
    
    salvarPreferencias();
}
```

✅ `diminuirFonte()` - Agora usa CSS custom properties:
```javascript
function diminuirFonte() {
    const root = document.documentElement;
    const tamanhoAtual = parseFloat(getComputedStyle(root).getPropertyValue('--font-size-base'));
    
    if (tamanhoAtual > 12) {
        let novoTamanho = tamanhoAtual - 2;
        root.style.setProperty('--font-size-base', novoTamanho + 'px');
    }
    
    salvarPreferencias();
}
```

✅ `salvarPreferencias()` - Salva o tamanho da fonte via CSS:
```javascript
function salvarPreferencias() {
    const root = document.documentElement;
    const fontSize = getComputedStyle(root).getPropertyValue('--font-size-base').trim();
    const preferencias = {
        fontSize: fontSize,
        altoContraste: body.classList.contains('alto-contraste'),
        modoDislexia: body.classList.contains('modo-dislexia')
    };
    localStorage.setItem('preferencesAcessibilidade', JSON.stringify(preferencias));
}
```

✅ `carregarPreferencias()` - Carrega preferências salvas:
```javascript
function carregarPreferencias() {
    const preferencias = JSON.parse(localStorage.getItem('preferencesAcessibilidade'));
    if (preferencias && preferencias.fontSize) {
        root.style.setProperty('--font-size-base', preferencias.fontSize);
    }
}
```

## 🎮 Como Usar

### **Aumentar/Diminuir Botões de Áudio:**
1. Clique em **A+** para aumentar o tamanho dos botões
2. Clique em **A-** para diminuir o tamanho
3. O tamanho aumenta/diminui suavemente até 32px/12px

### **Alto Contraste + Botões de Áudio:**
1. Clique em **Alto Contraste**
2. Os botões ficam **amarelos com texto preto** para melhor contraste
3. Funciona em qualquer tamanho de fonte

### **Modo Disléxico + Botões de Áudio:**
1. Clique em **Modo Disléxico**
2. Os botões usam a fonte **OpenDyslexic**
3. Combina com aumentar/diminuir e alto contraste

## 💾 Persistência

- Todas as preferências são salvas em `localStorage`
- Quando você volta ao site, as configurações são restauradas automaticamente
- Incluindo: tamanho de fonte, alto contraste, modo disléxico

## 🐛 Testes Recomendados

- [ ] Testar A+ (aumentar) - botões crescem
- [ ] Testar A- (diminuir) - botões encolhem
- [ ] Testar Alto Contraste - botões ficam amarelos
- [ ] Testar Modo Disléxico - fonte muda nos botões
- [ ] Testar combinações (ex: Alto Contraste + A+)
- [ ] Testar que preferências são salvas ao recarregar
- [ ] Testar em diferentes navegadores
- [ ] Testar responsividade em celular

## 📊 Exemplo Visual

**Tamanho Normal (16px):**
```
┌─────────────────────────┐
│  🔊 Ouvir Apresentação  │
└─────────────────────────┘
```

**Tamanho Grande (28px):**
```
┌──────────────────────────────────────┐
│   🔊 Ouvir Apresentação              │
└──────────────────────────────────────┘
```

**Alto Contraste (28px):**
```
┌──────────────────────────────────────┐
│   🔊 Ouvir Apresentação              │
│   (fundo amarelo, texto preto)       │
└──────────────────────────────────────┘
```
