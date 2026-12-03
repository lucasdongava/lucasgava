/* Post: interface para agentes. Importado por posts.js */
const tri = (cx, cy, k = 1) => `${cx},${cy - 30 * k} ${cx + 34 * k},${cy + 26 * k} ${cx - 34 * k},${cy + 26 * k}`;

const art = `
<path class="soft" d="M80 125 150 170M250 235 320 275M150 235 90 285"/>
<path class="flow" d="M80 125 150 170"/><path class="flow" style="animation-delay:-.6s" d="M250 235 320 275"/>
<polygon class="fill" points="${tri(80, 95, 1)}"/>
<circle class="solid pulse" cx="80" cy="99" r="5"/>
<rect class="fill" x="120" y="140" width="160" height="120" rx="12"/>
<path class="soft" d="M148 178h90M148 200h104M148 222h64"/>
<rect class="solid" x="148" y="158" width="14" height="10" rx="2"/>
<circle class="fill" cx="80" cy="305" r="26"/>
<path d="M88 296 76 305 88 314M76 305h18a8 8 0 0 1 0 16"/>
<circle class="solid pop" cx="322" cy="305" r="36"/>
<path class="cut draw" pathLength="1" d="M305 306l12 12 24-26" stroke-width="5"/>`;

let fig = "";
// agente propoe -> cartao da acao -> aprovar / desfazer ; abaixo, linha de passos ja feitos
fig += `<polygon class="fill" points="${tri(64, 105, 1)}"/><circle class="solid pulse" cx="64" cy="109" r="5"/>`;
fig += `<path class="soft" d="M104 105H150"/><path class="flow" d="M104 105H150"/>`;
fig += `<rect class="fill" x="156" y="45" width="210" height="120" rx="12"/>`;
fig += `<rect class="solid" x="178" y="66" width="14" height="10" rx="2"/><path class="soft" d="M178 98h120M178 120h150M178 142h84"/>`;
fig += `<path class="soft" d="M366 85 430 70M366 125 430 140"/><path class="flow" d="M366 85 430 70"/><path class="flow" style="animation-delay:-.7s" d="M366 125 430 140"/>`;
fig += `<circle class="solid pop" cx="470" cy="66" r="30"/><path class="cut draw" pathLength="1" d="M456 67l9 9 17-19" stroke-width="4"/>`;
fig += `<circle class="fill" cx="470" cy="144" r="26"/><path d="M478 135 466 144 478 153M466 144h18a8 8 0 0 1 0 16"/>`;
fig += `<path class="soft" d="M150 205H400" stroke-dasharray="3 7"/>`;
[170, 230].forEach(x => { fig += `<circle class="solid" cx="${x}" cy="205" r="7"/>`; });
fig += `<circle class="fill pulse" cx="290" cy="205" r="7"/><circle class="soft" cx="350" cy="205" r="7" stroke-dasharray="3 3"/>`;

module.exports = {
  slug: "interface-para-agentes",
  date: "2026-12-03",
  art,
  figure: {
    svg: fig,
    caption: {
      pt: "O agente propõe uma ação; a pessoa aprova ou desfaz. Embaixo, a linha mostra cada passo já feito e o que ainda está em andamento.",
      en: "The agent proposes an action; the person approves or undoes it. Below, the line shows each step already done and what is still in progress.",
      es: "El agente propone una acción; la persona la aprueba o la deshace. Abajo, la línea muestra cada paso ya hecho y lo que sigue en curso.",
      zh: "智能体提出一个操作，人来批准或撤销。下方的线显示已完成的每一步，以及仍在进行的步骤。"
    }
  },
  tag: { pt: "Design e IA", en: "Design and AI", es: "Diseño e IA", zh: "设计与 AI" },
  title: {
    pt: "Interface para agentes: quando a IA faz o trabalho, a tela vira o lugar de confiar",
    en: "Interfaces for agents: when AI does the work, the screen becomes the place to trust",
    es: "Interfaz para agentes: cuando la IA hace el trabajo, la pantalla pasa a ser el lugar de confiar",
    zh: "智能体的界面：当 AI 做事时，屏幕成为建立信任的地方"
  },
  excerpt: {
    pt: "O que a pesquisa em interação humano-IA já sabe sobre telas para agentes: cinco padrões que funcionam e o risco de aprovar sem ler.",
    en: "What human-AI interaction research already knows about screens for agents: five patterns that work and the risk of approving without reading.",
    es: "Lo que la investigación en interacción humano-IA ya sabe sobre pantallas para agentes: cinco patrones que funcionan y el riesgo de aprobar sin leer.",
    zh: "人机交互研究已经了解的智能体界面：五种有效的模式，以及不看就批准的风险。"
  },
  body: {
    pt: `<p>Durante décadas, uma interface serviu para você <strong>operar</strong>: clicar, preencher, enviar. Quando um agente de IA faz o trabalho, a pergunta muda. Ninguém precisa de botões para executar; precisa de telas para <strong>delegar, acompanhar, aprovar e desfazer</strong>. Interface para agentes é isso: o lugar onde a confiança é construída ou perdida.</p>
<h3>O que a pesquisa já consolidou</h3>
<p>Esse campo não nasceu com os agentes. Em 2019, pesquisadores da Microsoft publicaram 18 diretrizes para interação humano-IA (Amershi e colegas, CHI 2019), validadas com 49 profissionais de design em 20 produtos reais e organizadas por momento: no primeiro contato, durante o uso, quando a IA erra e ao longo do tempo. Trabalhos recentes sobre agentes, como um conjunto de 14 princípios proposto no arXiv 2606.20630, repetem essa estrutura, sinal de que a base é estável. Dela saem cinco padrões práticos:</p>
<ul>
<li><strong>Mostrar o que o agente está fazendo, em linguagem humana.</strong> Um estudo sobre agentes no ambiente de trabalho (arXiv 2607.19941) aponta a transparência como a base da confiança. Mas “mostrar tudo” não é o objetivo: os autores do arXiv 2606.20630 defendem que a divulgação seja desenhada, não máxima.</li>
<li><strong>Perguntar só quando importa.</strong> Uma proposta prática (arXiv 2606.24937) pesa reversibilidade, alcance, confiança do agente, custo e novidade: apagar arquivos ou enviar e-mails sempre pede aprovação; ler e pesquisar, em geral, não. O Magentic-UI, da Microsoft, faz isso com uma “guarda” que encaminha ações irreversíveis para a pessoa.</li>
<li><strong>Dar um botão de desfazer.</strong> O framework HAX (arXiv 2512.11979) coloca desfazer e refazer, resultados editáveis e caminhos de escalonamento no centro do princípio de controle.</li>
<li><strong>Admitir incerteza e erro.</strong> As diretrizes da Microsoft dedicam um grupo inteiro ao que acontece quando a IA erra: deixar claro, permitir corrigir e explicar.</li>
<li><strong>Deixar o controle mudar com o tempo.</strong> Iniciantes querem controle apertado; veteranos preferem velocidade. Uma análise da Anthropic sobre agentes em uso real (18/02/2026) indica que usuários experientes aprovam automaticamente mais, mas também interrompem mais. A supervisão muda de forma; não desaparece.</li>
</ul>
<h3>O perigo: aprovar sem ler</h3>
<p>O risco central não é a tela ter poucos botões, e sim pedir confirmação demais. Um artigo de posicionamento (arXiv 2608.23642) descreve a <strong>fadiga de aprovação</strong>: depois de dezenas de pedidos, a pessoa clica em “permitir” sem ler. Soma-se o <strong>viés de automação</strong>, que é aceitar a sugestão mesmo quando está errada, e a “ironia da automação” descrita por Lisanne Bainbridge: quanto mais o sistema acerta, menos a pessoa treina o olhar para o momento em que ele erra. O próprio artigo conclui que melhorar a interface, sozinha, não resolve. E o AI Act europeu (artigo 14) já cita o viés de automação como risco para quem supervisiona IA.</p>
<h3>Como isso se liga aos outros dois temas</h3>
<p>O MCP deu aos agentes a capacidade de agir em sistemas reais. O Service as Software propõe cobrar pelo resultado. Entre os dois fica a pergunta que a interface responde: <em>como a pessoa verifica que o resultado é de verdade?</em> Cobrar por resultado só funciona se existir uma tela em que o resultado seja visível, contestável e reversível.</p>
<p>Um aviso de honestidade: a maioria dos trabalhos citados são preprints, ainda sem revisão formal por pares. Servem para mostrar para onde o campo converge, não como verdade definitiva.</p>`,
    en: `<p>For decades, an interface let you <strong>operate</strong>: click, fill in, send. When an AI agent does the work, the question changes. Nobody needs buttons to execute; they need screens to <strong>delegate, follow, approve and undo</strong>. Interface for agents is that: the place where trust is built or lost.</p>
<h3>What research has already settled</h3>
<p>This field did not start with agents. In 2019, Microsoft researchers published 18 guidelines for human-AI interaction (Amershi and colleagues, CHI 2019), validated with 49 design practitioners across 20 real products and organized by moment: first contact, during use, when the AI is wrong, and over time. Recent work on agents, such as a set of 14 principles proposed in arXiv 2606.20630, repeats that structure, a sign the foundation is stable. Five practical patterns come out of it:</p>
<ul>
<li><strong>Show what the agent is doing, in human language.</strong> A study of agents in the workplace (arXiv 2607.19941) names transparency as the foundation of trust. But “show everything” is not the goal: the authors of arXiv 2606.20630 argue disclosure should be designed, not maximal.</li>
<li><strong>Ask only when it matters.</strong> A practical proposal (arXiv 2606.24937) weighs reversibility, scope, the agent's confidence, cost and novelty: deleting files or sending email always asks for approval; reading and searching generally does not. Microsoft's Magentic-UI does this with a “guard” that routes irreversible actions to the person.</li>
<li><strong>Give an undo button.</strong> The HAX framework (arXiv 2512.11979) puts undo and redo, editable outputs and escalation paths at the center of its control principle.</li>
<li><strong>Admit uncertainty and error.</strong> Microsoft's guidelines dedicate a whole group to what happens when the AI is wrong: make it clear, allow correction and explain.</li>
<li><strong>Let control change over time.</strong> Beginners want tight control; veterans prefer speed. An Anthropic analysis of agents in real use (Feb 18, 2026) indicates experienced users auto-approve more but also interrupt more. Oversight changes shape; it does not disappear.</li>
</ul>
<h3>The danger: approving without reading</h3>
<p>The central risk is not a screen with few buttons, but one that asks for confirmation too often. A position paper (arXiv 2608.23642) describes <strong>approval fatigue</strong>: after dozens of requests, people click “allow” without reading. Add <strong>automation bias</strong>, accepting a suggestion even when it is wrong, and the “irony of automation” described by Lisanne Bainbridge: the more the system gets right, the less the person trains their eye for the moment it gets it wrong. The paper itself concludes that improving the interface alone does not solve it. And the EU AI Act (Article 14) already names automation bias as a risk for people overseeing AI.</p>
<h3>How this ties to the other two topics</h3>
<p>MCP gave agents the ability to act on real systems. Service as Software proposes charging for the result. Between them sits the question the interface answers: <em>how does the person verify the result is real?</em> Outcome pricing only works if there is a screen where the result is visible, contestable and reversible.</p>
<p>A note on honesty: most of the work cited is preprints, not yet formally peer reviewed. It shows where the field is converging, not settled truth.</p>`,
    es: `<p>Durante décadas, una interfaz servía para <strong>operar</strong>: hacer clic, rellenar, enviar. Cuando un agente de IA hace el trabajo, la pregunta cambia. Nadie necesita botones para ejecutar; necesita pantallas para <strong>delegar, seguir, aprobar y deshacer</strong>. Interfaz para agentes es eso: el lugar donde la confianza se construye o se pierde.</p>
<h3>Lo que la investigación ya consolidó</h3>
<p>Este campo no nació con los agentes. En 2019, investigadores de Microsoft publicaron 18 directrices para la interacción humano-IA (Amershi y colegas, CHI 2019), validadas con 49 profesionales de diseño en 20 productos reales y organizadas por momento: primer contacto, durante el uso, cuando la IA se equivoca y a lo largo del tiempo. Trabajos recientes sobre agentes, como un conjunto de 14 principios propuesto en arXiv 2606.20630, repiten esa estructura, señal de que la base es estable. De ahí salen cinco patrones prácticos:</p>
<ul>
<li><strong>Mostrar lo que el agente está haciendo, en lenguaje humano.</strong> Un estudio sobre agentes en el entorno laboral (arXiv 2607.19941) señala la transparencia como base de la confianza. Pero “mostrarlo todo” no es el objetivo: los autores de arXiv 2606.20630 defienden que la divulgación sea diseñada, no máxima.</li>
<li><strong>Preguntar solo cuando importa.</strong> Una propuesta práctica (arXiv 2606.24937) pondera reversibilidad, alcance, confianza del agente, costo y novedad: borrar archivos o enviar correos siempre pide aprobación; leer y buscar, en general, no. Magentic-UI, de Microsoft, lo hace con una “guarda” que deriva las acciones irreversibles a la persona.</li>
<li><strong>Dar un botón de deshacer.</strong> El framework HAX (arXiv 2512.11979) pone deshacer y rehacer, resultados editables y rutas de escalamiento en el centro del principio de control.</li>
<li><strong>Admitir incertidumbre y error.</strong> Las directrices de Microsoft dedican un grupo entero a lo que ocurre cuando la IA se equivoca: dejarlo claro, permitir corregir y explicar.</li>
<li><strong>Dejar que el control cambie con el tiempo.</strong> Los principiantes quieren control estrecho; los veteranos prefieren velocidad. Un análisis de Anthropic sobre agentes en uso real (18/02/2026) indica que los usuarios con experiencia aprueban automáticamente más, pero también interrumpen más. La supervisión cambia de forma; no desaparece.</li>
</ul>
<h3>El peligro: aprobar sin leer</h3>
<p>El riesgo central no es que la pantalla tenga pocos botones, sino que pida confirmación en exceso. Un artículo de posición (arXiv 2608.23642) describe la <strong>fatiga de aprobación</strong>: tras decenas de solicitudes, la persona hace clic en “permitir” sin leer. Se suma el <strong>sesgo de automatización</strong>, aceptar la sugerencia aunque sea errónea, y la “ironía de la automatización” descrita por Lisanne Bainbridge: cuanto más acierta el sistema, menos entrena la persona la mirada para el momento en que falla. El propio artículo concluye que mejorar la interfaz por sí sola no basta. Y el AI Act europeo (artículo 14) ya cita el sesgo de automatización como riesgo para quien supervisa IA.</p>
<h3>Cómo se conecta con los otros dos temas</h3>
<p>MCP dio a los agentes la capacidad de actuar en sistemas reales. Service as Software propone cobrar por el resultado. Entre ambos queda la pregunta que responde la interfaz: <em>¿cómo verifica la persona que el resultado es real?</em> Cobrar por resultado solo funciona si existe una pantalla donde el resultado sea visible, impugnable y reversible.</p>
<p>Una nota de honestidad: la mayoría de los trabajos citados son preprints, aún sin revisión formal por pares. Sirven para mostrar hacia dónde converge el campo, no como verdad definitiva.</p>`,
    zh: `<p>几十年来，界面的作用是让你<strong>操作</strong>：点击、填写、发送。当 AI 智能体来做事时，问题变了。没人需要按钮来执行；人需要的是能<strong>委托、跟踪、批准和撤销</strong>的屏幕。智能体界面就是这样：信任在这里建立，也在这里失去。</p>
<h3>研究已经形成的共识</h3>
<p>这个领域并非随智能体而生。2019 年，微软研究人员发表了 18 条人机交互准则（Amershi 等，CHI 2019），在 20 个真实产品上由 49 名设计从业者验证，并按时刻划分：首次接触、使用过程中、AI 出错时、长期使用。近期关于智能体的工作，例如 arXiv 2606.20630 提出的 14 条原则，沿用了同样的结构，说明这个基础是稳定的。由此得出五种实用模式：</p>
<ul>
<li><strong>用人话展示智能体在做什么。</strong>一项关于职场智能体的研究（arXiv 2607.19941）指出，透明度是信任的基础。但“全部展示”并不是目标：arXiv 2606.20630 的作者主张，披露应当经过设计，而不是越多越好。</li>
<li><strong>只在重要时才询问。</strong>一项实用方案（arXiv 2606.24937）综合考虑可逆性、范围、智能体的把握程度、成本和新颖性：删除文件或发送邮件总要求批准；读取和搜索通常不用。微软的 Magentic-UI 用一个“守卫”把不可逆操作转交给人。</li>
<li><strong>提供撤销按钮。</strong>HAX 框架（arXiv 2512.11979）把撤销与重做、可编辑的结果和升级路径放在控制原则的核心。</li>
<li><strong>承认不确定与错误。</strong>微软的准则专门用一整组来讲 AI 出错时该怎么办：说清楚、允许纠正、给出解释。</li>
<li><strong>让控制随时间变化。</strong>新手想要严格控制；老手更看重速度。Anthropic 对智能体实际使用的分析（2026 年 2 月 18 日）表明，经验丰富的用户自动批准更多，但中断也更多。监督改变了形式，并没有消失。</li>
</ul>
<h3>危险：不看就批准</h3>
<p>核心风险不是屏幕上按钮太少，而是要求确认太多。一篇立场论文（arXiv 2608.23642）描述了<strong>审批疲劳</strong>：面对几十次请求后，人们不看就点“允许”。再加上<strong>自动化偏见</strong>（即使建议是错的也会接受），以及 Lisanne Bainbridge 所说的“自动化的讽刺”：系统越是正确，人就越少锻炼发现它出错那一刻的眼力。论文本身也得出结论：仅靠改进界面无法解决。欧盟《AI 法案》（第 14 条）也已把自动化偏见列为监督 AI 的人面临的风险。</p>
<h3>这与另外两个主题如何相连</h3>
<p>MCP 让智能体能够在真实系统中行动。Service as Software 提出按结果收费。两者之间的问题由界面来回答：<em>人如何验证结果是真的？</em>只有存在一个能让结果可见、可质疑、可撤销的屏幕，按结果收费才行得通。</p>
<p>说句实话：所引用的研究大多是预印本，尚未经过正式同行评审。它们说明的是这个领域正在趋向何处，而不是定论。</p>`
  },
  take: {
    pt: "Minha leitura como desenvolvedor front-end: o desafio deixa de ser fazer uma tela bonita e passa a ser fazer uma tela honesta. Cada confirmação a mais custa atenção, e atenção é o recurso escasso. Projetar bem é decidir, para cada ação, se ela merece interromper a pessoa, e garantir que sempre exista um jeito de voltar atrás.",
    en: "My take as a front-end developer: the challenge stops being a pretty screen and becomes an honest one. Every extra confirmation costs attention, and attention is the scarce resource. Designing well means deciding, for each action, whether it deserves to interrupt the person, and making sure there is always a way back.",
    es: "Mi lectura como desarrollador front-end: el reto deja de ser una pantalla bonita y pasa a ser una pantalla honesta. Cada confirmación extra cuesta atención, y la atención es el recurso escaso. Diseñar bien es decidir, para cada acción, si merece interrumpir a la persona, y garantizar que siempre exista una forma de volver atrás.",
    zh: "作为前端开发者，我的看法是：挑战不再是做一个好看的界面，而是做一个诚实的界面。每多一次确认都要消耗注意力，而注意力是稀缺资源。好的设计，就是为每个操作判断它是否值得打断用户，并确保始终有回头的路。"
  },
  sources: [
    { label: "Amershi et al.: Guidelines for Human-AI Interaction (Microsoft Research, CHI 2019)", url: "https://www.microsoft.com/research/publication/guidelines-for-human-ai-interaction/" },
    { label: "arXiv 2606.20630: Design Principles for Human-Agent Interaction", url: "https://arxiv.org/abs/2606.20630" },
    { label: "arXiv 2512.11979: Designing the Internet of Agents (HAX)", url: "https://arxiv.org/abs/2512.11979" },
    { label: "arXiv 2606.24937: The Hitchhiker's Guide to Agentic AI", url: "https://arxiv.org/abs/2606.24937" },
    { label: "arXiv 2507.22358: Magentic-UI, Towards Human-in-the-loop Agentic Systems", url: "https://arxiv.org/abs/2507.22358" },
    { label: "arXiv 2607.19941: UX Principles for Human-AI Agent Interaction in the Workplace", url: "https://arxiv.org/abs/2607.19941" },
    { label: "arXiv 2608.23642: AI Agents Push Humans Out of the Loop", url: "https://arxiv.org/abs/2608.23642" },
    { label: "arXiv 2502.10036: Automation Bias in the AI Act", url: "https://arxiv.org/abs/2502.10036" },
    { label: "Anthropic: Measuring AI agent autonomy in practice", url: "https://www.anthropic.com/research/measuring-agent-autonomy", date: "18/02/2026" }
  ]
};
