# DIO - Landing Page com Login de Alta Conversão

Uma página React profissional, moderna e altamente responsiva inspirada em landing pages de conversão de alta qualidade, no estilo DIO/Rocketseat/Alura.

## 🎯 Objetivo

Tela de autenticação que mistura proposta de valor + prova social + formulário de login em uma experiência única e envolvente.

## 🛠️ Stack Tecnológica

- **React 18** - Biblioteca UI com hooks e composição
- **Vite** - Build tool rápido e moderno
- **TypeScript** - Type safety e melhor experiência de desenvolvimento
- **TailwindCSS** - Utility-first CSS framework
- **Sem dependências externas de UI** - Apenas Tailwind para estilos

## 📁 Estrutura do Projeto

```
src/
├── components/
│   ├── Navbar.tsx           # Barra de navegação responsiva
│   ├── HeroLeftSection.tsx   # Seção esquerda com proposta de valor
│   ├── LoginCard.tsx         # Card de login com formulário
│   ├── BenefitsList.tsx      # Lista de benefícios com ícones
│   ├── CompanyLogos.tsx      # Grid de logos de empresas
│   ├── SocialProof.tsx       # Avatares e avaliação de usuários
│   └── index.ts              # Barrel export
├── App.tsx                   # Componente raiz
├── main.tsx                  # Entry point
└── index.css                 # Estilos globais e animações
```

## 🎨 Design System

### Cores
- **Primary**: Roxo moderno (gradiente de #a855f7 a #6b21a8)
- **Dark**: Preto profundo com tons de cinza
- **Text**: Tons de branco e cinza para alto contraste

### Tipografia
- **Font**: Inter (via Google Fonts)
- **Weights**: 400, 500, 600, 700, 800

### Espaçamento
- Espaçamentos generosos e respeitando a hierarquia
- Padding/margin em múltiplos de 0.25rem (Tailwind)

### Componentes

#### Navbar
- Logo + menu horizontal
- Seletor de idioma (BR, US, ES)
- Botão "Criar conta" responsivo
- Menu mobile colapsável

#### HeroLeftSection (70% da tela em desktop)
- Headline impactante com gradiente
- Subtítulo descritivo
- CTA principal
- 3 benefícios com ícones de check
- Grid de logos de empresas (2x4)
- Prova social com avatares

#### LoginCard (30% da tela em desktop)
- Card branco com sombra forte
- Email e senha com ícones
- Toggle de visibilidade de senha
- Botão de entrada com loading state
- Links para recuperação e cadastro
- Social login (Google e Facebook)
- Termos e privacidade

### Animações
- `fadeInUp`: Fade + translação vertical
- `slideInLeft`: Entrada pela esquerda
- `slideInRight`: Entrada pela direita
- **Delays**: Escalonamento de animações para fluidez

## 📱 Responsividade

### Desktop (lg: 1024px+)
- Layout em 2 colunas (70% / 30%)
- Navbar com menu horizontal completo
- Todos os elementos visíveis

### Tablet (md: 768px - 1023px)
- Inicio do colapso dos elementos
- Menu começa a se reorganizar
- Card login ainda destaque

### Mobile (sm: 640px - 767px)
- Layout em coluna única
- Navbar simplificada
- Card login em tela cheia
- Elementos stackados verticalmente

### Extra Small (< 640px)
- Otimizado para telas pequenas
- Padding reduzido
- Textos ajustados

## 🚀 Como Começar

### Instalação

```bash
# Instalar dependências
npm install

# ou
yarn install

# ou
pnpm install
```

### Desenvolvimento

```bash
npm run dev
```

O servidor de desenvolvimento iniciará em `http://localhost:5173`

### Build para Produção

```bash
npm run build
```

Os arquivos otimizados serão gerados em `./dist`

### Preview Build

```bash
npm run preview
```

## 🔌 Integração com API

Para integrar com sua API de autenticação, modifique o arquivo `src/App.tsx`:

```typescript
const handleLogin = async (email: string, password: string) => {
  try {
    const response = await fetch('https://seu-api.com/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    
    const data = await response.json();
    
    if (response.ok) {
      // Salvar token, redirecionar, etc
      localStorage.setItem('token', data.token);
    }
  } catch (error) {
    console.error('Erro na autenticação:', error);
  }
};
```

## ♿ Acessibilidade

- Labels semânticas para todos os inputs
- ARIA attributes onde necessário
- Focus states visíveis
- Contraste otimizado (WCAG AA)
- Navegação por teclado funcional

## 🎯 Features

✅ Layout profissional em duas colunas  
✅ Totalmente responsivo (mobile-first)  
✅ Animações sutis e fluídas  
✅ Formulário de login funcional  
✅ Social login integrado  
✅ Prova social com avatares  
✅ Grid de logos de empresas  
✅ Design system consistente  
✅ Código limpo e bem estruturado  
✅ Sem bibliotecas de UI externas  
✅ TypeScript para type safety  
✅ Tailwind para estilos  

## 🔧 Configuração Avançada

### Customizar Cores

Edite `tailwind.config.ts`:

```typescript
theme: {
  extend: {
    colors: {
      primary: {
        // suas cores aqui
      }
    }
  }
}
```

### Adicionar Novos Componentes

```typescript
// 1. Criar em src/components/MeuComponente.tsx
// 2. Exportar em src/components/index.ts
// 3. Importar em App.tsx ou outro componente
```

## 📚 Recursos Úteis

- [React Docs](https://react.dev)
- [Vite Docs](https://vitejs.dev)
- [TailwindCSS Docs](https://tailwindcss.com)
- [TypeScript Docs](https://www.typescriptlang.org)

## 📝 Licença

Este projeto é livre para uso pessoal e comercial.

## 🤝 Contribuindo

Sinta-se livre para fazer fork, criar branches e enviar pull requests!

---

**Desenvolvido com ❤️ e focado em conversão**
# tela-login-dio
