/* Fonte dos posts. Rodar: node _build/posts.js  -> gera posts.json (depois: node _build/build-thoughts.js) */
const fs = require("fs"), path = require("path");

const mcp = {
  slug: "mcp-model-context-protocol",
  art: `
<circle class="soft orbit" cx="200" cy="200" r="150" stroke-dasharray="3 9"/>
<path class="soft" d="M200 200 90 100M200 200 310 100M200 200 90 300M200 200 310 300"/>
<path class="flow" d="M200 200 90 100"/><path class="flow" style="animation-delay:-.4s" d="M200 200 310 100"/><path class="flow" style="animation-delay:-.8s" d="M200 200 90 300"/><path class="flow" style="animation-delay:-1.2s" d="M200 200 310 300"/>
<circle class="fill" cx="90" cy="100" r="30"/>
<polygon class="fill" points="310,70 344,126 276,126"/>
<polygon class="fill" points="90,270 124,326 56,326"/>
<circle class="fill" cx="310" cy="300" r="30"/>
<rect class="fill" x="150" y="150" width="100" height="100" rx="8"/>
<rect class="solid pulse" x="184" y="184" width="32" height="32" rx="4"/>
<circle class="solid" cx="90" cy="100" r="7"/><circle class="solid" cx="310" cy="300" r="7"/>`,
  figure: { svg: `<path class="soft" d="M52 50L238 50"/><path class="soft" d="M52 50L238 115"/><path class="soft" d="M52 50L238 180"/><path class="soft" d="M52 115L238 50"/><path class="soft" d="M52 115L238 115"/><path class="soft" d="M52 115L238 180"/><path class="soft" d="M52 180L238 50"/><path class="soft" d="M52 180L238 115"/><path class="soft" d="M52 180L238 180"/><circle class="fill" cx="52" cy="50" r="14"/><rect class="fill" x="238" y="38" width="24" height="24" rx="4"/><circle class="fill" cx="52" cy="115" r="14"/><rect class="fill" x="238" y="103" width="24" height="24" rx="4"/><circle class="fill" cx="52" cy="180" r="14"/><rect class="fill" x="238" y="168" width="24" height="24" rx="4"/><text x="150" y="222" text-anchor="middle" class="lbl">3 × 3 = 9</text><path class="soft" d="M320 20v190" stroke-dasharray="3 7"/><path class="soft" d="M392 50L477 115"/><path class="flow" style="animation-delay:-0s" d="M392 50L477 115"/><path class="soft" d="M523 115L588 50"/><path class="flow" style="animation-delay:-0.25s" d="M523 115L588 50"/><path class="soft" d="M392 115L477 115"/><path class="flow" style="animation-delay:-0.5s" d="M392 115L477 115"/><path class="soft" d="M523 115L588 115"/><path class="flow" style="animation-delay:-0.75s" d="M523 115L588 115"/><path class="soft" d="M392 180L477 115"/><path class="flow" style="animation-delay:-1s" d="M392 180L477 115"/><path class="soft" d="M523 115L588 180"/><path class="flow" style="animation-delay:-1.25s" d="M523 115L588 180"/><circle class="fill" cx="392" cy="50" r="14"/><rect class="fill" x="576" y="38" width="24" height="24" rx="4"/><circle class="fill" cx="392" cy="115" r="14"/><rect class="fill" x="576" y="103" width="24" height="24" rx="4"/><circle class="fill" cx="392" cy="180" r="14"/><rect class="fill" x="576" y="168" width="24" height="24" rx="4"/><rect class="fill" x="477" y="92" width="46" height="46" rx="7"/><rect class="solid pulse" x="491" y="106" width="18" height="18" rx="3"/><text x="490" y="222" text-anchor="middle" class="lbl">3 + 3 = 6</text>`, caption: {"pt":"Com 3 apps e 3 ferramentas: 9 integrações sem padrão, 6 com ele. Com 5 apps e 20 ferramentas, são 100 contra 25.","en":"With 3 apps and 3 tools: 9 integrations without a standard, 6 with one. With 5 apps and 20 tools, it is 100 versus 25.","es":"Con 3 apps y 3 herramientas: 9 integraciones sin estándar, 6 con él. Con 5 apps y 20 herramientas, son 100 contra 25.","zh":"3 个应用和 3 个工具：没有标准需要 9 个集成，有标准只需 6 个。5 个应用和 20 个工具则是 100 对 25。"} },
  date: "2026-12-03",
  tag: { pt: "IA", en: "AI", es: "IA", zh: "AI" },
  title: {
    pt: "MCP: o “USB-C” que liga a IA ao resto do mundo digital",
    en: "MCP: the “USB-C” that connects AI to the rest of the digital world",
    es: "MCP: el “USB-C” que conecta la IA con el resto del mundo digital",
    zh: "MCP：连接 AI 与数字世界的“USB-C”"
  },
  excerpt: {
    pt: "O que o Model Context Protocol é, como funciona por dentro, quem manda nele hoje e o que a pesquisa acadêmica já descobriu sobre seus riscos.",
    en: "What the Model Context Protocol is, how it works inside, who steers it today, and what academic research has already found about its risks.",
    es: "Qué es el Model Context Protocol, cómo funciona por dentro, quién lo gobierna hoy y qué ha descubierto ya la investigación académica sobre sus riesgos.",
    zh: "什么是 Model Context Protocol，它如何运作，如今由谁主导，以及学术研究已经发现了哪些风险。"
  },
  body: {
    pt: `<p>Um modelo de IA sozinho só conversa. Para ele ler seu e-mail, consultar um banco de dados ou abrir um chamado, alguém precisa ligá-lo a esses sistemas. Durante anos, cada ligação era uma gambiarra feita sob medida. O <strong>MCP (Model Context Protocol)</strong> é a tentativa de acabar com isso: um padrão aberto para que qualquer aplicativo de IA fale com qualquer ferramenta, do mesmo jeito.</p>
<h3>O problema que ele resolve</h3>
<p>Com 5 apps de IA e 20 ferramentas, sem padrão você precisaria de até 100 integrações diferentes. Com um padrão em comum, são 25 peças: 5 de um lado, 20 do outro. É a mesma lógica da porta USB-C: um formato só, e tudo encaixa. Foi esse o argumento da Anthropic ao lançar o MCP em 25 de novembro de 2024, criado por David Soria Parra e Justin Spahr-Summers.</p>
<h3>Como funciona por dentro</h3>
<p>A especificação oficial usa mensagens JSON-RPC 2.0 e se inspira no Language Server Protocol, o padrão que fez editores de código entenderem qualquer linguagem. Há três papéis:</p>
<ul>
<li><strong>Host:</strong> o aplicativo de IA que o usuário abre (um chat, um editor de código). Ele cria os clientes e decide o que é permitido.</li>
<li><strong>Cliente:</strong> um conector dentro do host, sempre ligado a um único servidor.</li>
<li><strong>Servidor:</strong> o serviço que oferece capacidades, local no seu computador ou remoto na internet.</li>
</ul>
<p>O servidor pode oferecer três coisas, cada uma com um “dono” diferente: <strong>ferramentas</strong> (ações que o modelo decide executar, como “criar tarefa”), <strong>recursos</strong> (dados e contexto que o aplicativo escolhe mostrar) e <strong>prompts</strong> (roteiros prontos que o usuário aciona). A comunicação roda por <code>stdio</code> (local) ou por HTTP com streaming (remoto). Em conexões HTTP, a autorização segue OAuth 2.1.</p>
<h3>Quem manda nele hoje</h3>
<p>Em 9 de dezembro de 2025, a Anthropic doou o MCP à Agentic AI Foundation, um fundo da Linux Foundation cofundado por Anthropic, Block e OpenAI, com apoio de Google, Microsoft e AWS. Na prática, deixou de ser “o protocolo de uma empresa” e virou infraestrutura compartilhada. A versão mais recente da especificação (28/07/2026) tornou o protocolo sem estado, o que facilita escalar servidores, oficializou as extensões (como Tasks, para operações longas, e MCP Apps, para interfaces dentro da conversa) e marcou Sampling, Roots e Logging como descontinuados, com remoção possível só a partir de 28/07/2027.</p>
<h3>Adoção: o que é fato e o que é número de blog</h3>
<p>A Anthropic informou, em dezembro de 2025, mais de 10 mil servidores ativos e mais de 97 milhões de downloads mensais dos SDKs. Esses números são da própria criadora e não foram auditados por terceiros. Já a pesquisa independente é menos animadora sobre qualidade: um estudo de medição com 8.401 projetos em seis marketplaces concluiu que mais da metade era de baixo valor ou abandonada.</p>
<h3>O que a ciência já encontrou sobre segurança</h3>
<p>A própria especificação admite que ferramentas “representam execução arbitrária de código” e que o protocolo, sozinho, não consegue impor segurança. Os estudos acadêmicos confirmam o alerta:</p>
<ul>
<li>Uma análise de 1.899 servidores de código aberto (arXiv 2506.13538) identificou vulnerabilidades clássicas e categorias novas, ligadas à manutenção frágil e ao fluxo de controle não determinístico dos modelos.</li>
<li>Um estudo com 67.057 servidores em seis registros públicos (arXiv 2510.16558) mostrou que a checagem de quem publica é fraca, o que abre espaço para servidores falsos ou sequestrados.</li>
<li>O <strong>envenenamento de ferramentas</strong>, em que instruções maliciosas se escondem na descrição de uma ferramenta e o modelo as obedece, foi apontado como a fraqueza mais comum nos clientes testados (arXiv 2603.22489, sete clientes).</li>
</ul>
<p>Traduzindo: instalar um servidor MCP é como instalar uma dependência ou uma extensão de navegador. Vale a mesma desconfiança.</p>`,
    en: `<p>An AI model on its own can only chat. For it to read your email, query a database or open a support ticket, someone has to wire it to those systems. For years, each connection was a custom hack. <strong>MCP (Model Context Protocol)</strong> is the attempt to end that: an open standard so any AI app can talk to any tool the same way.</p>
<h3>The problem it solves</h3>
<p>With 5 AI apps and 20 tools, no standard means up to 100 separate integrations. With a shared standard it is 25 pieces: 5 on one side, 20 on the other. Same logic as the USB-C port: one shape, everything fits. That was Anthropic's argument when it launched MCP on November 25, 2024, created by David Soria Parra and Justin Spahr-Summers.</p>
<h3>How it works inside</h3>
<p>The official specification uses JSON-RPC 2.0 messages and takes inspiration from the Language Server Protocol, the standard that taught code editors to understand any language. There are three roles:</p>
<ul>
<li><strong>Host:</strong> the AI app the user opens (a chat, a code editor). It creates the clients and decides what is allowed.</li>
<li><strong>Client:</strong> a connector inside the host, always tied to a single server.</li>
<li><strong>Server:</strong> the service that offers capabilities, either local on your machine or remote on the internet.</li>
</ul>
<p>A server can offer three things, each with a different “owner”: <strong>tools</strong> (actions the model decides to run, like “create task”), <strong>resources</strong> (data and context the app chooses to show) and <strong>prompts</strong> (ready-made scripts the user triggers). Communication runs over <code>stdio</code> (local) or streaming HTTP (remote). On HTTP connections, authorization follows OAuth 2.1.</p>
<h3>Who steers it today</h3>
<p>On December 9, 2025, Anthropic donated MCP to the Agentic AI Foundation, a Linux Foundation fund co-founded by Anthropic, Block and OpenAI, with backing from Google, Microsoft and AWS. In practice it stopped being “one company's protocol” and became shared infrastructure. The latest specification (2026-07-28) made the protocol stateless, which makes servers easier to scale, made extensions official (such as Tasks for long operations and MCP Apps for interfaces inside the conversation), and deprecated Sampling, Roots and Logging, with removal possible only from July 28, 2027.</p>
<h3>Adoption: what is fact and what is blog-post math</h3>
<p>In December 2025 Anthropic reported more than 10,000 active servers and more than 97 million monthly SDK downloads. Those numbers come from the creator itself and were not audited by third parties. Independent research is less cheerful about quality: a measurement study of 8,401 projects across six marketplaces found that over half were low-value or abandoned.</p>
<h3>What science has already found about security</h3>
<p>The specification itself admits tools “represent arbitrary code execution” and that the protocol alone cannot enforce security. Academic studies confirm the warning:</p>
<ul>
<li>An analysis of 1,899 open-source servers (arXiv 2506.13538) found classic vulnerabilities and new categories tied to fragile maintenance and the non-deterministic control flow of models.</li>
<li>A study of 67,057 servers across six public registries (arXiv 2510.16558) showed weak vetting of publishers, which leaves room for fake or hijacked servers.</li>
<li><strong>Tool poisoning</strong>, where malicious instructions hide in a tool's description and the model obeys them, was named the most common weakness in the clients tested (arXiv 2603.22489, seven clients).</li>
</ul>
<p>In plain words: installing an MCP server is like installing a dependency or a browser extension. The same suspicion applies.</p>`,
    es: `<p>Un modelo de IA por sí solo solo conversa. Para que lea tu correo, consulte una base de datos o abra un ticket, alguien tiene que conectarlo a esos sistemas. Durante años, cada conexión fue un parche a medida. <strong>MCP (Model Context Protocol)</strong> es el intento de acabar con eso: un estándar abierto para que cualquier aplicación de IA hable con cualquier herramienta de la misma manera.</p>
<h3>El problema que resuelve</h3>
<p>Con 5 apps de IA y 20 herramientas, sin estándar necesitarías hasta 100 integraciones distintas. Con un estándar común son 25 piezas: 5 de un lado, 20 del otro. Es la misma lógica del puerto USB-C: una sola forma y todo encaja. Ese fue el argumento de Anthropic al lanzar MCP el 25 de noviembre de 2024, creado por David Soria Parra y Justin Spahr-Summers.</p>
<h3>Cómo funciona por dentro</h3>
<p>La especificación oficial usa mensajes JSON-RPC 2.0 y se inspira en el Language Server Protocol, el estándar que enseñó a los editores de código a entender cualquier lenguaje. Hay tres roles:</p>
<ul>
<li><strong>Host:</strong> la aplicación de IA que abre el usuario (un chat, un editor de código). Crea los clientes y decide qué se permite.</li>
<li><strong>Cliente:</strong> un conector dentro del host, siempre ligado a un único servidor.</li>
<li><strong>Servidor:</strong> el servicio que ofrece capacidades, local en tu equipo o remoto en internet.</li>
</ul>
<p>Un servidor puede ofrecer tres cosas, cada una con un “dueño” distinto: <strong>herramientas</strong> (acciones que el modelo decide ejecutar, como “crear tarea”), <strong>recursos</strong> (datos y contexto que la aplicación decide mostrar) y <strong>prompts</strong> (guiones listos que activa el usuario). La comunicación va por <code>stdio</code> (local) o por HTTP con streaming (remoto). En conexiones HTTP, la autorización sigue OAuth 2.1.</p>
<h3>Quién lo gobierna hoy</h3>
<p>El 9 de diciembre de 2025, Anthropic donó MCP a la Agentic AI Foundation, un fondo de la Linux Foundation cofundado por Anthropic, Block y OpenAI, con apoyo de Google, Microsoft y AWS. En la práctica dejó de ser “el protocolo de una empresa” y pasó a ser infraestructura compartida. La versión más reciente de la especificación (28/07/2026) volvió el protocolo sin estado, lo que facilita escalar servidores, oficializó las extensiones (como Tasks, para operaciones largas, y MCP Apps, para interfaces dentro de la conversación) y marcó Sampling, Roots y Logging como obsoletos, con eliminación posible solo desde el 28/07/2027.</p>
<h3>Adopción: qué es hecho y qué es cifra de blog</h3>
<p>En diciembre de 2025 Anthropic informó más de 10.000 servidores activos y más de 97 millones de descargas mensuales de los SDK. Esas cifras vienen de la propia creadora y no fueron auditadas por terceros. La investigación independiente es menos optimista sobre la calidad: un estudio de medición con 8.401 proyectos en seis marketplaces concluyó que más de la mitad eran de bajo valor o estaban abandonados.</p>
<h3>Lo que la ciencia ya encontró sobre seguridad</h3>
<p>La propia especificación admite que las herramientas “representan ejecución arbitraria de código” y que el protocolo, por sí solo, no puede imponer seguridad. Los estudios académicos confirman la advertencia:</p>
<ul>
<li>Un análisis de 1.899 servidores de código abierto (arXiv 2506.13538) identificó vulnerabilidades clásicas y categorías nuevas, ligadas al mantenimiento frágil y al flujo de control no determinista de los modelos.</li>
<li>Un estudio con 67.057 servidores en seis registros públicos (arXiv 2510.16558) mostró que la verificación de quién publica es débil, lo que abre espacio a servidores falsos o secuestrados.</li>
<li>El <strong>envenenamiento de herramientas</strong>, en que instrucciones maliciosas se esconden en la descripción de una herramienta y el modelo las obedece, fue señalado como la debilidad más común en los clientes probados (arXiv 2603.22489, siete clientes).</li>
</ul>
<p>En resumen: instalar un servidor MCP es como instalar una dependencia o una extensión del navegador. Corresponde la misma desconfianza.</p>`,
    zh: `<p>单独的 AI 模型只会聊天。要让它读取你的邮件、查询数据库或创建工单，就得有人把它接到这些系统上。多年来，每一次对接都是临时拼凑。<strong>MCP（Model Context Protocol）</strong>想终结这种局面：一个开放标准，让任何 AI 应用都能用同样的方式与任何工具对话。</p>
<h3>它解决的问题</h3>
<p>有 5 个 AI 应用和 20 个工具时，没有标准最多需要 100 种不同的集成；有了共同标准，只需 25 个部件：一边 5 个，另一边 20 个。逻辑和 USB-C 接口一样：一种形状，处处通用。Anthropic 在 2024 年 11 月 25 日发布 MCP 时就是这样论证的，创建者是 David Soria Parra 和 Justin Spahr-Summers。</p>
<h3>内部如何运作</h3>
<p>官方规范使用 JSON-RPC 2.0 消息，并借鉴了 Language Server Protocol（让代码编辑器能理解任何语言的标准）。其中有三种角色：</p>
<ul>
<li><strong>Host（宿主）：</strong>用户打开的 AI 应用（聊天窗口、代码编辑器），负责创建客户端并决定允许什么。</li>
<li><strong>Client（客户端）：</strong>宿主内部的连接器，始终只对应一个服务器。</li>
<li><strong>Server（服务器）：</strong>提供能力的服务，可以在本机运行，也可以在互联网上远程运行。</li>
</ul>
<p>服务器可以提供三类东西，各有不同的“控制者”：<strong>工具</strong>（由模型决定执行的操作，如“创建任务”）、<strong>资源</strong>（应用选择展示的数据和上下文）和<strong>提示</strong>（由用户触发的现成模板）。通信通过 <code>stdio</code>（本地）或流式 HTTP（远程）进行，HTTP 连接的授权遵循 OAuth 2.1。</p>
<h3>如今由谁主导</h3>
<p>2025 年 12 月 9 日，Anthropic 将 MCP 捐赠给 Agentic AI Foundation，这是 Linux Foundation 旗下的基金，由 Anthropic、Block 和 OpenAI 共同发起，Google、Microsoft 和 AWS 提供支持。实际上，它不再是“一家公司的协议”，而成了共享基础设施。最新规范（2026-07-28）让协议变为无状态，便于扩展服务器；正式确立了扩展机制（如用于长任务的 Tasks 和用于对话内界面的 MCP Apps）；并将 Sampling、Roots 和 Logging 标记为弃用，最早要到 2027 年 7 月 28 日之后才可能移除。</p>
<h3>采用情况：哪些是事实，哪些只是博客里的数字</h3>
<p>2025 年 12 月，Anthropic 称活跃服务器超过 1 万个，SDK 月下载量超过 9700 万次。这些数字来自创建者自己，未经第三方审计。独立研究对质量的评价则没那么乐观：一项覆盖六个市场、8401 个项目的测量研究发现，超过一半属于低价值或已被废弃。</p>
<h3>科学研究在安全方面的发现</h3>
<p>规范本身就承认，工具“相当于任意代码执行”，且协议本身无法强制保证安全。学术研究印证了这一警告：</p>
<ul>
<li>对 1899 个开源服务器的分析（arXiv 2506.13538）发现了传统漏洞，以及与维护不善和模型非确定性控制流相关的新类别。</li>
<li>对六个公共注册中心共 67057 个服务器的研究（arXiv 2510.16558）显示，对发布者的审核薄弱，为假冒或被劫持的服务器留下了空间。</li>
<li><strong>工具投毒</strong>（恶意指令藏在工具描述里，模型会照做）被指为受测客户端中最常见的弱点（arXiv 2603.22489，共七个客户端）。</li>
</ul>
<p>通俗地说：安装一个 MCP 服务器就像安装一个依赖库或浏览器扩展，需要同样的警惕。</p>`
  },
  take: {
    pt: "Para quem constrói produtos, o MCP muda a pergunta de “meu site tem API?” para “meu serviço sabe conversar com assistentes de IA?”. Para quem contrata, o cuidado é o mesmo de qualquer integração: dar a cada servidor só o acesso de que ele precisa e exigir confirmação humana antes de ações que não dá para desfazer.",
    en: "For people building products, MCP changes the question from “does my site have an API?” to “can my service talk to AI assistants?”. For people hiring, the care is the same as with any integration: give each server only the access it needs and require human confirmation before actions that cannot be undone.",
    es: "Para quien construye productos, MCP cambia la pregunta de “¿mi sitio tiene API?” a “¿mi servicio sabe conversar con asistentes de IA?”. Para quien contrata, el cuidado es el de cualquier integración: dar a cada servidor solo el acceso que necesita y exigir confirmación humana antes de acciones irreversibles.",
    zh: "对产品构建者来说，MCP 把问题从“我的网站有 API 吗？”变成“我的服务能与 AI 助手对话吗？”。对采购方来说，注意事项与任何集成相同：只给每个服务器它所需的权限，并在不可撤销的操作前要求人工确认。"
  },
  sources: [
    { label: "Anthropic: Introducing the Model Context Protocol", url: "https://www.anthropic.com/news/model-context-protocol", date: "25/11/2024" },
    { label: "Model Context Protocol: specification 2026-07-28", url: "https://modelcontextprotocol.io/specification/2026-07-28/index" },
    { label: "Anthropic: Donating MCP and establishing the Agentic AI Foundation", url: "https://anthropic.com/news/donating-the-model-context-protocol-and-establishing-of-the-agentic-ai-foundation", date: "09/12/2025" },
    { label: "Linux Foundation: formation of the Agentic AI Foundation", url: "https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation" },
    { label: "arXiv 2506.13538: Studying the Security and Maintainability of MCP Servers", url: "https://arxiv.org/abs/2506.13538" },
    { label: "arXiv 2509.25292: A Measurement Study of Model Context Protocol Ecosystem", url: "https://arxiv.org/abs/2509.25292" },
    { label: "arXiv 2510.16558: A First Look at the Security Issues in the MCP Ecosystem", url: "https://arxiv.org/abs/2510.16558" },
    { label: "arXiv 2603.22489: MCP Threat Modeling and Prompt Injection with Tool Poisoning", url: "https://arxiv.org/abs/2603.22489" },
    { label: "ACM: Model Context Protocol, Landscape, Security Threats, and Future Research Directions", url: "https://dl.acm.org/doi/10.1145/3796519" }
  ]
};

const sas = {
  slug: "service-as-software",
  art: `
<g transform="translate(200 200) scale(1.04) translate(-213 -200)">
<rect class="soft" x="34" y="160" width="80" height="80" rx="8" stroke-dasharray="5 7"/>
<path class="soft" d="M54 190h40M54 210h26"/>
<path class="flow" d="M124 200h26"/><path d="M150 188l12 12-12 12"/>
<polygon class="fill" points="210,165.5 249.1,229.9 170.9,229.9"/>
<circle class="solid pulse" cx="210" cy="203" r="6"/>
<path class="flow" d="M258 200h26"/><path d="M284 188l12 12-12 12"/>
<circle class="solid pop" cx="346" cy="200" r="46"/>
<path class="cut draw" pathLength="1" d="M326 202l14 14 28-30" stroke-width="5"/>
</g>`,
  figure: { svg: `<path class="soft" d="M320 20v190" stroke-dasharray="3 7"/><circle class="fill" cx="60" cy="70" r="16"/><path class="soft" d="M60 90V132"/><rect class="solid" x="51" y="136" width="18" height="18" rx="3"/><circle class="fill" cx="120" cy="70" r="16"/><path class="soft" d="M120 90V132"/><rect class="solid" x="111" y="136" width="18" height="18" rx="3"/><circle class="fill" cx="180" cy="70" r="16"/><path class="soft" d="M180 90V132"/><rect class="solid" x="171" y="136" width="18" height="18" rx="3"/><circle class="fill" cx="240" cy="70" r="16"/><path class="soft" d="M240 90V132"/><rect class="solid" x="231" y="136" width="18" height="18" rx="3"/><rect class="soft" x="385" y="55" width="30" height="30" rx="5" stroke-dasharray="4 5"/><path class="soft" d="M400 90V116"/><circle class="solid pop" style="animation-delay:0.00s" cx="400" cy="146" r="22"/><path class="cut draw" style="animation-delay:0.00s" pathLength="1" d="M391 147l6 6 12-13" stroke-width="3.5"/><rect class="soft" x="445" y="55" width="30" height="30" rx="5" stroke-dasharray="4 5"/><path class="soft" d="M460 90V116"/><circle class="solid pop" style="animation-delay:0.45s" cx="460" cy="146" r="22"/><path class="cut draw" style="animation-delay:0.45s" pathLength="1" d="M451 147l6 6 12-13" stroke-width="3.5"/><rect class="soft" x="505" y="55" width="30" height="30" rx="5" stroke-dasharray="4 5"/><path class="soft" d="M520 90V116"/><circle class="solid pop" style="animation-delay:0.90s" cx="520" cy="146" r="22"/><path class="cut draw" style="animation-delay:0.90s" pathLength="1" d="M511 147l6 6 12-13" stroke-width="3.5"/><rect class="soft" x="565" y="55" width="30" height="30" rx="5" stroke-dasharray="4 5"/><path class="soft" d="M580 90V116"/><circle class="solid pop" style="animation-delay:1.35s" cx="580" cy="146" r="22"/><path class="cut draw" style="animation-delay:1.35s" pathLength="1" d="M571 147l6 6 12-13" stroke-width="3.5"/>`, caption: {"pt":"À esquerda, a assinatura pesa em cada usuário, tenha trabalho feito ou não. À direita, só há cobrança quando o resultado aparece.","en":"On the left, the subscription weighs on every user, whether work gets done or not. On the right, you are charged only when the result shows up.","es":"A la izquierda, la suscripción pesa en cada usuario, haya trabajo hecho o no. A la derecha, solo se cobra cuando aparece el resultado.","zh":"左边：无论工作是否完成，订阅费都按每个用户计算。右边：只有结果出现时才收费。"} },
  date: "2026-12-03",
  tag: { pt: "Negócios e IA", en: "Business and AI", es: "Negocios e IA", zh: "商业与 AI" },
  title: {
    pt: "Service as Software: deixar de comprar a ferramenta e passar a comprar o resultado",
    en: "Service as Software: from buying the tool to buying the result",
    es: "Service as Software: dejar de comprar la herramienta y empezar a comprar el resultado",
    zh: "Service as Software：从购买工具到购买结果"
  },
  excerpt: {
    pt: "A tese de que agentes de IA vão transformar software em serviço, o que os dados e os estudos acadêmicos confirmam e o que ainda é aposta.",
    en: "The thesis that AI agents will turn software into service, what data and academic studies confirm, and what is still a bet.",
    es: "La tesis de que los agentes de IA convertirán el software en servicio, qué confirman los datos y los estudios académicos y qué sigue siendo una apuesta.",
    zh: "AI 智能体将把软件变成服务的观点：数据与学术研究证实了什么，哪些仍只是押注。"
  },
  body: {
    pt: `<p>Durante 20 anos, o modelo dominante foi o <strong>SaaS (Software as a Service)</strong>: você paga uma assinatura por usuário e usa a ferramenta para fazer o trabalho. A tese do <strong>Service as Software</strong> inverte isso: o fornecedor entrega o <em>trabalho feito</em>, e quem executa são agentes de IA. Em vez de vender um programa de contabilidade, vende-se a declaração de imposto pronta.</p>
<h3>De onde vem a ideia</h3>
<p>O termo foi popularizado pela Foundation Capital, fundo de venture capital do Vale do Silício, em textos de 2024. A definição deles é direta: no software, o cliente continua responsável por alcançar o resultado; no serviço, quem vende assume essa responsabilidade. O exemplo do texto: no lugar do QuickBooks, oferecer o serviço de impostos feito por um contador de IA.</p>
<h3>Por que investidores se empolgam: o argumento do orçamento</h3>
<p>Quase toda empresa tem orçamento de salários; poucas têm um grande orçamento de software. Se o agente de IA faz o trabalho de uma pessoa, ele disputa a verba de pessoal, que é muito maior. A Foundation Capital estimou uma oportunidade de cerca de US$ 4,6 trilhões em cinco anos (US$ 2,3 trilhões em salários e US$ 2,3 trilhões em serviços terceirizados). Vale cautela: o próprio texto não detalha como chegou aos valores, e quem faz a conta é um fundo que investe nessa tese.</p>
<h3>O que muda no preço</h3>
<p>Se o fornecedor entrega resultado, cobrar por usuário perde o sentido. O exemplo mais citado é o da Intercom: seu agente Fin cobra US$ 0,99 por resolução bem-sucedida. A pesquisa acadêmica já tenta explicar quando isso funciona:</p>
<ul>
<li>Um modelo econômico de Lobel, Sun e Wu (SSRN, 2026) conclui que cobrar só pelo sucesso compensa quando IA e humanos se <em>complementam</em>; quando um <em>substitui</em> o outro, a cobrança por uso vence.</li>
<li>Um levantamento empírico de páginas de preço (arXiv 2610.30701) achou só 1 de 52 ofertas “nativas de IA” com preço por resultado, quase sempre em atendimento ao cliente, onde “problema resolvido” é fácil de verificar.</li>
</ul>
<p>Ou seja: cobrar por resultado só é viável onde dá para provar, sem discussão, que o resultado aconteceu.</p>
<h3>O que os estudos dizem sobre o trabalho em si</h3>
<ul>
<li><strong>Stanford</strong> (Digital Economy Lab) perguntou a 1.500 trabalhadores sobre 844 tarefas em 104 ocupações. Resultado: querem automatizar o repetitivo, mas manter controle e supervisão.</li>
<li><strong>MIT CSAIL</strong>, ao estudar tarefas que envolvem visão computacional, estimou que só cerca de 23% dos salários pagos nessas tarefas seriam economicamente viáveis de automatizar. Não é um estudo sobre agentes, mas mostra que “dá para fazer” e “compensa fazer” são coisas diferentes.</li>
<li>O <strong>Remote Labor Index</strong> (arXiv 2510.26787) testou agentes em projetos reais de freelancers e registrou automação inferior a 3%.</li>
</ul>
<h3>As críticas que merecem atenção</h3>
<p>O analista Phil Wainewright (diginomica) argumenta que a substituição de trabalho humano é superestimada e as dificuldades, subestimadas, que parte dos processos é automatizável sem agentes novos e que agentes devem ser precificados pelo valor que geram, não pelo salário de quem “substituem”. A própria Foundation Capital admite que o modelo é “evolução do SaaS, não extinção”, e que humanos continuam desenhando fluxos e fazendo verificações.</p>`,
    en: `<p>For 20 years the dominant model was <strong>SaaS (Software as a Service)</strong>: you pay a subscription per user and use the tool to do the work. The <strong>Service as Software</strong> thesis flips that: the vendor delivers the <em>finished work</em>, and AI agents do it. Instead of selling accounting software, you sell the completed tax return.</p>
<h3>Where the idea comes from</h3>
<p>The term was popularized by Foundation Capital, a Silicon Valley venture fund, in 2024 essays. Their definition is straightforward: with software, the customer is still responsible for reaching the outcome; with a service, the seller takes that responsibility. The essay's example: instead of QuickBooks, offer tax services performed by an AI accountant.</p>
<h3>Why investors are excited: the budget argument</h3>
<p>Almost every company has a payroll budget; few have a big software budget. If an AI agent does a person's job, it competes for the far larger staffing budget. Foundation Capital estimated an opportunity of about $4.6 trillion over five years ($2.3 trillion in salaries and $2.3 trillion in outsourced services). Caution is due: the text itself does not detail how it reached the figures, and the one doing the math is a fund invested in this thesis.</p>
<h3>What changes in pricing</h3>
<p>If the vendor delivers a result, charging per user stops making sense. The most cited example is Intercom: its Fin agent charges $0.99 per successful resolution. Academic research is already trying to explain when this works:</p>
<ul>
<li>An economic model by Lobel, Sun and Wu (SSRN, 2026) concludes that pay-for-success wins when AI and humans <em>complement</em> each other; when one <em>substitutes</em> the other, usage-based pricing wins.</li>
<li>An empirical survey of pricing pages (arXiv 2610.30701) found only 1 of 52 “AI-native” offerings with outcome pricing, almost always in customer support, where “problem solved” is easy to verify.</li>
</ul>
<p>In other words: outcome pricing is only viable where you can prove, without argument, that the outcome happened.</p>
<h3>What studies say about the work itself</h3>
<ul>
<li><strong>Stanford</strong> (Digital Economy Lab) asked 1,500 workers about 844 tasks across 104 occupations. Result: they want to automate the repetitive, but keep control and oversight.</li>
<li><strong>MIT CSAIL</strong>, studying tasks involving computer vision, estimated that only about 23% of wages paid for those tasks would be economically viable to automate. It is not a study of agents, but it shows that “can be done” and “is worth doing” are different things.</li>
<li>The <strong>Remote Labor Index</strong> (arXiv 2510.26787) tested agents on real freelance projects and recorded automation below 3%.</li>
</ul>
<h3>The critiques worth your attention</h3>
<p>Analyst Phil Wainewright (diginomica) argues that labor replacement is overestimated and the difficulties underestimated, that some processes could be automated without new agents, and that agents should be priced by the value they create, not by the salary of whoever they “replace”. Foundation Capital itself admits the model is “an evolution of SaaS, not extinction”, and that humans still design workflows and do checks.</p>`,
    es: `<p>Durante 20 años el modelo dominante fue el <strong>SaaS (Software as a Service)</strong>: pagas una suscripción por usuario y usas la herramienta para hacer el trabajo. La tesis de <strong>Service as Software</strong> lo invierte: el proveedor entrega el <em>trabajo hecho</em> y quienes lo ejecutan son agentes de IA. En vez de vender un programa de contabilidad, se vende la declaración de impuestos lista.</p>
<h3>De dónde viene la idea</h3>
<p>El término fue popularizado por Foundation Capital, un fondo de capital de riesgo de Silicon Valley, en textos de 2024. Su definición es directa: en el software, el cliente sigue siendo responsable de lograr el resultado; en el servicio, quien vende asume esa responsabilidad. El ejemplo del texto: en lugar de QuickBooks, ofrecer el servicio de impuestos realizado por un contador de IA.</p>
<h3>Por qué se entusiasman los inversores: el argumento del presupuesto</h3>
<p>Casi toda empresa tiene presupuesto de salarios; pocas tienen un gran presupuesto de software. Si el agente de IA hace el trabajo de una persona, compite por la partida de personal, mucho mayor. Foundation Capital estimó una oportunidad de unos US$ 4,6 billones en cinco años (US$ 2,3 billones en salarios y US$ 2,3 billones en servicios externalizados). Conviene la cautela: el propio texto no detalla cómo llegó a las cifras, y quien hace la cuenta es un fondo que invierte en esta tesis.</p>
<h3>Qué cambia en el precio</h3>
<p>Si el proveedor entrega un resultado, cobrar por usuario pierde sentido. El ejemplo más citado es Intercom: su agente Fin cobra US$ 0,99 por resolución exitosa. La investigación académica ya intenta explicar cuándo funciona:</p>
<ul>
<li>Un modelo económico de Lobel, Sun y Wu (SSRN, 2026) concluye que cobrar solo por el éxito conviene cuando IA y humanos se <em>complementan</em>; cuando uno <em>sustituye</em> al otro, gana el cobro por uso.</li>
<li>Un relevamiento empírico de páginas de precios (arXiv 2610.30701) halló solo 1 de 52 ofertas “nativas de IA” con precio por resultado, casi siempre en atención al cliente, donde “problema resuelto” es fácil de verificar.</li>
</ul>
<p>Es decir: cobrar por resultado solo es viable donde se puede probar, sin discusión, que el resultado ocurrió.</p>
<h3>Qué dicen los estudios sobre el trabajo en sí</h3>
<ul>
<li><strong>Stanford</strong> (Digital Economy Lab) preguntó a 1.500 trabajadores sobre 844 tareas en 104 ocupaciones. Resultado: quieren automatizar lo repetitivo, pero mantener control y supervisión.</li>
<li><strong>MIT CSAIL</strong>, al estudiar tareas con visión por computadora, estimó que solo cerca del 23% de los salarios pagados en esas tareas sería económicamente viable automatizar. No es un estudio sobre agentes, pero muestra que “se puede hacer” y “conviene hacerlo” son cosas distintas.</li>
<li>El <strong>Remote Labor Index</strong> (arXiv 2510.26787) probó agentes en proyectos reales de freelancers y registró una automatización inferior al 3%.</li>
</ul>
<h3>Las críticas que merecen atención</h3>
<p>El analista Phil Wainewright (diginomica) sostiene que la sustitución de trabajo humano está sobrestimada y las dificultades subestimadas, que parte de los procesos podría automatizarse sin agentes nuevos y que los agentes deben tarificarse por el valor que generan, no por el salario de quien “reemplazan”. La propia Foundation Capital admite que el modelo es “una evolución del SaaS, no su extinción”, y que los humanos siguen diseñando flujos y haciendo verificaciones.</p>`,
    zh: `<p>20 年来，主流模式是 <strong>SaaS（软件即服务）</strong>：按用户付订阅费，用工具自己完成工作。<strong>Service as Software（服务即软件）</strong>的观点则把它倒过来：供应商交付的是<em>做完的工作</em>，执行者是 AI 智能体。不是卖会计软件，而是卖一份办好的报税结果。</p>
<h3>这个想法从哪来</h3>
<p>这个说法由硅谷风险投资机构 Foundation Capital 在 2024 年的文章中推广。他们的定义很直接：软件模式下，客户仍要自己负责达成结果；服务模式下，由卖方承担这一责任。文中的例子：不卖 QuickBooks，而是提供由 AI 会计完成的报税服务。</p>
<h3>投资人为何兴奋：预算论</h3>
<p>几乎每家公司都有人员薪资预算，却很少有庞大的软件预算。如果 AI 智能体能做一个人的工作，它争夺的就是规模大得多的人力预算。Foundation Capital 估计五年内的机会约为 4.6 万亿美元（2.3 万亿薪资加 2.3 万亿外包服务）。需要保持谨慎：原文没有详细说明数字如何得出，而且算这笔账的是一家押注该观点的基金。</p>
<h3>定价会怎么变</h3>
<p>如果供应商交付的是结果，按用户收费就没有意义了。最常被引用的例子是 Intercom：其智能体 Fin 每成功解决一次问题收费 0.99 美元。学术研究已经在尝试解释这何时行得通：</p>
<ul>
<li>Lobel、Sun 和 Wu 的经济学模型（SSRN，2026）得出：当 AI 与人类<em>互补</em>时，按成功付费更优；当一方<em>替代</em>另一方时，按使用量付费更优。</li>
<li>一项对定价页面的实证调查（arXiv 2610.30701）发现，52 个“AI 原生”产品中只有 1 个采用按结果定价，且几乎都在客户服务领域，因为“问题已解决”很容易验证。</li>
</ul>
<p>换言之：只有在能毫无争议地证明结果已经发生的地方，按结果收费才可行。</p>
<h3>研究如何看待工作本身</h3>
<ul>
<li><strong>斯坦福</strong>（Digital Economy Lab）就 104 种职业的 844 项任务询问了 1500 名工作者。结果：他们希望把重复性工作自动化，但保留控制与监督。</li>
<li><strong>MIT CSAIL</strong> 研究涉及计算机视觉的任务，估计这些任务所支付的工资中，只有约 23% 在经济上值得自动化。这并非针对智能体的研究，但说明“能做到”和“值得做”是两回事。</li>
<li><strong>Remote Labor Index</strong>（arXiv 2510.26787）在真实的自由职业项目上测试智能体，自动化率低于 3%。</li>
</ul>
<h3>值得重视的批评</h3>
<p>分析师 Phil Wainewright（diginomica）认为，替代人力的效果被高估而困难被低估；部分流程不需要新的智能体就能自动化；智能体应按其创造的价值定价，而不是按它们“取代”的人的薪水。Foundation Capital 自己也承认，这一模式是“SaaS 的演进，而不是灭亡”，人类仍需设计流程并做检查。</p>`
  },
  take: {
    pt: "Minha leitura como desenvolvedor front-end: se o agente faz o trabalho, a interface deixa de ser o lugar onde se opera e vira o lugar onde se confia, com aprovar, corrigir, auditar e entender o que foi feito. E o MCP, tema do outro texto, é a tubulação que deixa esses agentes agirem em sistemas reais. Minha aposta é um mercado híbrido, com assinatura base e cobrança por resultado só onde o resultado é verificável.",
    en: "My take as a front-end developer: if the agent does the work, the interface stops being where you operate and becomes where you trust: approving, correcting, auditing and understanding what was done. And MCP, the subject of the other post, is the plumbing that lets those agents act on real systems. My bet is a hybrid market, with a base subscription and outcome pricing only where the outcome is verifiable.",
    es: "Mi lectura como desarrollador front-end: si el agente hace el trabajo, la interfaz deja de ser el lugar donde se opera y pasa a ser el lugar donde se confía: aprobar, corregir, auditar y entender lo que se hizo. Y MCP, tema del otro texto, es la tubería que permite a esos agentes actuar en sistemas reales. Mi apuesta es un mercado híbrido, con suscripción base y cobro por resultado solo donde el resultado es verificable.",
    zh: "作为前端开发者，我的看法是：如果智能体做了工作，界面就不再是操作的地方，而是建立信任的地方：批准、修正、审计并理解做了什么。而另一篇文章的主题 MCP，正是让这些智能体能在真实系统中行动的管道。我的判断是混合型市场：基础订阅加上仅在结果可验证之处的按结果收费。"
  },
  sources: [
    { label: "Foundation Capital: AI leads a service-as-software paradigm shift", url: "https://foundationcapital.com/ai-service-as-software/" },
    { label: "Foundation Capital: A system of agents brings service-as-software to life", url: "https://foundationcapital.com/system-of-agents" },
    { label: "diginomica: The future of SaaS in a world of AI agents, part 2", url: "https://diginomica.com/future-saas-world-ai-agents-part-2-product", date: "31/12/2024" },
    { label: "Lobel, Sun, Wu: Pricing AI as a Service (SSRN)", url: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6254459" },
    { label: "arXiv 2610.30701: From Tokens to Credits to Outcomes", url: "https://arxiv.org/abs/2610.30701" },
    { label: "Podolski: Pricing AI Software Services (SSRN)", url: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6839858" },
    { label: "Stanford Digital Economy Lab: Future of Work with AI Agents", url: "https://digitaleconomy.stanford.edu/publication/future-of-work-with-ai-agents-auditing-automation-and-augmentation-potential-across-the-u-s-workforce/" },
    { label: "MIT CSAIL: economic limits to job automation", url: "https://www.csail.mit.edu/news/rethinking-ais-impact-mit-csail-study-reveals-economic-limits-job-automation" },
    { label: "arXiv 2510.26787: Remote Labor Index", url: "https://arxiv.org/abs/2510.26787" }
  ]
};

fs.writeFileSync(path.join(__dirname, "posts.json"), JSON.stringify([require("./post-telas-geradas.js"), require("./post-meetings.js"), require("./post-obsidian.js"), require("./post-ifa.js"), mcp, sas], null, 2), "utf8");
console.log("posts.json ok");
