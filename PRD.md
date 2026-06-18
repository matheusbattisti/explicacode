# PRD — ExplicaCode

## 1. Resumo Executivo

O ExplicaCode é um app web minimalista que permite ao usuário colar um trecho de código e receber uma explicação em português, simples e didática, gerada por inteligência artificial. O público-alvo são estudantes e desenvolvedores iniciantes que querem entender trechos de código sem precisar perguntar em fóruns ou traduzir documentação técnica.

---

## 2. Problema

Estudantes e devs iniciantes frequentemente se deparam com trechos de código que não entendem. As alternativas atuais são:

- Perguntar em fóruns (Stack Overflow, Discord) — demorado e nem sempre respondido.
- Usar ChatGPT/DeepSeek diretamente — exige cadastro, contexto extra e nem sempre a explicação vem em português ou num tom didático.
- Traduzir documentação técnica — barreira de idioma e excesso de jargão.

Nenhuma ferramenta oferece uma experiência **focada, instantânea e em português** com um clique.

---

## 3. Público-Alvo

- **Estudantes de programação** (ensino técnico, faculdade, cursos online).
- **Desenvolvedores iniciantes** (autodidatas, em transição de carreira, estagiários).
- **Qualquer pessoa** que precise entender um trecho de código rapidamente.

---

## 4. Funcionalidades (MVP)

### 4.1 Colar código
- Textarea principal para o usuário colar o código.
- Placeholder explicativo: *"Cole o trecho de código que você quer entender..."*

### 4.2 Botão "Explicar"
- Botão principal que envia o código para o servidor e dispara a chamada à IA.
- Estado de **carregamento** (spinner ou skeleton) enquanto a IA processa.
- Estados de **erro** tratados (rede, API key inválida, conteúdo vazio).

### 4.3 Mostrar a explicação
- Área de resultado logo abaixo do botão, exibindo a explicação em markdown simples.
- A explicação chega **formatada** com títulos, bullet points e blocos de código quando necessário.

### 4.4 Copiar explicação
- Botão "Copiar" no canto superior direito da área de resultado.
- Feedback visual ao copiar (ex: "Copiado!" por 2 segundos).

### 4.5 Escolher linguagem (opcional)
- Seletor dropdown com as linguagens mais comuns (JavaScript, Python, Java, C#, PHP, Go, Rust, TypeScript, C++, SQL, HTML, CSS, etc.).
- O usuário **pode** selecionar a linguagem para dar contexto ao modelo, mas não é obrigatório.
- Quando selecionada, a linguagem é enviada como contexto extra no prompt da IA.

---

## 5. Tela Principal (Layout)

```
┌─────────────────────────────────────────────┐
│  🧠 ExplicaCode                             │
│  Entenda código em português                │
├─────────────────────────────────────────────┤
│                                             │
│  ┌─────────────────────────────────────────┐│
│  │ [Seletor de Linguagem ▼]   (opcional)   ││
│  └─────────────────────────────────────────┘│
│                                             │
│  ┌─────────────────────────────────────────┐│
│  │                                         ││
│  │  Cole o trecho de código que você       ││
│  │  quer entender...                       ││
│  │                                         ││
│  │                                         ││
│  │                                         ││
│  └─────────────────────────────────────────┘│
│                                             │
│  ┌─────────────────────────────────────────┐│
│  │          [🤖 Explicar]                   ││
│  └─────────────────────────────────────────┘│
│                                             │
│  ┌─────────────────────────────────────────┐│
│  │  Explicação                  [Copiar]   ││
│  │ ─────────────────────────────────────── ││
│  │                                         ││
│  │  Este código faz...                     ││
│  │                                         ││
│  └─────────────────────────────────────────┘│
│                                             │
│  Feito com ❤️ para estudantes              │
└─────────────────────────────────────────────┘
```

---

## 6. Stack Técnica

| Camada       | Tecnologia                                          |
| ------------ | --------------------------------------------------- |
| Front-end    | HTML + CSS + JavaScript (vanilla, sem framework)    |
| Back-end     | Node.js com Express (ou Next.js API Routes)         |
| IA           | DeepSeek V4 Flash via OpenRouter                    |
| Modelo       | `deepseek/deepseek-v4-flash`                        |
| Hospedagem   | Servidor simples (Render, Railway ou similar)       |

### 6.1 Fluxo da explicação

1. Usuário cola o código e clica em **Explicar**.
2. O front-end faz uma requisição `POST /api/explain` com `{ code, language? }`.
3. O servidor monta o prompt para o DeepSeek:
   > "Você é um professor de programação. Explique o seguinte código em português, de forma simples e didática, como se estivesse ensinando um iniciante. Use analogias do dia a dia quando possível.
   >
   > Linguagem: {language ou "não informada"}
   >
   > ```{language}
   > {código}
   > ```"
4. O servidor chama a API do OpenRouter com o modelo `deepseek/deepseek-v4-flash`.
5. A resposta é retornada ao front-end e exibida formatada.

---

## 7. Segurança

- **A chave da API (OpenRouter) fica exclusivamente no servidor**, em variável de ambiente (`OPENROUTER_API_KEY`).
- O cliente **nunca** tem acesso à chave.
- Validação no servidor: o código enviado é limitado a **4000 caracteres** para evitar abuso.
- Rate limiting simples pode ser adicionado em versões futuras.

---

## 8. O que NÃO entra na V1

| Item               | Motivo                                                   |
| ------------------ | -------------------------------------------------------- |
| **Login / cadastro** | Desnecessário para o MVP. O app é público e livre.       |
| **Banco de dados**   | Nada é persistido. Cada explicação é independente.       |
| **Sistema de pagamento** | O MVP é gratuito. Se houver monetização futura, será separada. |
| **Histórico de explicações** | Exigiria banco de dados e login. Postergado.       |
| **Tema escuro**      | Cosmético. Pode vir depois.                              |
| **Upload de arquivos** | Apenas colagem de código.                              |
| **Suporte a múltiplos modelos** | Fixo no DeepSeek V4 Flash.                      |
| **Editor de código com syntax highlight** | Apenas textarea simples.                  |

---

## 9. Critérios de Sucesso

- Explicação gerada em **menos de 5 segundos** (no servidor).
- Interface clara e sem distrações.
- Funciona sem cadastro.
- Código-fonte aberto e publicável no GitHub.

---

## 10. Próximos Passos (pós-MVP)

- Histórico local (LocalStorage) das últimas explicações.
- Dark mode.
- Suporte a upload de snippets.
- Compartilhamento de explicação via link.
- Feedback do usuário (👍/👎) para melhorar os prompts.
