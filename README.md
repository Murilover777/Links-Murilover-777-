# 🏍️ Muriloyer Links - Site de Links com Tema Motocross

Um site moderno e responsivo para centralizar todos os seus links de redes sociais com um tema inspirado no motocross.

## ✨ Características

- **Design Moderno**: Interface limpa e profissional com tema motocross
- **Totalmente Responsivo**: Funciona perfeitamente em desktop, tablet e mobile
- **Animações Suaves**: Efeitos visuais e transições elegantes
- **Interativo**: Modais de confirmação e efeitos de hover
- **Tema Escuro**: Design otimizado para visualização noturna
- **Acessibilidade**: Suporte a teclas de atalho e navegação por teclado

## 🎨 Plataformas Suportadas

- **YouTube** - Para vídeos de corridas e aventuras
- **Instagram** - Para fotos e stories do dia a dia
- **TikTok** - Para vídeos curtos e manobras
- **Twitch** - Para lives e gaming
- **Twitter** - Para updates e conversas
- **Discord** - Para comunidade e chat

## 🚀 Como Usar

1. **Personalize os Links**: 
   - Edite o arquivo `script.js` na função `showLinkModal()`
   - Substitua as URLs nas variáveis `platformUrls` pelos seus links reais

2. **Personalize a Imagem**:
   - Substitua a URL da imagem de perfil no arquivo `index.html`
   - Ou adicione sua própria imagem na pasta do projeto

3. **Personalize as Estatísticas**:
   - Edite os números na seção de estatísticas do `index.html`
   - Ajuste os valores conforme suas métricas reais

4. **Personalize as Cores**:
   - Modifique as variáveis CSS no arquivo `style.css`
   - As cores principais estão definidas em `:root`

## 🛠️ Tecnologias Utilizadas

- **HTML5** - Estrutura semântica
- **CSS3** - Estilos modernos com Flexbox e Grid
- **JavaScript ES6+** - Interatividade e animações
- **Font Awesome** - Ícones das redes sociais
- **Google Fonts** - Tipografia (Orbitron + Roboto)

## 📱 Recursos Responsivos

- **Mobile First**: Design otimizado para dispositivos móveis
- **Breakpoints**: Adaptação automática para diferentes tamanhos de tela
- **Touch Friendly**: Botões e links otimizados para toque
- **Performance**: Carregamento rápido em todas as plataformas

## 🎯 Funcionalidades Interativas

- **Efeitos de Hover**: Animações suaves ao passar o mouse
- **Modais de Confirmação**: Pop-ups elegantes para redirecionamento
- **Contador Animado**: Estatísticas com animação de contagem
- **Efeito Parallax**: Movimento sutil do fundo durante o scroll
- **Teclas de Atalho**: Navegação rápida com números 1-6
- **Tema Alternativo**: Botão para alternar entre tema claro/escuro

## 🔧 Personalização Avançada

### Adicionando Novas Plataformas

1. Adicione o novo link no HTML:
```html
<a href="#" class="link-card nova-plataforma" data-platform="nova-plataforma">
    <!-- conteúdo do link -->
</a>
```

2. Adicione os estilos CSS:
```css
.nova-plataforma .link-icon {
    background: linear-gradient(45deg, #cor1, #cor2);
    color: white;
}
```

3. Configure no JavaScript:
```javascript
const platformNames = {
    // ... existentes
    'nova-plataforma': 'Nome da Plataforma'
};

const platformUrls = {
    // ... existentes
    'nova-plataforma': 'https://exemplo.com/seu-perfil'
};
```

### Modificando Cores do Tema

Edite as variáveis CSS em `style.css`:
```css
:root {
    --primary-orange: #sua-cor-principal;
    --secondary-orange: #sua-cor-secundaria;
    --dark-orange: #sua-cor-escura;
    /* ... outras cores */
}
```

## 📄 Estrutura dos Arquivos

```
muriloyer-links/
├── index.html          # Página principal
├── style.css          # Estilos e tema
├── script.js          # Interatividade e animações
└── README.md          # Documentação
```

## 🌐 Deploy

Para colocar o site online, você pode usar:

- **GitHub Pages** (gratuito)
- **Netlify** (gratuito)
- **Vercel** (gratuito)
- **Firebase Hosting** (gratuito)

Basta fazer upload dos arquivos para qualquer um desses serviços.

## 📞 Suporte

Se precisar de ajuda para personalizar ou tiver dúvidas sobre o código, não hesite em entrar em contato!

---

**Desenvolvido com ❤️ para a comunidade motocross** 🏍️
