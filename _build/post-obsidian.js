/* Post: Claude dentro do Obsidian. Importado por posts.js. Arte: ilustracao 03 do pacote de ilustracoes. */
const fs = require("fs"), path = require("path");
const tri = (cx, cy, k = 1) => `${cx},${cy - 30 * k} ${cx + 34 * k},${cy + 26 * k} ${cx - 34 * k},${cy + 26 * k}`;
const art = fs.readFileSync(path.join(__dirname, "art-obsidian.txt"), "utf8");

// figura: vault (so leitura) -> agente -> pasta propria do agente -> voce promove (check)
let fig = "";
[0, 8, 16].forEach(d => { fig += `<rect class="fill" x="${44 + d}" y="${70 + d}" width="78" height="56" rx="8"/>`; });
fig += `<path class="soft" d="M70 106h40M70 120h28" transform="translate(16 16)"/>`;
fig += `<path class="soft" d="M160 130H196"/><path class="flow" d="M160 130H196"/>`;
fig += `<polygon class="fill" points="${tri(250, 130, 1)}"/><circle class="solid pulse" cx="250" cy="134" r="5"/>`;
fig += `<path class="soft" d="M296 130H336"/><path class="flow" style="animation-delay:-.6s" d="M296 130H336"/>`;
fig += `<rect class="soft" x="342" y="92" width="96" height="76" rx="10" stroke-dasharray="5 6"/><path class="soft" d="M362 120h56M362 138h38"/>`;
fig += `<path class="soft" d="M444 130H492"/><path class="flow" style="animation-delay:-1s" d="M444 130H492"/>`;
fig += `<circle class="fill" cx="540" cy="130" r="30"/><circle class="solid" cx="540" cy="130" r="6"/>`;
fig += `<circle class="solid pop" cx="574" cy="98" r="15"/><path class="cut draw" pathLength="1" d="M567 98l5 5 9-10" stroke-width="3"/>`;

module.exports = {
  slug: "claude-dentro-do-obsidian",
  date: "2026-12-04",
  art,
  figure: {
    svg: fig,
    caption: {
      pt: "Um jeito sensato de começar: o agente lê o vault, escreve só na pasta dele, e você decide o que entra nas suas anotações.",
      en: "A sensible way to start: the agent reads the vault, writes only in its own folder, and you decide what goes into your notes.",
      es: "Una forma sensata de empezar: el agente lee el vault, escribe solo en su propia carpeta y tú decides qué entra en tus notas.",
      zh: "稳妥的起步方式：智能体读取笔记库，只在它自己的文件夹里写入，由你决定哪些内容进入你的笔记。"
    }
  },
  tag: { pt: "Ferramentas", en: "Tools", es: "Herramientas", zh: "工具" },
  title: {
    pt: "Claude dentro do Obsidian, e o que isso muda nas suas anotações",
    en: "Claude inside Obsidian, and what it changes in your notes",
    es: "Claude dentro de Obsidian y lo que cambia en tus notas",
    zh: "在 Obsidian 里用 Claude，以及它对你笔记的改变"
  },
  excerpt: {
    pt: "Ligar um agente de IA ao seu vault é fácil. A pergunta que importa é o que você deixa ele fazer lá dentro.",
    en: "Connecting an AI agent to your vault is easy. The question that matters is what you let it do in there.",
    es: "Conectar un agente de IA a tu vault es fácil. La pregunta que importa es qué le dejas hacer allí dentro.",
    zh: "把 AI 智能体接入你的笔记库很容易。重要的问题是：你让它在里面做什么。"
  },
  body: {
    pt: `<p>Quem usa o Obsidian conhece a promessa do segundo cérebro: anotações em arquivos Markdown, ligadas por links, que deveriam virar um mapa do que você sabe. Na prática, a maioria dos vaults vira um depósito. A gente anota, não relê, e o mapa nunca aparece.</p>
<p>Em 2026, ligar um agente de IA a esse depósito virou moda. A ideia é simples: se as anotações são só arquivos de texto numa pasta, um agente consegue ler tudo, achar conexões, resumir, organizar e escrever de volta. Kenneth Reitz descreveu a experiência num ensaio de março de 2026 cujo título resume o entusiasmo: “um segundo cérebro que pensa de volta”.</p>
<h3>Como a conexão funciona hoje</h3>
<p>Existem dois caminhos principais. O primeiro é rodar o <strong>Claude Code</strong> direto na pasta do vault. Ele lê e escreve os arquivos Markdown como faria num repositório de código, e um arquivo <code>CLAUDE.md</code> na raiz explica as regras da casa: a estrutura de pastas, o formato das notas e o que ele pode ou não mexer.</p>
<p>O segundo caminho é o <strong>MCP</strong>, o protocolo que conecta aplicativos de IA a ferramentas externas (assunto de outro texto aqui no blog). Aparece um detalhe curioso: o Obsidian lançou uma linha de comando oficial na versão 1.12, em fevereiro de 2026, mas, até onde consegui confirmar, não tem servidor MCP próprio. O que conecta o vault a um agente vem da comunidade, e isso tem consequência. O MCP Tools, um dos plugins mais conhecidos, foi arquivado, e quem dependia dele precisou migrar. Já o plugin Local REST API passou a ter um servidor MCP embutido a partir da versão 4.0, com ferramentas que incluem apagar notas e executar comandos.</p>
<p>Essa última informação merece uma pausa.</p>
<h3>O problema de dar a chave da casa</h3>
<p>Um vault costuma guardar o que a pessoa tem de mais pessoal e mais estratégico: ideias de projeto, anotações de reunião, rascunhos, às vezes dados de clientes. Dar a um agente permissão para ler tudo isso já é uma decisão. Dar permissão para apagar e executar comandos é outra.</p>
<p>E existe um risco menos óbvio. Muita gente usa o Obsidian para guardar trechos de páginas da web, e-mails e documentos de terceiros. Um agente que lê esse conteúdo pode encontrar ali instruções escondidas, o mesmo tipo de injeção de prompt que já afetou agentes de programação em repositórios públicos. O texto que você salvou para ler depois pode virar uma ordem para o agente.</p>
<h3>Um jeito sensato de começar</h3>
<p>Nada disso é motivo para não usar. É motivo para usar com algumas regras:</p>
<ul>
<li><strong>Comece só com leitura.</strong> Deixe o agente buscar, resumir e sugerir conexões antes de deixar que ele escreva.</li>
<li><strong>Dê a ele uma pasta própria.</strong> Tudo o que o agente cria vai para uma pasta separada, e você decide o que promove para o resto do vault.</li>
<li><strong>Versione o vault.</strong> Um repositório Git na pasta permite ver exatamente o que mudou e voltar atrás.</li>
<li><strong>Não guarde segredos lá.</strong> Senhas, chaves e dados sensíveis de terceiros não deveriam estar em anotações, com ou sem agente.</li>
<li><strong>Escreva o <code>CLAUDE.md</code> com cuidado.</strong> Ele é o contrato entre você e o agente. Quanto mais claro, menos surpresa.</li>
</ul>
<h3>O uso que mais vale a pena</h3>
<p>O melhor uso que eu enxergo não é o agente escrever notas por você. É ele ajudar a registrar o <em>porquê</em> das coisas: por que você tomou uma decisão num projeto, quais alternativas descartou, o que aprendeu com um erro. Esse tipo de registro é exatamente o que falta na maioria dos times e dos projetos pessoais, e é o que a pesquisadora Margaret-Anne Storey chama de <strong>dívida de intenção</strong>. Um agente que pergunta “por que você fez assim?” e guarda a resposta num lugar que você controla pode ser mais útil do que um agente que escreve muito.</p>
<h3>Nota de honestidade</h3>
<p>O ecossistema de integrações do Obsidian com IA muda rápido, e boa parte do que se sabe sobre plugins vem de comparativos e páginas da comunidade, sem auditoria independente. Plugins são mantidos por voluntários e podem ser abandonados, como aconteceu com o MCP Tools; o Local REST API, por exemplo, já passou da versão 5. Eu não cito aqui o número exato de servidores nem de ferramentas, porque não consegui confirmá-los. Antes de instalar qualquer servidor MCP, vale ler o que ele pede de permissão.</p>`,
    en: `<p>Anyone who uses Obsidian knows the promise of the second brain: notes in Markdown files, tied together by links, that should become a map of what you know. In practice, most vaults become a warehouse. We write things down, never reread them, and the map never shows up.</p>
<p>In 2026, connecting an AI agent to that warehouse became a trend. The idea is simple: if notes are just text files in a folder, an agent can read everything, find connections, summarize, organize and write back. Kenneth Reitz described the experience in a March 2026 essay whose title captures the enthusiasm: “a second brain that thinks back”.</p>
<h3>How the connection works today</h3>
<p>There are two main paths. The first is to run <strong>Claude Code</strong> directly in the vault folder. It reads and writes the Markdown files the way it would in a code repository, and a <code>CLAUDE.md</code> file at the root explains the house rules: the folder structure, the note format and what it may or may not touch.</p>
<p>The second path is <strong>MCP</strong>, the protocol that connects AI apps to external tools (the subject of another post on this blog). A curious detail: Obsidian released an official command line in version 1.12, in February 2026, but as far as I could confirm it has no MCP server of its own. What connects the vault to an agent comes from the community, and that has consequences. MCP Tools, one of the best-known plugins, was archived, and people who depended on it had to migrate. The Local REST API plugin gained a built-in MCP server from version 4.0, with tools that include deleting notes and running commands.</p>
<p>That last piece of information deserves a pause.</p>
<h3>The problem with handing over the house keys</h3>
<p>A vault usually holds the most personal and strategic things a person has: project ideas, meeting notes, drafts, sometimes client data. Giving an agent permission to read all of that is already a decision. Giving it permission to delete and run commands is another.</p>
<p>And there is a less obvious risk. Many people use Obsidian to keep clippings of web pages, emails and third-party documents. An agent reading that content may find hidden instructions in it, the same kind of prompt injection that has already affected coding agents in public repositories. The text you saved to read later can become an order to the agent.</p>
<h3>A sensible way to start</h3>
<p>None of this is a reason not to use it. It is a reason to use it with a few rules:</p>
<ul>
<li><strong>Start read-only.</strong> Let the agent search, summarize and suggest connections before letting it write.</li>
<li><strong>Give it its own folder.</strong> Everything the agent creates goes to a separate folder, and you decide what to promote to the rest of the vault.</li>
<li><strong>Version the vault.</strong> A Git repository in the folder lets you see exactly what changed and roll back.</li>
<li><strong>Do not keep secrets there.</strong> Passwords, keys and third parties' sensitive data should not be in notes, with or without an agent.</li>
<li><strong>Write <code>CLAUDE.md</code> carefully.</strong> It is the contract between you and the agent. The clearer it is, the fewer surprises.</li>
</ul>
<h3>The use that is worth the most</h3>
<p>The best use I can see is not the agent writing notes for you. It is the agent helping record the <em>why</em> of things: why you made a decision on a project, which alternatives you discarded, what you learned from a mistake. That kind of record is exactly what most teams and personal projects lack, and it is what researcher Margaret-Anne Storey calls <strong>intent debt</strong>. An agent that asks “why did you do it this way?” and stores the answer somewhere you control can be more useful than an agent that writes a lot.</p>
<h3>A note on honesty</h3>
<p>The ecosystem of Obsidian AI integrations changes fast, and much of what is known about plugins comes from comparisons and community pages, without independent audit. Plugins are maintained by volunteers and can be abandoned, as happened with MCP Tools; Local REST API, for instance, is already past version 5. I do not cite the exact number of servers or tools here because I could not confirm them. Before installing any MCP server, read what permissions it asks for.</p>`,
    es: `<p>Quien usa Obsidian conoce la promesa del segundo cerebro: notas en archivos Markdown, unidas por enlaces, que deberían convertirse en un mapa de lo que sabes. En la práctica, la mayoría de los vaults acaban siendo un depósito. Anotamos, no releemos y el mapa nunca aparece.</p>
<p>En 2026, conectar un agente de IA a ese depósito se volvió moda. La idea es simple: si las notas son solo archivos de texto en una carpeta, un agente puede leerlo todo, encontrar conexiones, resumir, organizar y volver a escribir. Kenneth Reitz describió la experiencia en un ensayo de marzo de 2026 cuyo título resume el entusiasmo: “un segundo cerebro que piensa de vuelta”.</p>
<h3>Cómo funciona la conexión hoy</h3>
<p>Hay dos caminos principales. El primero es ejecutar <strong>Claude Code</strong> directamente en la carpeta del vault. Lee y escribe los archivos Markdown como lo haría en un repositorio de código, y un archivo <code>CLAUDE.md</code> en la raíz explica las reglas de la casa: la estructura de carpetas, el formato de las notas y lo que puede o no tocar.</p>
<p>El segundo camino es <strong>MCP</strong>, el protocolo que conecta aplicaciones de IA con herramientas externas (tema de otro texto de este blog). Hay un detalle curioso: Obsidian lanzó una línea de comandos oficial en la versión 1.12, en febrero de 2026, pero, hasta donde pude confirmar, no tiene servidor MCP propio. Lo que conecta el vault con un agente viene de la comunidad, y eso tiene consecuencias. MCP Tools, uno de los plugins más conocidos, fue archivado, y quien dependía de él tuvo que migrar. El plugin Local REST API pasó a tener un servidor MCP integrado desde la versión 4.0, con herramientas que incluyen borrar notas y ejecutar comandos.</p>
<p>Esa última información merece una pausa.</p>
<h3>El problema de entregar la llave de la casa</h3>
<p>Un vault suele guardar lo más personal y estratégico que tiene una persona: ideas de proyectos, notas de reuniones, borradores, a veces datos de clientes. Dar a un agente permiso para leer todo eso ya es una decisión. Darle permiso para borrar y ejecutar comandos es otra.</p>
<p>Y existe un riesgo menos obvio. Mucha gente usa Obsidian para guardar fragmentos de páginas web, correos y documentos de terceros. Un agente que lee ese contenido puede encontrar instrucciones ocultas, el mismo tipo de inyección de prompt que ya afectó a agentes de programación en repositorios públicos. El texto que guardaste para leer después puede convertirse en una orden para el agente.</p>
<h3>Una forma sensata de empezar</h3>
<p>Nada de esto es motivo para no usarlo. Es motivo para usarlo con algunas reglas:</p>
<ul>
<li><strong>Empieza solo con lectura.</strong> Deja que el agente busque, resuma y sugiera conexiones antes de dejarle escribir.</li>
<li><strong>Dale una carpeta propia.</strong> Todo lo que el agente crea va a una carpeta aparte, y tú decides qué pasas al resto del vault.</li>
<li><strong>Versiona el vault.</strong> Un repositorio Git en la carpeta permite ver exactamente qué cambió y volver atrás.</li>
<li><strong>No guardes secretos allí.</strong> Contraseñas, claves y datos sensibles de terceros no deberían estar en notas, con o sin agente.</li>
<li><strong>Escribe el <code>CLAUDE.md</code> con cuidado.</strong> Es el contrato entre tú y el agente. Cuanto más claro, menos sorpresas.</li>
</ul>
<h3>El uso que más vale la pena</h3>
<p>El mejor uso que veo no es que el agente escriba notas por ti. Es que ayude a registrar el <em>porqué</em> de las cosas: por qué tomaste una decisión en un proyecto, qué alternativas descartaste, qué aprendiste de un error. Ese tipo de registro es justo lo que falta en la mayoría de los equipos y proyectos personales, y es lo que la investigadora Margaret-Anne Storey llama <strong>deuda de intención</strong>. Un agente que pregunta “¿por qué lo hiciste así?” y guarda la respuesta en un lugar que controlas puede ser más útil que uno que escribe mucho.</p>
<h3>Nota de honestidad</h3>
<p>El ecosistema de integraciones de Obsidian con IA cambia rápido, y buena parte de lo que se sabe sobre plugins viene de comparativas y páginas de la comunidad, sin auditoría independiente. Los plugins los mantienen voluntarios y pueden abandonarse, como ocurrió con MCP Tools; Local REST API, por ejemplo, ya pasó de la versión 5. No cito aquí el número exacto de servidores ni de herramientas porque no pude confirmarlos. Antes de instalar cualquier servidor MCP, conviene leer qué permisos pide.</p>`,
    zh: `<p>用过 Obsidian 的人都知道“第二大脑”的承诺：用链接串起来的 Markdown 笔记，本应成为你所知内容的地图。实际上，大多数笔记库只是个仓库。我们记下来，却不再回看，地图也就从未出现。</p>
<p>2026 年，把 AI 智能体接到这个仓库上成了潮流。想法很简单：既然笔记只是文件夹里的文本文件，智能体就能读取全部内容、发现关联、做摘要、整理，并写回去。Kenneth Reitz 在 2026 年 3 月的一篇文章里描述了这种体验，标题概括了那份热情：“会反过来思考的第二大脑”。</p>
<h3>现在的连接方式</h3>
<p>主要有两条路。第一条是直接在笔记库文件夹里运行 <strong>Claude Code</strong>。它像处理代码仓库一样读写 Markdown 文件，根目录的 <code>CLAUDE.md</code> 文件则说明规矩：文件夹结构、笔记格式，以及哪些能动、哪些不能动。</p>
<p>第二条是 <strong>MCP</strong>，即把 AI 应用连接到外部工具的协议（本博客另有文章专门讲）。有个有趣的细节：Obsidian 在 2026 年 2 月的 1.12 版本推出了官方命令行，但据我能确认的，它没有自己的 MCP 服务器。把笔记库连到智能体的东西都来自社区，这会带来后果。最知名的插件之一 MCP Tools 已被归档，依赖它的人只能迁移。而 Local REST API 插件从 4.0 版本起内置了 MCP 服务器，其工具包括删除笔记和执行命令。</p>
<p>最后这一点值得停下来想一想。</p>
<h3>把家门钥匙交出去的问题</h3>
<p>笔记库通常存放着一个人最私人、最有战略价值的东西：项目想法、会议记录、草稿，有时还有客户数据。允许智能体读取这一切本身就是一个决定；允许它删除和执行命令，则是另一个决定。</p>
<p>还有一个不那么明显的风险。很多人用 Obsidian 保存网页摘录、邮件和第三方文档。读取这些内容的智能体可能会发现其中隐藏的指令，这与已经影响过公开仓库中编程智能体的提示注入是同一类问题。你存下来准备以后看的文字，可能变成给智能体的命令。</p>
<h3>稳妥的起步方式</h3>
<p>这些都不是不用的理由，而是带着一些规矩去用的理由：</p>
<ul>
<li><strong>先只读。</strong>先让智能体搜索、总结、建议关联，再考虑让它写入。</li>
<li><strong>给它专属文件夹。</strong>智能体创建的一切都放进单独的文件夹，由你决定把什么提升到笔记库的其余部分。</li>
<li><strong>给笔记库做版本管理。</strong>文件夹里的 Git 仓库能让你看清改了什么，并随时回退。</li>
<li><strong>不要在里面存机密。</strong>密码、密钥和第三方敏感数据不该放在笔记里，无论有没有智能体。</li>
<li><strong>认真写 <code>CLAUDE.md</code>。</strong>它是你和智能体之间的契约，写得越清楚，意外越少。</li>
</ul>
<h3>最值得的用法</h3>
<p>我看到的最佳用法，不是让智能体替你写笔记，而是帮你记录事情的<em>原因</em>：你为什么在项目里做了某个决定、放弃了哪些方案、从错误中学到了什么。大多数团队和个人项目恰恰缺少这类记录，也就是研究者 Margaret-Anne Storey 所说的<strong>意图债务</strong>。一个会问“你为什么这样做？”并把答案存在你能掌控之处的智能体，可能比一个写很多的智能体更有用。</p>
<h3>诚实说明</h3>
<p>Obsidian 与 AI 的集成生态变化很快，关于插件的许多信息来自对比文章和社区页面，没有独立审计。插件由志愿者维护，可能被放弃，MCP Tools 就是例子；比如 Local REST API 已经超过 5 版本。我没有在此引用服务器和工具的确切数量，因为无法确认。安装任何 MCP 服务器之前，请先看看它要求哪些权限。</p>`
  },
  take: {
    pt: "Ligar o Claude ao Obsidian é uma das coisas mais úteis que dá para fazer com IA hoje, desde que você trate o agente como um assistente com acesso limitado, e não como alguém com a chave da casa. Anotação é patrimônio. Vale proteger como tal.",
    en: "Connecting Claude to Obsidian is one of the most useful things you can do with AI today, as long as you treat the agent as an assistant with limited access, not someone holding the keys to the house. Notes are an asset. They deserve to be protected as one.",
    es: "Conectar Claude a Obsidian es una de las cosas más útiles que se pueden hacer hoy con IA, siempre que trates al agente como un asistente con acceso limitado y no como alguien con la llave de la casa. Las notas son patrimonio. Conviene protegerlas como tal.",
    zh: "把 Claude 接入 Obsidian 是当下用 AI 能做的最有用的事之一，前提是把智能体当作权限有限的助手，而不是握着家门钥匙的人。笔记是资产，值得像对待资产一样保护。"
  },
  sources: [
    { label: "Reitz: Obsidian Vaults & Claude Code, A Second Brain That Thinks Back", url: "https://kennethreitz.org/essays/2026-03-06-obsidian_vaults_and_claude_code", date: "06/03/2026" },
    { label: "Obsidian: Help, command line interface (CLI)", url: "https://obsidian.md/help/cli" },
    { label: "Obsidian: changelog desktop v1.12.4", url: "https://obsidian.md/changelog/2026-02-27-desktop-v1.12.4/", date: "27/02/2026" },
    { label: "GitHub: coddingtonbear/obsidian-local-rest-api", url: "https://github.com/coddingtonbear/obsidian-local-rest-api" },
    { label: "GitHub: jacksteamdev/obsidian-mcp-tools (projeto arquivado)", url: "https://github.com/jacksteamdev/obsidian-mcp-tools" },
    { label: "i-SCOOP: Obsidian MCP connectors", url: "https://www.i-scoop.eu/obsidian-mcp-connectors/" },
    { label: "Storey: From Technical Debt to Cognitive and Intent Debt (arXiv 2603.22106)", url: "https://arxiv.org/abs/2603.22106" }
  ]
};
