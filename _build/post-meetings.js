/* Post: Claude Meetings. Importado por posts.js. Arte e figura desenhadas no vocabulario do site. */
const tri = (cx, cy, k = 1) => `${cx},${cy - 30 * k} ${cx + 34 * k},${cy + 26 * k} ${cx - 34 * k},${cy + 26 * k}`;

// capa 400x400: janela de videochamada com 3 pessoas e o agente; fluxo para as notas; resultado com check
let art = `<rect class="fill" x="70" y="84" width="260" height="190" rx="14"/>`;
[[90, 104], [208, 104], [90, 186]].forEach(([x, y]) => {
  art += `<rect class="soft" x="${x}" y="${y}" width="112" height="72" rx="8"/><circle cx="${x + 56}" cy="${y + 36}" r="15"/><circle class="solid" cx="${x + 56}" cy="${y + 36}" r="4"/>`;
});
art += `<rect class="soft" x="208" y="186" width="112" height="72" rx="8"/><polygon class="fill" points="${tri(264, 218, .62)}"/><circle class="solid pulse" cx="264" cy="221" r="3.6"/>`;
art += `<path class="soft" d="M200 274V304"/><path class="flow" d="M200 274V304"/>`;
art += `<rect class="fill" x="140" y="304" width="120" height="58" rx="9"/><path class="soft" d="M158 324h60M158 340h40"/>`;
art += `<circle class="solid pop" cx="306" cy="334" r="24"/><path class="cut draw" pathLength="1" d="M295 334l8 8 14-15" stroke-width="3.4"/>`;

// figura 640x230: pergunta -> agente pede aprovacao -> consulta a ferramenta -> resposta no chat
let fig = `<circle class="fill" cx="62" cy="115" r="28"/><circle class="solid" cx="62" cy="115" r="6"/>`;
fig += `<path class="soft" d="M100 115H140"/><path class="flow" d="M100 115H140"/>`;
fig += `<polygon class="fill" points="${tri(180, 115, 1)}"/><circle class="solid pulse" cx="180" cy="119" r="5"/>`;
fig += `<path class="soft" d="M222 115H262"/><path class="flow" style="animation-delay:-.6s" d="M222 115H262"/>`;
fig += `<rect class="fill" x="262" y="78" width="104" height="74" rx="10"/><path class="soft" d="M282 102h50M282 118h34"/><circle class="solid" cx="340" cy="132" r="9"/><path class="cut draw" pathLength="1" d="M335.5 132l3 3 6-6.5" stroke-width="2.4"/>`;
fig += `<path class="soft" d="M370 115H410"/><path class="flow" style="animation-delay:-1s" d="M370 115H410"/>`;
fig += `<rect class="fill" x="410" y="70" width="170" height="90" rx="12"/><path class="soft" d="M430 96h110M430 114h130M430 132h80"/>`;
fig += `<circle class="solid pop" cx="580" cy="70" r="14"/><path class="cut draw" pathLength="1" d="M574 70l4 4 8-9" stroke-width="2.8"/>`;

module.exports = {
  slug: "claude-meetings-claude-na-reuniao",
  date: "2026-12-04",
  art,
  figure: {
    svg: fig,
    caption: {
      pt: "O padrão descrito pela Anthropic: alguém pede, o Claude pede permissão para usar a ferramenta, consulta e responde no chat da chamada, onde todos veem.",
      en: "The pattern Anthropic describes: someone asks, Claude asks permission to use the tool, looks it up and answers in the call chat, where everyone sees it.",
      es: "El patrón que describe Anthropic: alguien pide, Claude solicita permiso para usar la herramienta, consulta y responde en el chat de la llamada, donde todos lo ven.",
      zh: "Anthropic 描述的流程：有人提问，Claude 先请求使用工具的许可，查询后在通话聊天中回答，所有人都能看到。"
    }
  },
  tag: { pt: "IA", en: "AI", es: "IA", zh: "AI" },
  title: {
    pt: "Claude Meetings: o Claude entra na sua reunião, e as perguntas que isso levanta",
    en: "Claude Meetings: Claude joins your meeting, and the questions it raises",
    es: "Claude Meetings: Claude entra en tu reunión y las preguntas que eso plantea",
    zh: "Claude Meetings：Claude 加入你的会议，以及由此引出的问题"
  },
  excerpt: {
    pt: "O Claude agora entra em chamadas de vídeo como participante visível, anota, cria documentos e age durante a conversa. A parte difícil não é a tecnologia, é o consentimento e a revisão.",
    en: "Claude can now join video calls as a visible participant, take notes, build documents and act during the conversation. The hard part is not the technology, it is consent and review.",
    es: "Claude ahora entra en videollamadas como participante visible, toma notas, crea documentos y actúa durante la conversación. Lo difícil no es la tecnología, es el consentimiento y la revisión.",
    zh: "Claude 现在能以可见参会者的身份加入视频通话，做记录、生成文档并在对话中执行任务。难点不在技术，而在知情同意与复核。"
  },
  body: {
    pt: `<p>Em 12 de novembro de 2026, a Anthropic anunciou o <strong>Claude Meetings</strong>: o Claude passa a entrar em chamadas de vídeo como um participante visível, acompanha a conversa e começa a trabalhar enquanto vocês falam. O recurso está em beta, nos planos Team e Enterprise, e por enquanto funciona no Google Meet, com outras plataformas prometidas.</p>
<p>Assistentes que transcrevem reuniões já existiam. O que muda aqui é a parte do “começa a trabalhar”: o Claude não só anota, ele age durante a chamada. E isso traz perguntas que vão além da tecnologia.</p>
<h3>O que ele faz, segundo a Anthropic</h3>
<p>O exemplo do anúncio é um time planejando um evento para clientes. Alguém diz “Claude, comece um documento para esse plano”, e ele escreve o que foi dito até ali enquanto os colegas editam. Quando entra o orçamento, alguém pergunta quanto custou o evento do ano passado. O Claude pede aprovação para buscar a informação, responde no chat da reunião e compara com o plano atual. Na hora do cronograma, alguém pede um quadro branco, e o time passa a trabalhar nele ao lado do documento.</p>
<p>No fim, o Claude escreve as notas e os itens de ação. Tudo fica numa página da reunião no claude.ai, e depois dá para perguntar ao Claude sobre reuniões passadas ou adicioná-lo à próxima pela agenda. Por padrão ele responde por escrito, e usa as suas ferramentas conectadas somente com a sua permissão.</p>
<h3>Como a privacidade foi desenhada</h3>
<p>A Anthropic descreve algumas escolhas que valem ser lidas com atenção:</p>
<ul>
<li><strong>Presença visível.</strong> O Claude aparece como participante e posta um aviso no chat da chamada.</li>
<li><strong>O que é guardado.</strong> Transcrição, resumo e descrições do que foi mostrado na tela. Áudio, não.</li>
<li><strong>Permissão por pessoa.</strong> Ele usa as ferramentas de cada um com a permissão daquela pessoa. A primeira vez ele pergunta, e o “sim” vale dali em diante. Quando o pedido é falado em voz alta, por ora ele pergunta de novo, para confirmar quem está falando.</li>
<li><strong>Convidados de fora.</strong> No plano Team, o Claude entra em chamadas com externos por padrão, e um administrador pode desligar. No Enterprise, ele fica de fora, e sai se alguém externo entrar no meio, até o administrador liberar. O que os convidados dizem entra nas notas e na transcrição.</li>
<li><strong>Quem não entra.</strong> Organizações com retenção zero de dados (ZDR), configuração HIPAA ou chaves de criptografia gerenciadas pelo cliente (CMEK) ficam de fora no beta.</li>
</ul>
<p>A própria Anthropic pede: antes de adicionar o Claude ou ligar a entrada automática, garanta que todos na chamada concordam em ser transcritos.</p>
<h3>Como usar com cuidado</h3>
<ul>
<li><strong>Avise antes.</strong> Diga no convite que o Claude estará na chamada, e deixe quem não quer ser transcrito dizer isso sem constrangimento.</li>
<li><strong>Defina quais reuniões não terão.</strong> Avaliação de desempenho, saúde, jurídico, negociações sensíveis: decida a regra antes, não no meio da chamada.</li>
<li><strong>Revise os itens de ação.</strong> Uma tarefa atribuída à pessoa errada ou um prazo inventado custa mais do que o tempo de escrever a ata.</li>
<li><strong>Limite as ferramentas conectadas.</strong> Quanto menos acesso, menor o estrago de uma resposta errada postada para todos.</li>
<li><strong>Combine retenção.</strong> Quanto tempo a transcrição fica guardada, e quem pode ver a página da reunião.</li>
</ul>
`,
    en: `<p>On November 12, 2026, Anthropic announced <strong>Claude Meetings</strong>: Claude can join video calls as a visible participant, follow the conversation and start work while you talk. It is in beta, on Team and Enterprise plans, and for now it works on Google Meet, with other platforms promised.</p>
<p>Assistants that transcribe meetings already existed. What changes here is the “start work” part: Claude does not just take notes, it acts during the call. That raises questions that go beyond the technology.</p>
<h3>What it does, according to Anthropic</h3>
<p>The announcement's example is a team planning a customer event. Someone says “Claude, start a doc for this plan”, and it writes up what has been said so far while teammates edit. When the budget comes up, someone asks what last year's event cost. Claude asks for approval to look it up, answers in the meeting chat and compares it with the current plan. When the schedule comes up, someone asks for a whiteboard, and the team works on it next to the doc.</p>
<p>At the end, Claude writes the notes and action items. Everything lives on a meeting page in claude.ai, and later you can ask Claude about past meetings or add it to the next one from your calendar. By default it answers in writing, and uses your connected tools only with your permission.</p>
<h3>How privacy was designed</h3>
<p>Anthropic describes a few choices worth reading closely:</p>
<ul>
<li><strong>Visible presence.</strong> Claude appears as a participant and posts a notice in the call chat.</li>
<li><strong>What is kept.</strong> Transcript, summary and descriptions of what was shown on screen. Not audio.</li>
<li><strong>Per-person permission.</strong> It uses each person's tools with that person's permission. It asks the first time, and a yes applies from then on. When a request is spoken aloud, for now it asks again to confirm who is speaking.</li>
<li><strong>Outside guests.</strong> On Team plans, Claude joins calls with outside guests by default, and an admin can turn that off. On Enterprise, it stays out, and leaves if an outsider joins midway, until an admin allows it. What guests say ends up in the notes and transcript.</li>
<li><strong>Who is excluded.</strong> Organizations with zero data retention (ZDR), HIPAA-ready configuration or customer-managed encryption keys (CMEK) are left out of the beta.</li>
</ul>
<p>Anthropic itself asks: before adding Claude or turning on auto-join, make sure everyone on your calls is OK with being transcribed.</p>
<h3>How to use it with care</h3>
<ul>
<li><strong>Warn beforehand.</strong> Say in the invite that Claude will be on the call, and let people who do not want to be transcribed say so without embarrassment.</li>
<li><strong>Decide which meetings will not have it.</strong> Performance reviews, health, legal, sensitive negotiations: set the rule beforehand, not in the middle of the call.</li>
<li><strong>Review action items.</strong> A task assigned to the wrong person or an invented deadline costs more than the time to write the minutes.</li>
<li><strong>Limit connected tools.</strong> The less access, the smaller the damage of a wrong answer posted to everyone.</li>
<li><strong>Agree on retention.</strong> How long the transcript is kept, and who can see the meeting page.</li>
</ul>
`,
    es: `<p>El 12 de noviembre de 2026, Anthropic anunció <strong>Claude Meetings</strong>: Claude puede entrar en videollamadas como participante visible, seguir la conversación y empezar a trabajar mientras hablan. Está en beta, en los planes Team y Enterprise, y por ahora funciona en Google Meet, con otras plataformas prometidas.</p>
<p>Los asistentes que transcriben reuniones ya existían. Lo que cambia aquí es la parte de “empezar a trabajar”: Claude no solo toma notas, actúa durante la llamada. Y eso plantea preguntas que van más allá de la tecnología.</p>
<h3>Qué hace, según Anthropic</h3>
<p>El ejemplo del anuncio es un equipo que planifica un evento para clientes. Alguien dice “Claude, empieza un documento para este plan”, y él escribe lo dicho hasta ese momento mientras los compañeros editan. Cuando llega el presupuesto, alguien pregunta cuánto costó el evento del año pasado. Claude pide aprobación para buscarlo, responde en el chat de la reunión y lo compara con el plan actual. Al llegar el cronograma, alguien pide una pizarra, y el equipo trabaja en ella junto al documento.</p>
<p>Al final, Claude escribe las notas y los puntos de acción. Todo queda en una página de la reunión en claude.ai, y después se puede preguntar a Claude por reuniones pasadas o añadirlo a la siguiente desde el calendario. Por defecto responde por escrito y usa tus herramientas conectadas solo con tu permiso.</p>
<h3>Cómo se diseñó la privacidad</h3>
<p>Anthropic describe algunas decisiones que conviene leer con atención:</p>
<ul>
<li><strong>Presencia visible.</strong> Claude aparece como participante y publica un aviso en el chat de la llamada.</li>
<li><strong>Qué se guarda.</strong> Transcripción, resumen y descripciones de lo mostrado en pantalla. Audio, no.</li>
<li><strong>Permiso por persona.</strong> Usa las herramientas de cada uno con el permiso de esa persona. La primera vez pregunta, y el “sí” vale desde entonces. Cuando la petición se dice en voz alta, por ahora vuelve a preguntar para confirmar quién habla.</li>
<li><strong>Invitados externos.</strong> En el plan Team, Claude entra en llamadas con externos por defecto, y un administrador puede desactivarlo. En Enterprise se queda fuera, y sale si un externo entra a mitad, hasta que el administrador lo permita. Lo que dicen los invitados entra en las notas y en la transcripción.</li>
<li><strong>Quién queda fuera.</strong> Las organizaciones con retención cero de datos (ZDR), configuración HIPAA o claves de cifrado gestionadas por el cliente (CMEK) quedan fuera de la beta.</li>
</ul>
<p>La propia Anthropic pide: antes de añadir a Claude o activar la entrada automática, asegúrate de que todos en tus llamadas aceptan ser transcritos.</p>
<h3>Cómo usarlo con cuidado</h3>
<ul>
<li><strong>Avisa antes.</strong> Di en la invitación que Claude estará en la llamada, y deja que quien no quiera ser transcrito lo diga sin incomodidad.</li>
<li><strong>Define qué reuniones no lo tendrán.</strong> Evaluaciones de desempeño, salud, asuntos legales, negociaciones sensibles: fija la regla antes, no en mitad de la llamada.</li>
<li><strong>Revisa los puntos de acción.</strong> Una tarea asignada a la persona equivocada o un plazo inventado cuestan más que el tiempo de escribir el acta.</li>
<li><strong>Limita las herramientas conectadas.</strong> Cuanto menos acceso, menor el daño de una respuesta errónea publicada para todos.</li>
<li><strong>Acuerda la retención.</strong> Cuánto tiempo se guarda la transcripción y quién puede ver la página de la reunión.</li>
</ul>
`,
    zh: `<p>2026 年 11 月 12 日，Anthropic 发布了 <strong>Claude Meetings</strong>：Claude 可以作为可见的参会者加入视频通话，跟进对话，并在你们交谈的同时开始工作。该功能处于测试阶段，面向 Team 和 Enterprise 套餐，目前支持 Google Meet，其他平台承诺后续支持。</p>
<p>转录会议的助手早就存在。这里的变化在于“开始工作”：Claude 不只是做记录，而是在通话中执行任务。这带来了超出技术本身的问题。</p>
<h3>据 Anthropic 所说，它能做什么</h3>
<p>公告里的例子是一个团队在筹划客户活动。有人说“Claude，为这个计划建一份文档”，它就把目前讨论的内容写下来，同事们同时编辑。谈到预算时，有人问去年的活动花了多少钱。Claude 先请求批准再去查询，把结果发在会议聊天里，并与当前计划对比。谈到时间表时，有人要一块白板，团队就在文档旁边一起处理。</p>
<p>结束时，Claude 写出记录和行动项。一切都保存在 claude.ai 的会议页面上，之后还能向 Claude 询问过去的会议，或通过日历把它加入下一场会议。它默认以文字回答，只有在你许可时才会使用你已连接的工具。</p>
<h3>隐私是如何设计的</h3>
<p>Anthropic 说明了几项值得细读的设计：</p>
<ul>
<li><strong>可见的存在。</strong>Claude 以参会者身份出现，并在通话聊天中发布提示。</li>
<li><strong>保存什么。</strong>转录文本、摘要和对屏幕内容的描述，不保存音频。</li>
<li><strong>按人授权。</strong>它使用每个人的工具，并经过那个人的许可。第一次会询问，同意后此后一直有效。当请求是口头提出时，目前它会再次确认说话的是谁。</li>
<li><strong>外部嘉宾。</strong>在 Team 套餐中，Claude 默认可加入有外部嘉宾的通话，管理员可以关闭。在 Enterprise 中，它不会加入，若有外部人员中途加入还会离开，直到管理员放行。嘉宾所说的话会进入记录和转录。</li>
<li><strong>谁被排除。</strong>启用零数据留存（ZDR）、HIPAA 就绪配置或客户自管加密密钥（CMEK）的组织，在测试期内不可用。</li>
</ul>
<p>Anthropic 自己也提醒：在添加 Claude 或开启自动加入之前，请确认通话中的每个人都同意被转录。</p>
<h3>如何谨慎使用</h3>
<ul>
<li><strong>提前告知。</strong>在邀请中说明 Claude 会出席，并让不愿被转录的人能无压力地表达。</li>
<li><strong>决定哪些会议不用。</strong>绩效评估、健康、法律、敏感谈判：提前定好规则，而不是在通话中途。</li>
<li><strong>复核行动项。</strong>任务分错了人，或编造了截止日期，代价比写会议纪要的时间更高。</li>
<li><strong>限制已连接的工具。</strong>权限越少，错误回答被发给所有人的损害越小。</li>
<li><strong>约定留存期限。</strong>转录保存多久，谁能查看会议页面。</li>
</ul>`
  },
  take: {
    pt: "Um assistente que age dentro da reunião só é tão confiável quanto o combinado entre as pessoas que estão nela. Avise, defina o que fica de fora e revise o que ele escreve.",
    en: "An assistant that acts inside the meeting is only as trustworthy as the agreement among the people in it. Warn, define what stays out and review what it writes.",
    es: "Un asistente que actúa dentro de la reunión solo es tan confiable como el acuerdo entre las personas que están en ella. Avisa, define qué queda fuera y revisa lo que escribe.",
    zh: "在会议里行动的助手，可信度取决于与会者之间的约定。提前告知，划定哪些内容不纳入，并复核它写下的东西。"
  },
  sources: [
    { label: "Anthropic: Introducing Claude Meetings", url: "https://claude.com/resources/articles/claude-meetings", date: "12/11/2026" }
  ]
};
