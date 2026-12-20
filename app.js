const $=id=>document.getElementById(id),modal=$('modal')
const words=['Curiosidade','Criatividade','Autonomia','Leitura','Robótica','Esporte','Arte','Acolhimento'].map(t=>'<span>'+t+'</span>').join('')
const track=$('track'),motion=$('motion'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
track.innerHTML='<div>'+words+'</div><div aria-hidden="true">'+words+'</div>'
function pause(state){
track.classList.toggle('still',state)
motion.setAttribute('aria-label',state?'Reproduzir faixa':'Pausar faixa')
$('icon').setAttribute('d',state?'M3 1L14 8L3 15Z':'M3 2h3v12H3zm7 0h3v12h-3z')
}
pause(reduce.matches)
motion.onclick=()=>{track.classList.add('manual');pause(!track.classList.contains('still'))}
reduce.addEventListener?.('change',()=>{if(!track.classList.contains('manual'))pause(reduce.matches)})
$('menu').onclick=()=>$('menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'))
$('nav').onclick=()=>{if($('nav').classList.contains('open'))$('menu').click()}
const stages=[
['Educação Infantil','2 a 5 anos','Histórias, brincadeiras e experiências com tintas, sons e movimento dão ritmo à rotina. Na adaptação, a equipe combina com a família como serão os primeiros encontros.',['Infantil 2','Infantil 3','Infantil 4','Infantil 5']],
['Fundamental I','1º ao 5º ano','A turma lê em voz alta, escreve histórias e resolve problemas com jogos e materiais concretos. O portfólio individual acompanha as descobertas na leitura, escrita e matemática.',['1º ano','2º ano','3º ano','4º ano','5º ano']],
['Fundamental II','6º ao 9º ano','Os professores orientam a organização dos estudos nas diferentes disciplinas. Em projetos de ciência e robótica, os grupos desenham soluções, testam e apresentam suas ideias.',['6º ano','7º ano','8º ano','9º ano']],
['Ensino Médio','1ª à 3ª série','Oficinas de redação, simulados e conversas sobre profissões ajudam a organizar a preparação para o ENEM e as escolhas depois da escola.',['1ª série','2ª série','3ª série']]]
const spaces=[['Biblioteca','Na roda de leitura, cada turma escolhe livros, troca recomendações e leva histórias para ler em casa.',5],['Quadra','A quadra coberta recebe aulas de educação física, circuitos motores e jogos entre as turmas.',6],['Ateliê','Tintas, argila e colagens dão forma às ideias que nascem nas aulas e nas visitas ao pátio.',7],['Tecnologia','Da pesquisa orientada à programação, os alunos aprendem a criar, testar e compartilhar projetos digitais.',8],['Pátio','As árvores fazem sombra para o recreio e servem de ponto de partida para observar a natureza.',4]]
let place=0
function tour(i){place=(i+spaces.length)%spaces.length
let [title,desc,n]=spaces[place]
$('campus').className='pic p'+n;$('campus').setAttribute('aria-label',title)
$('counter').textContent=title+' · '+(place+1)+' de '+spaces.length
$('activity').textContent=desc
$('tabs').innerHTML=spaces.map(([t],j)=>`<button aria-pressed="${j===place}" onclick="tour(${j})">${t}</button>`).join('')}
tour(0)
$('levels').innerHTML=stages.map(([t,r],i)=>`<button onclick="stage(${i})"><span class="pic p${i}"></span><strong>${t}</strong><span>${r}</span><span class="line">Conhecer etapa</span></button>`).join('')
function show(title,s){$('content').innerHTML='<h3 id="title">'+title+'</h3>'+s;if(!modal.open)modal.showModal();modal.scrollTop=0}
function stage(i){let [name,range,description]=stages[i]
show(name,`<b>${range} · ${i===3?'Manhã':'Manhã ou tarde'}</b><p>${description}</p><div class="row"><button class="btn" onclick="requestInfo(false,${i})">Consultar vagas</button><button class="line" onclick="requestInfo(true,${i})">Agendar visita</button></div>`)}
$('faq').innerHTML=[
['Quais são os turnos?','Da Educação Infantil ao 9º ano, as turmas funcionam das 7h às 11h30 ou das 13h às 17h30. No Ensino Médio, as aulas são das 7h às 12h30, com atividades complementares a combinar.'],
['Como consultar mensalidades e bolsas?','Use Consultar vagas e indique a turma. A mensagem inclui um pedido de valores e condições de matrícula. Pergunte também sobre bolsas, material e uniforme.'],
['Como funciona a transferência?','Informe o ano escolar e a previsão de entrada à secretaria. A equipe consulta as vagas e orienta sobre documentação e acolhimento.'],
['Como a família acompanha o aprendizado?','A equipe organiza reuniões por turma e conversas individuais. A secretaria encaminha pedidos de reunião com a coordenação.'],
['É possível conhecer a escola antes de decidir?','Sim. Escolha uma preferência de dia e horário no formulário de visita. Aguarde a confirmação da secretaria antes de se deslocar.'],
['Como conversar sobre acessibilidade?','Solicite uma conversa reservada com a coordenação para tratar de acessibilidade e apoio pedagógico. Não inclua dados sensíveis da criança na mensagem inicial.']
].map(([q,a])=>'<details><summary>'+q+'</summary><p>'+a+'</p></details>').join('')
let marks=new Set()
function checklist(){
show('Documentos para conferir','<p>Lista indicativa. Confirme os itens com a secretaria. As marcações duram até a página ser recarregada.</p>'+['Documento do responsável','Documento do estudante','Comprovante de residência','Declaração de transferência, se aplicável','Histórico escolar, se aplicável'].map((v,i)=>`<label class="check"><input type="checkbox" ${marks.has(i)?'checked':''} onchange="this.checked?marks.add(${i}):marks.delete(${i})">${v}</label>`).join('')+'<button class="btn" onclick="talk(\'Olá! Gostaria de confirmar a lista de documentos para matrícula.\')">Confirmar com a secretaria</button>')
}
function times(date,now=Date.now()){
let day=new Date(date+'T12:00:00-03:00').getUTCDay()
if(!day||day===6)return []
return ['09:00','10:00','11:00','14:00','15:00','16:00'].filter(t=>Date.parse(date+'T'+t+':00-03:00')>now)
}
const opts=arr=>arr.map(s=>'<option>'+s+'</option>').join('')
let draft={}
function requestInfo(visit=false,i=0,edit=false){
let today=new Date().toLocaleDateString('sv-SE',{timeZone:'America/Fortaleza'})
show(visit?'Visita em família':'Matrículas 2027',`<form id="plan"><label>Primeiro nome do responsável<input name="nome" autocomplete="given-name" maxlength="55" pattern=".*\\S.*" required></label>
<label>Etapa de ensino<select name="etapa" id="level">${opts(stages.map(s=>s[0]))}</select></label>
<div class="pair"><label>Turma de interesse<select name="turma" id="grade"></select></label><label>Turno preferido<select name="turno" id="shift"></select></label></div>
${visit?`<div class="pair"><label>Dia da visita<input type="date" id="day" name="dia" min="${today}" required></label><label>Preferência de horário<select id="hour" name="hora" required></select></label></div><p role="status" id="warning"></p>`:''}
<p class="note">Solicitação sujeita à confirmação da secretaria. Não informe dados pessoais do estudante.</p><button class="btn">Revisar mensagem</button></form>`)
let level=$('level'),plan=$('plan')
level.selectedIndex=i
level.onchange=()=>{let k=level.selectedIndex;$('grade').innerHTML=opts(['A confirmar',...stages[k][3]]);$('shift').innerHTML=opts(k===3?['Manhã']:['Sem preferência','Manhã','Tarde'])}
level.onchange()
function update(){let list=times($('day').value);$('hour').innerHTML='<option value="">Escolher</option>'+opts(list);$('warning').textContent=!list.length&&$('day').value?'Escolha outro dia útil com horário futuro.':''}
if(visit){$('day').onchange=update;update()}
if(edit){for(let key of ['nome','turma','turno'])plan.elements.namedItem(key).value=draft[key]
if(visit){$('day').value=draft.dia;update();$('hour').value=draft.hora}}
plan.onsubmit=e=>{e.preventDefault();let d=Object.fromEntries(new FormData(plan))
if(visit&&!times(d.dia).includes(d.hora)){update();return}
draft={...d,visit,index:level.selectedIndex}
talk(`Olá, Colégio Solavia! Meu nome é ${d.nome.trim()}. ${visit?'Gostaria de visitar a escola no dia '+d.dia.split('-').reverse().join('/')+' às '+d.hora+'. Podem confirmar esse horário?':'Gostaria de consultar vagas, mensalidades e condições de matrícula para 2027.'}
Etapa: ${d.etapa}
Turma: ${d.turma}
Turno: ${d.turno}`,true)}
}
function talk(text='Olá, Colégio Solavia! Gostaria de conversar com a secretaria.',edit=false){
show('Mensagem à secretaria',`<textarea rows="7" id="msg" aria-label="Mensagem"></textarea><p class="note">Demonstração sem número cadastrado. Escolha o destinatário no WhatsApp ou copie a mensagem. Nenhuma reserva ou matrícula foi feita.</p><div class="row"><button id="wa" class="btn">Abrir WhatsApp</button><button class="line" id="copy">Copiar</button>${edit?'<button class="line" onclick="requestInfo(draft.visit,draft.index,true)">Editar dados</button>':''}</div>`)
$('msg').value=text
$('wa').onclick=()=>window.open('https://wa.me/?text='+encodeURIComponent($('msg').value),'_blank','noopener')
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('msg').value);$('copy').textContent='Copiado'}catch{$('msg').select();$('copy').textContent='Use o menu Copiar'}}
}
function privacy(){show('Privacidade','<p>Os dados digitados ficam na memória desta página até você recarregar ou fechar a aba. Abrir o WhatsApp transfere a mensagem para esse serviço. Você escolhe o destinatário e confirma o envio.</p><p>Não envie documentos, fotos ou dados de saúde dos alunos por este formulário.</p>')}
