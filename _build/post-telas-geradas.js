/* Post: Telas que se montam sozinhas (interfaces generativas). Capa + 2 figuras no corpo. */
const tri = (cx, cy, k = 1) => `${cx},${cy - 30 * k} ${cx + 34 * k},${cy + 26 * k} ${cx - 34 * k},${cy + 26 * k}`;

// CAPA 400x400: pessoa pede -> agente monta a tela; uma parte ja existe, outras estao sendo desenhadas (tracejadas)
let art = `<rect class="fill" x="70" y="118" width="260" height="176" rx="14"/>`;
art += `<path class="soft" d="M90 140h60"/>`;
art += `<rect class="fill" x="90" y="158" width="104" height="52" rx="8"/><path class="soft" d="M104 176h58M104 192h38"/>`;
art += `<rect class="soft" x="206" y="158" width="104" height="52" rx="8" stroke-dasharray="5 6"/>`;
art += `<rect class="soft" x="90" y="222" width="220" height="56" rx="8" stroke-dasharray="5 6"/>`;
art += `<polygon class="fill" points="${tri(330, 64, .8)}"/><circle class="solid pulse" cx="330" cy="67" r="4"/>`;
art += `<path class="soft" d="M312 96 262 158M338 96 300 158"/><path class="flow" d="M312 96 262 158"/><path class="flow" style="animation-delay:-.7s" d="M338 96 300 158"/>`;
art += `<circle class="fill" cx="82" cy="344" r="24"/><circle class="solid" cx="82" cy="344" r="5"/>`;
art += `<path class="soft" d="M106 344H282"/><path class="flow" style="animation-delay:-.3s" d="M106 344H282"/>`;
art += `<circle class="solid pop" cx="318" cy="344" r="26"/><path class="cut draw" pathLength="1" d="M306 344l8 8 15-16" stroke-width="3.6"/>`;

// FIGURA 1 (640x230): o mesmo pedido de pessoas diferentes gera telas diferentes
let f1 = `<circle class="fill" cx="52" cy="115" r="28"/><circle class="solid" cx="52" cy="115" r="6"/>`;
f1 += `<path class="soft" d="M90 115H128"/><path class="flow" d="M90 115H128"/>`;
f1 += `<polygon class="fill" points="${tri(168, 115, 1)}"/><circle class="solid pulse" cx="168" cy="119" r="5"/>`;
f1 += `<path class="soft" d="M204 105C254 105 266 62 326 62M204 125C254 125 266 168 326 168"/>`;
f1 += `<path class="flow" d="M204 105C254 105 266 62 326 62"/><path class="flow" style="animation-delay:-.7s" d="M204 125C254 125 266 168 326 168"/>`;
f1 += `<rect class="fill" x="326" y="28" width="150" height="68" rx="10"/><path class="soft" d="M346 50h86M346 66h110M346 82h64"/>`;
f1 += `<rect class="fill" x="326" y="134" width="150" height="68" rx="10"/>`;
[[346, 150], [396, 150], [346, 174], [396, 174]].forEach(([x, y]) => { f1 += `<rect class="soft" x="${x}" y="${y}" width="40" height="18" rx="4"/>`; });
f1 += `<rect class="soft" x="450" y="150" width="14" height="42" rx="4"/>`;
f1 += `<circle class="solid pop" cx="540" cy="115" r="22"/><path class="cut draw" pathLength="1" d="M530 115l6 6 11-12" stroke-width="3"/>`;
f1 += `<path class="soft" d="M480 62H508Q518 62 518 72V98M480 168H508Q518 168 518 158V132"/>`;

// FIGURA 2 (640x230): o catalogo de pecas aprovadas; o agente so combina o que esta nele
let f2 = `<rect class="fill" x="32" y="36" width="190" height="158" rx="12"/>`;
f2 += `<rect class="soft" x="52" y="58" width="62" height="22" rx="6"/>`;
f2 += `<path class="soft" d="M136 62h64M136 76h44"/>`;
f2 += `<circle class="soft" cx="76" cy="124" r="18"/>`;
f2 += `<rect class="soft" x="112" y="106" width="14" height="34" rx="3"/><rect class="soft" x="132" y="96" width="14" height="44" rx="3"/><rect class="soft" x="152" y="112" width="14" height="28" rx="3"/>`;
f2 += `<rect class="soft" x="52" y="158" width="150" height="20" rx="6"/>`;
f2 += `<path class="soft" d="M222 115H262"/><path class="flow" d="M222 115H262"/>`;
f2 += `<polygon class="fill" points="${tri(300, 115, 1)}"/><circle class="solid pulse" cx="300" cy="119" r="5"/>`;
f2 += `<path class="soft" d="M338 115H378"/><path class="flow" style="animation-delay:-.6s" d="M338 115H378"/>`;
f2 += `<rect class="fill" x="378" y="36" width="180" height="158" rx="12"/>`;
f2 += `<rect class="soft" x="398" y="58" width="62" height="22" rx="6"/><path class="soft" d="M480 62h58M480 76h38"/>`;
f2 += `<rect class="soft" x="398" y="106" width="14" height="34" rx="3"/><rect class="soft" x="418" y="96" width="14" height="44" rx="3"/><rect class="soft" x="438" y="112" width="14" height="28" rx="3"/>`;
f2 += `<rect class="soft" x="398" y="158" width="140" height="20" rx="6"/>`;
f2 += `<circle class="solid pop" cx="574" cy="52" r="16"/><path class="cut draw" pathLength="1" d="M567 52l5 5 9-10" stroke-width="3"/>`;

module.exports = {
  slug: "telas-que-se-montam-sozinhas",
  date: "2026-12-04",
  art,
  figures: [
    { before: 1, svg: f1, caption: {
      pt: "Interface generativa: pedidos diferentes recebem telas diferentes, montadas na hora, em vez de caírem sempre no mesmo painel.",
      en: "Generative interface: different requests get different screens, built on the spot, instead of always landing on the same dashboard.",
      es: "Interfaz generativa: pedidos distintos reciben pantallas distintas, armadas en el momento, en lugar de caer siempre en el mismo panel.",
      zh: "生成式界面：不同的请求得到不同的界面，当场生成，而不是总落在同一个面板上。" } },
    { before: 4, svg: f2, caption: {
      pt: "O freio de segurança: o agente só combina peças de um catálogo aprovado pelo aplicativo. Ele descreve a tela, não escreve código que roda no seu aparelho.",
      en: "The safety brake: the agent only combines pieces from a catalog approved by the app. It describes the screen, it does not write code that runs on your device.",
      es: "El freno de seguridad: el agente solo combina piezas de un catálogo aprobado por la aplicación. Describe la pantalla, no escribe código que se ejecuta en tu dispositivo.",
      zh: "安全刹车：智能体只能组合应用批准的目录里的组件。它描述界面，而不是编写在你设备上运行的代码。" } }
  ],
  tag: { pt: "Design e IA", en: "Design and AI", es: "Diseño e IA", zh: "设计与 AI" },
  title: {
    pt: "Software maleável: quando a tela se molda ao que você precisa",
    en: "Malleable software: when the screen reshapes itself around what you need",
    es: "Software maleable: cuando la pantalla se moldea a lo que necesitas",
    zh: "可塑软件：当界面随你的需要而塑形"
  },
  excerpt: {
    pt: "Em vez de um painel fixo, a tela se molda ao que a pessoa precisa, na hora. O que a pesquisa já mostra, como fazer isso com segurança e o preço de uma interface que muda.",
    en: "Instead of a fixed dashboard, the screen reshapes itself around what the person needs, on the spot. What research already shows, how to do it safely, and the price of an interface that changes.",
    es: "En lugar de un panel fijo, la pantalla se moldea a lo que la persona necesita, en el momento. Lo que la investigación ya muestra, cómo hacerlo con seguridad y el precio de una interfaz que cambia.",
    zh: "没有固定的面板，界面当场按人的需要塑形。研究已经显示了什么、如何安全地实现，以及一个会变化的界面要付出什么代价。"
  },
  body: {
    pt: `<p>Quase todo software que usamos é um conjunto de telas desenhadas antes. Alguém decidiu quais botões existem, em que ordem e onde ficam, e a gente se adapta a elas. Uma ideia que ganhou força em 2025 e 2026 inverte isso: em vez de abrir um painel pronto, você descreve o que precisa e a IA monta a tela naquele momento, para aquela tarefa, e a desmonta depois.</p>
<p>A área chama isso de <strong>interfaces generativas</strong>. Vale separar o que já tem evidência do que ainda é aposta.</p>
<h3>O que a pesquisa já mostrou</h3>
<p>O Google Research publicou o artigo “Generative UI: LLMs are Effective UI Generators”. Os autores mostram que um modelo de linguagem moderno, bem instruído e com as ferramentas certas, consegue criar telas personalizadas para praticamente qualquer pedido. Quando a velocidade é deixada de lado, as pessoas preferiram essas telas, com larga margem, ao texto corrido em markdown que um chatbot costuma devolver. Em comparação com telas feitas por designers especialistas, as geradas ficaram piores, mas comparáveis em pelo menos metade dos casos. O texto que acompanha o artigo admite os limites: a geração pode levar mais de um minuto e há imprecisões ocasionais.</p>
<p>Um segundo trabalho, de pesquisadores de Stanford e da Georgia Tech, chegou ao ACL 2026 com a mesma direção. Eles partem de uma crítica ao chat: um formato linear de pergunta e resposta é ineficiente em tarefas cheias de informação ou exploratórias. Ao gerar uma interface em vez de uma resposta, o sistema superou a conversa em preferência humana, com melhora de até 72%, segundo os autores.</p>
<h3>Do “software maleável” à tela sob demanda</h3>
<p>A ideia de software que o usuário molda não nasceu agora. O laboratório Ink &amp; Switch descreve como <strong>software maleável</strong> um ecossistema em que qualquer pessoa adapta suas ferramentas às próprias necessidades, com pouco atrito. O ensaio faz um alerta importante: gerar código com IA, sozinho, não resolve todas as barreiras para isso.</p>
<p>Geoffrey Litt, um dos autores, argumenta em outro texto que os LLMs tiram o gargalo de programar do caminho. E Maggie Appleton fala de “software de cozinha caseira”: programas feitos para uma pessoa ou um grupo pequeno, do jeito que cada um precisa, em vez de produtos para milhões. A tela volátil é o que acontece quando essas duas ideias se encontram.</p>
<h3>Como evitar o caos: o catálogo de peças</h3>
<p>Deixar um modelo gerar telas livremente levanta uma pergunta óbvia: e se ele gerar algo perigoso? A resposta que está se firmando é limitar o que ele pode usar. No projeto <strong>A2UI</strong>, aberto pelo Google em dezembro de 2025, o agente não envia código. Ele envia uma descrição da tela, e o aplicativo a desenha com componentes que já possui e aprovou. O aplicativo continua dono do visual, da marca e da segurança, e o agente só combina peças. O próprio Google chama o formato de estágio inicial e pede contribuições, então vale tratá-lo como direção, não como padrão fechado.</p>
<h3>O preço de uma tela que muda</h3>
<p>Interface boa é, em boa parte, interface previsível. O estudo mais sólido que encontrei sobre o tema é antigo e trata de interfaces que se adaptam sozinhas, não de IA generativa: Gajos e colegas, em 2008, mostraram que tanto a previsibilidade quanto a precisão da adaptação melhoram a satisfação de quem usa, e que acertar pesou mais no desempenho do que ser previsível. Os autores observam que havia pouquíssima pesquisa sobre adaptação automática em telas gráficas.</p>
<p>Daí vêm perguntas que o campo ainda não respondeu com medição: se a tela muda toda vez, a pessoa reaprende toda vez? Uma tela bonita demais passa mais confiança do que merece? Não encontrei estudo revisado por pares que meça isso em interfaces totalmente generativas. O que existe são hipóteses razoáveis e comentários de mercado.</p>
<h3>Onde faz sentido, e onde não</h3>
<p>Aqui eu deixo de relatar e passo a opinar. Tela gerada na hora parece boa para tarefas exploratórias e pontuais, como entender um conjunto de dados, comparar opções ou preencher um formulário que só existe uma vez. Parece ruim para o que a pessoa repete todo dia, onde a memória do dedo vale mais do que a novidade, e para ações difíceis de desfazer. Uma regra que me parece sensata: deixe a IA variar o conteúdo e a organização, e mantenha estáveis os pontos de orientação, como a navegação, o jeito de confirmar uma ação e o caminho de volta. É a mesma ideia do texto anterior aqui no blog, sobre interfaces para agentes: quanto mais a máquina decide, mais a tela precisa ser um lugar em que dá para confiar.</p>`,
    en: `<p>Almost all the software we use is a set of screens designed in advance. Someone decided which buttons exist, in what order and where, and we adapt to them. An idea that gained strength in 2025 and 2026 flips this: instead of opening a ready-made dashboard, you describe what you need and the AI builds the screen at that moment, for that task, and takes it down afterwards.</p>
<p>The field calls this <strong>generative interfaces</strong>. It is worth separating what already has evidence from what is still a bet.</p>
<h3>What research has already shown</h3>
<p>Google Research published the paper “Generative UI: LLMs are Effective UI Generators”. The authors show that a modern language model, well instructed and given the right tools, can create custom screens for practically any request. When generation speed is set aside, people preferred these screens by a wide margin over the plain markdown text a chatbot usually returns. Compared with screens crafted by expert designers, the generated ones were worse, but comparable in at least half of the cases. The text accompanying the paper admits the limits: generation can take more than a minute and there are occasional inaccuracies.</p>
<p>A second work, by researchers at Stanford and Georgia Tech, reached ACL 2026 pointing the same way. They start from a critique of chat: a linear question-and-answer format is inefficient for information-dense or exploratory tasks. By generating an interface instead of an answer, the system beat conversation in human preference, with an improvement of up to 72%, according to the authors.</p>
<h3>From “malleable software” to the on-demand screen</h3>
<p>The idea of software that users shape is not new. The Ink &amp; Switch lab describes <strong>malleable software</strong> as an ecosystem where anyone adapts their tools to their own needs with little friction. The essay makes an important warning: generating code with AI alone does not solve all the barriers to this.</p>
<p>Geoffrey Litt, one of the authors, argues in another text that LLMs take the programming bottleneck out of the way. And Maggie Appleton talks about “home-cooked software”: programs made for one person or a small group, the way each one needs, instead of products for millions. The volatile screen is what happens when those two ideas meet.</p>
<h3>How to avoid chaos: the catalog of pieces</h3>
<p>Letting a model freely generate screens raises an obvious question: what if it generates something dangerous? The answer that is taking hold is to limit what it can use. In <strong>A2UI</strong>, a project Google opened in December 2025, the agent does not send code. It sends a description of the screen, and the app draws it with components it already owns and has approved. The app stays in charge of the look, the brand and the security, and the agent only combines pieces. Google itself calls the format early stage and asks for contributions, so it is worth treating it as a direction, not a closed standard.</p>
<h3>The price of a screen that changes</h3>
<p>A good interface is, in large part, a predictable interface. The most solid study I found on the topic is old and deals with interfaces that adapt on their own, not generative AI: Gajos and colleagues, in 2008, showed that both the predictability and the accuracy of the adaptation improve user satisfaction, and that being right weighed more on performance than being predictable. The authors note there was very little research on automatic adaptation in graphical screens.</p>
<p>From there come questions the field has not yet answered with measurement: if the screen changes every time, does the person relearn every time? Does a screen that looks too good convey more confidence than it deserves? I did not find a peer-reviewed study measuring this in fully generative interfaces. What exists are reasonable hypotheses and market commentary.</p>
<h3>Where it makes sense, and where it does not</h3>
<p>Here I stop reporting and start giving an opinion. A screen generated on the spot seems good for exploratory, one-off tasks, such as understanding a dataset, comparing options or filling in a form that only exists once. It seems bad for what a person repeats every day, where muscle memory is worth more than novelty, and for actions that are hard to undo. A rule that seems sensible to me: let the AI vary the content and the organization, and keep the orientation points stable, such as navigation, the way to confirm an action and the way back. It is the same idea as the previous text on this blog, about interfaces for agents: the more the machine decides, the more the screen needs to be a place you can trust.</p>`,
    es: `<p>Casi todo el software que usamos es un conjunto de pantallas diseñadas de antemano. Alguien decidió qué botones existen, en qué orden y dónde están, y nosotros nos adaptamos. Una idea que ganó fuerza en 2025 y 2026 invierte eso: en lugar de abrir un panel ya hecho, describes lo que necesitas y la IA arma la pantalla en ese momento, para esa tarea, y la desarma después.</p>
<p>El área lo llama <strong>interfaces generativas</strong>. Conviene separar lo que ya tiene evidencia de lo que todavía es una apuesta.</p>
<h3>Lo que la investigación ya mostró</h3>
<p>Google Research publicó el artículo “Generative UI: LLMs are Effective UI Generators”. Los autores muestran que un modelo de lenguaje moderno, bien instruido y con las herramientas adecuadas, puede crear pantallas personalizadas para prácticamente cualquier pedido. Dejando de lado la velocidad de generación, las personas prefirieron esas pantallas, por un amplio margen, al texto corrido en markdown que suele devolver un chatbot. Frente a pantallas hechas por diseñadores expertos, las generadas quedaron peor, pero comparables en al menos la mitad de los casos. El texto que acompaña al artículo admite los límites: la generación puede tardar más de un minuto y hay imprecisiones ocasionales.</p>
<p>Un segundo trabajo, de investigadores de Stanford y Georgia Tech, llegó al ACL 2026 en la misma dirección. Parten de una crítica al chat: un formato lineal de pregunta y respuesta es ineficiente en tareas con mucha información o exploratorias. Al generar una interfaz en lugar de una respuesta, el sistema superó a la conversación en preferencia humana, con una mejora de hasta 72%, según los autores.</p>
<h3>Del “software maleable” a la pantalla bajo demanda</h3>
<p>La idea de software que el usuario moldea no nació ahora. El laboratorio Ink &amp; Switch describe el <strong>software maleable</strong> como un ecosistema en el que cualquiera adapta sus herramientas a sus necesidades con poca fricción. El ensayo hace una advertencia importante: generar código con IA, por sí solo, no resuelve todas las barreras.</p>
<p>Geoffrey Litt, uno de los autores, sostiene en otro texto que los LLM sacan del camino el cuello de botella de programar. Y Maggie Appleton habla de “software de cocina casera”: programas hechos para una persona o un grupo pequeño, como cada uno los necesita, en lugar de productos para millones. La pantalla volátil es lo que ocurre cuando esas dos ideas se encuentran.</p>
<h3>Cómo evitar el caos: el catálogo de piezas</h3>
<p>Dejar que un modelo genere pantallas libremente plantea una pregunta obvia: ¿y si genera algo peligroso? La respuesta que se está afirmando es limitar lo que puede usar. En <strong>A2UI</strong>, un proyecto que Google abrió en diciembre de 2025, el agente no envía código. Envía una descripción de la pantalla, y la aplicación la dibuja con componentes que ya posee y ha aprobado. La aplicación sigue siendo dueña del aspecto, de la marca y de la seguridad, y el agente solo combina piezas. El propio Google llama al formato una etapa inicial y pide contribuciones, así que conviene tratarlo como una dirección, no como un estándar cerrado.</p>
<h3>El precio de una pantalla que cambia</h3>
<p>Una buena interfaz es, en buena parte, una interfaz predecible. El estudio más sólido que encontré sobre el tema es antiguo y trata de interfaces que se adaptan solas, no de IA generativa: Gajos y colegas, en 2008, mostraron que tanto la previsibilidad como la precisión de la adaptación mejoran la satisfacción de quien usa, y que acertar pesó más en el rendimiento que ser predecible. Los autores señalan que había poquísima investigación sobre adaptación automática en pantallas gráficas.</p>
<p>De ahí vienen preguntas que el campo aún no ha respondido con medición: si la pantalla cambia cada vez, ¿la persona reaprende cada vez? ¿Una pantalla demasiado bonita transmite más confianza de la que merece? No encontré un estudio revisado por pares que mida esto en interfaces totalmente generativas. Lo que existe son hipótesis razonables y comentarios de mercado.</p>
<h3>Dónde tiene sentido y dónde no</h3>
<p>Aquí dejo de relatar y paso a opinar. Una pantalla generada al momento parece buena para tareas exploratorias y puntuales, como entender un conjunto de datos, comparar opciones o rellenar un formulario que existe una sola vez. Parece mala para lo que la persona repite todos los días, donde la memoria del dedo vale más que la novedad, y para acciones difíciles de deshacer. Una regla que me parece sensata: deja que la IA varíe el contenido y la organización, y mantén estables los puntos de orientación, como la navegación, la forma de confirmar una acción y el camino de vuelta. Es la misma idea del texto anterior de este blog, sobre interfaces para agentes: cuanto más decide la máquina, más necesita la pantalla ser un lugar en el que se pueda confiar.</p>`,
    zh: `<p>我们用的几乎所有软件，都是事先设计好的一组界面。有人决定了有哪些按钮、按什么顺序、放在哪里，我们去适应它们。2025 到 2026 年间，一个逐渐有分量的想法把这件事倒了过来：不再打开现成的面板，而是描述你的需求，由 AI 在那一刻、为那项任务搭出界面，用完再拆掉。</p>
<p>这个领域把它称为<strong>生成式界面</strong>。值得区分哪些已有证据，哪些仍是押注。</p>
<h3>研究已经显示了什么</h3>
<p>Google Research 发表了论文《Generative UI: LLMs are Effective UI Generators》。作者表明，一个现代语言模型只要指令得当并配备合适的工具，就能为几乎任何请求生成定制界面。在不考虑生成速度的前提下，人们明显更喜欢这些界面，而不是聊天机器人通常返回的纯 markdown 文本。与专业设计师制作的界面相比，生成的界面稍逊一筹，但至少在一半的情况下不相上下。随论文发布的说明也承认了局限：生成可能需要超过一分钟，并且偶有不准确之处。</p>
<p>斯坦福和佐治亚理工的研究者发表了第二项研究，进入 ACL 2026，方向一致。他们从对聊天的批评出发：线性的一问一答在信息密集或探索性任务中效率不高。系统生成界面而不是答案，在人的偏好上胜过对话，据作者称，偏好提升最高达 72%。</p>
<h3>从“可塑软件”到按需出现的界面</h3>
<p>让用户塑造软件的想法并不新。Ink &amp; Switch 实验室把<strong>可塑软件</strong>描述为：任何人都能以很小的阻力，按自己的需求调整工具的生态。这篇文章给出了重要提醒：仅靠 AI 生成代码，并不能解决其中的所有障碍。</p>
<p>作者之一 Geoffrey Litt 在另一篇文章中提出，LLM 把编程这个瓶颈挪开了。Maggie Appleton 则谈到“家常软件”：为一个人或一个小团体，按各自需要做的程序，而不是面向百万用户的产品。当这两种想法相遇，就出现了转瞬即逝的界面。</p>
<h3>如何避免混乱：组件目录</h3>
<p>让模型随意生成界面，会引出一个显而易见的问题：如果它生成了危险的东西怎么办？目前逐渐形成的答案是限制它能用什么。在 Google 于 2025 年 12 月开放的 <strong>A2UI</strong> 项目中，智能体不发送代码，而是发送对界面的描述，应用用自己已有并已批准的组件把它画出来。外观、品牌和安全仍由应用掌控，智能体只组合组件。Google 自己称这一格式尚处早期并欢迎贡献，所以应把它看作一个方向，而不是定型的标准。</p>
<h3>界面会变所要付出的代价</h3>
<p>好的界面在很大程度上是可预测的界面。我找到的最扎实的研究相当久远，讲的是会自行调整的界面，而不是生成式 AI：Gajos 等人在 2008 年表明，调整的可预测性和准确性都能提高使用者的满意度，而在表现上，准确比可预测更重要。作者指出，当时关于图形界面自动调整的研究非常少。</p>
<p>由此产生的问题，这个领域还没有用测量来回答：如果界面每次都变，人是否每次都要重新学习？过于漂亮的界面是否传递了超出应得的信心？我没有找到经同行评审的研究在完全生成式界面上测量这些。目前只有合理的假设和市场评论。</p>
<h3>哪里合适，哪里不合适</h3>
<p>从这里开始，我不再转述，而是给出观点。当场生成的界面似乎适合探索性、一次性的任务，比如理解一组数据、比较选项，或填写只会出现一次的表单。它似乎不适合每天重复的事情，那里肌肉记忆比新鲜感更有价值，也不适合难以撤销的操作。我认为稳妥的原则是：让 AI 变化内容和组织方式，同时保持方向感的锚点稳定，比如导航、确认操作的方式和返回的路径。这与本博客上一篇关于智能体界面的文章是同一个思路：机器决定得越多，界面越需要是一个可以信任的地方。</p>`
  },
  take: {
    pt: "A tela que se monta sozinha promete menos painéis e mais conversa útil. O desafio é deixá-la livre no conteúdo e estável no que orienta a pessoa.",
    en: "The screen that builds itself promises fewer dashboards and more useful conversation. The challenge is to keep it free in content and stable in what guides the person.",
    es: "La pantalla que se arma sola promete menos paneles y más conversación útil. El desafío es dejarla libre en el contenido y estable en lo que orienta a la persona.",
    zh: "会自己搭建的界面意味着更少的面板、更多有用的对话。挑战在于：内容可以自由变化，而为人指引方向的部分要保持稳定。"
  },
  sources: [
    { label: "Leviathan et al.: Generative UI: LLMs are Effective UI Generators (arXiv 2604.09577)", url: "https://arxiv.org/abs/2604.09577", date: "02/2026" },
    { label: "Google Research: Generative UI, a rich, custom, visual interactive user experience for any prompt", url: "https://research.google/blog/generative-ui-a-rich-custom-visual-interactive-user-experience-for-any-prompt/", date: "18/11/2025" },
    { label: "Chen et al.: Generative Interfaces for Language Models (arXiv 2508.19227, ACL 2026 Findings)", url: "https://arxiv.org/abs/2508.19227" },
    { label: "Ink & Switch: Malleable software", url: "https://www.inkandswitch.com/essay/malleable-software/", date: "2025" },
    { label: "Litt: Malleable software in the age of LLMs", url: "https://buttondown.com/geoffreylitt/archive/malleable-software-in-the-age-of-llms/" },
    { label: "Appleton: Home-cooked software and barefoot developers", url: "https://maggieappleton.com/home-cooked-software", date: "05/2024" },
    { label: "Google Developers Blog: Introducing A2UI, an open project for agent-driven interfaces", url: "https://developers.googleblog.com/en/introducing-a2ui-an-open-project-for-agent-driven-interfaces/", date: "15/12/2025" },
    { label: "Gajos et al.: Predictability and accuracy in adaptive user interfaces (CHI 2008)", url: "https://www.eecs.harvard.edu/~kgajos/papers/2008/gajos08predictability.shtml", date: "2008" }
  ]
};
