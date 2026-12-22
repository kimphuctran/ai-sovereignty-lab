const $=s=>document.getElementById(s);
let lang,copy,choice=0,p,clock=null;
const languages=['en','fr','vi','nl'];
const messages={
  labels: [["Recognise and retain", "Share across institutions", "Protect challenges", "Authorise correction", "Keep a viable fallback", "New opportunities", "Capability loss"], ["Repérer et conserver", "Partager entre établissements", "Protéger la contestation", "Autoriser la correction", "Prévoir une solution de repli", "Nouvelles occasions d’apprendre", "Perte de capacité"], ["Nhận diện và lưu giữ", "Chia sẻ liên tổ chức", "Bảo vệ quyền phản biện", "Thẩm quyền sửa đổi", "Phương án thay thế khả thi", "Cơ hội học mới", "Hao hụt năng lực"], ["Herkennen en behouden", "Delen tussen instellingen", "Tegenspraak beschermen", "Correctie toestaan", "Een haalbaar alternatief behouden", "Nieuwe leerkansen", "Capaciteitsverlies"]],
  language: ["Language", "Langue", "Ngôn ngữ", "Taal"],
  kicker: ["Hospital network  /  Procurement stress test  ·  Illustrative model", "Réseau hospitalier / Mise à l’épreuve des achats · Modèle illustratif", "Mạng lưới bệnh viện  /  Thử nghiệm tình huống  ·  Mô hình minh họa", "Ziekenhuisnetwerk / Stresstest voor inkoop · Illustratief model"],
  question: ["Who can change course?", "Qui peut changer de cap ?", "Ai có thể đổi hướng?", "Wie kan van koers veranderen?"],
  lead: ["A software update causes an AI system to miss urgent referrals. Two hospital networks start with the same resources. Which can detect the problem and switch safely within 30 days?", "Après une mise à jour, un système d’IA ne repère plus certaines demandes urgentes de prise en charge. Deux réseaux hospitaliers disposent au départ des mêmes ressources. Lequel peut détecter le problème et passer à une solution sûre en 30 jours ?", "Sau khi cập nhật, AI bỏ sót các ca chuyển tuyến khẩn cấp. Hai mạng lưới bệnh viện có cùng nguồn lực ban đầu. Bên nào có thể phát hiện vấn đề và chuyển sang phương án an toàn trong 30 ngày?", "Na een software-update mist een AI-systeem dringende doorverwijzingen. Twee ziekenhuisnetwerken starten met dezelfde middelen. Welk netwerk kan het probleem opsporen en binnen 30 dagen veilig overstappen?"],
  conditions: ["Collective learning", "Apprentissage collectif", "Học hỏi tập thể", "Collectief leren"],
  reset: ["↺ Reset", "↺ Réinitialiser", "↺ Đặt lại", "↺ Herstellen"],
  commonTitle: ["Shared inputs · both networks", "Paramètres communs aux deux réseaux", "Điều kiện chung cho hai mạng lưới", "Gedeelde instellingen voor beide netwerken"],
  equal: ["Match the reference settings", "Reprendre les réglages de référence", "Đặt bằng mạng lưới đối chứng", "Referentie-instellingen overnemen"],
  scenarios: [["Coordinated learning", "Authority without a fallback", "Fallback without authority", "Isolated teams", "Unprotected challenge", "Retention and sharing only", "Reference network", "Custom experiment"], ["Apprentissage coordonné", "Autorité sans solution de repli", "Solution de repli sans autorité", "Équipes isolées", "Contestation sans protection", "Conservation et partage seuls", "Réseau de référence", "Expérience personnalisée"], ["Học hỏi có phối hợp", "Có quyền nhưng thiếu phương án", "Có phương án nhưng thiếu thẩm quyền", "Các nhóm biệt lập", "Phản biện không được bảo vệ", "Chỉ tăng lưu giữ và chia sẻ", "Mạng lưới đối chứng", "Tự điều chỉnh"], ["Gecoördineerd leren", "Bevoegdheid zonder alternatief", "Alternatief zonder bevoegdheid", "Geïsoleerde teams", "Onbeschermde tegenspraak", "Alleen kennisbehoud en kennisdeling", "Referentienetwerk", "Eigen experiment"]],
  notes: [["Share of learning opportunities documented for reuse.", "Share of documented methods other sites can use.", "Chance that a valid concern reaches formal review.", "Chance that a reviewed concern leads to a binding decision.", "Chance that an approved switch can be carried out safely.", "Candidate evaluation procedures per month.", "Monthly share lost through turnover or obsolescence."], ["Part des occasions d’apprendre consignées en vue d’une réutilisation.", "Part des méthodes documentées utilisables par les autres sites.", "Probabilité qu’une alerte fondée fasse l’objet d’un examen formel.", "Probabilité que cet examen aboutisse à une décision contraignante.", "Probabilité de mettre en œuvre le changement approuvé en toute sécurité.", "Nombre de procédures d’évaluation envisageables par mois.", "Part perdue chaque mois du fait des départs ou de l’obsolescence."], ["Tỷ lệ cơ hội được ghi lại để tái sử dụng.", "Tỷ lệ phương pháp đã lưu mà nơi khác sử dụng được.", "Xác suất phản biện có căn cứ được xem xét chính thức.", "Xác suất xem xét dẫn đến quyết định có hiệu lực.", "Xác suất thực hiện an toàn việc chuyển đổi đã duyệt.", "Số quy trình đánh giá tiềm năng mỗi tháng.", "Tỷ lệ mất đi mỗi tháng do thay người hoặc lỗi thời."], ["Aandeel van de leerkansen dat wordt vastgelegd voor hergebruik.", "Aandeel van de vastgelegde methoden dat andere locaties kunnen gebruiken.", "Kans dat een gegronde melding formeel wordt onderzocht.", "Kans dat het onderzoek tot een bindend besluit leidt.", "Kans dat een goedgekeurde overstap veilig kan worden uitgevoerd.", "Aantal mogelijke evaluatieprocedures per maand.", "Aandeel dat maandelijks verloren gaat door personeelsverloop of veroudering."]],
  modes: ["<option>Usable procedures</option><option>Safe switch (%)</option>", "<option>Procédures utilisables</option><option>Transition sûre (%)</option>", "<option>Quy trình dùng được</option><option>Chuyển an toàn (%)</option>", "<option>Bruikbare procedures</option><option>Veilige overstap (%)</option>"],
  network: ["Your network", "Votre réseau", "Mạng lưới của bạn", "Uw netwerk"],
  reference: ["Reference network", "Réseau de référence", "Mạng lưới đối chứng", "Referentienetwerk"],
  path: ["From evidence to action", "Des constats à l’action", "Từ bằng chứng tới hành động", "Van bewijs naar actie"],
  hint: ["Expected cases reaching each stage per 100 incidents. Amber marks show the reference.", "Nombre attendu de cas à chaque étape pour 100 incidents. Les repères orange indiquent les valeurs de référence.", "Số ca kỳ vọng qua từng bước trên 100 sự cố. Vạch vàng là kết quả đối chứng.", "Verwacht aantal gevallen per fase op 100 incidenten. De oranje streepjes tonen de referentie."],
  method: ["Model, assumptions and limits", "Modèle, hypothèses et limites", "Mô hình, giả định và giới hạn", "Model, aannames en beperkingen"],
  disclaimer: ["Synthetic scenarios only", "Scénarios fictifs uniquement", "Chỉ sử dụng tình huống giả lập", "Alleen fictieve scenario’s"],
  intro: ["<p>The review proposes five institutional conditions and a candidate capability balance (sections 4.2 and equation 2). The hospital examples motivate this experiment. All numerical rules below are illustrative extensions. No parameter was estimated from hospital or national data.</p>", "<p>L’article propose cinq conditions institutionnelles et un bilan de capacité (section 4.2 et équation 2). Les exemples hospitaliers inspirent cette expérience. Les règles numériques ci-dessous servent d’illustration. Aucun paramètre ne provient de données hospitalières ou nationales.</p>", "<p>Bài tổng quan đề xuất năm điều kiện thể chế và phương trình cân bằng năng lực (mục 4.2 và phương trình 2). Hai ví dụ bệnh viện gợi ý cho mô phỏng này. Các quy tắc định lượng sau là phần mở rộng minh họa. Không có tham số nào được ước lượng từ dữ liệu bệnh viện hay quốc gia.</p>", "<p>Het artikel beschrijft vijf institutionele voorwaarden en een mogelijke capaciteitsbalans (paragraaf 4.2 en vergelijking 2). De ziekenhuisvoorbeelden vormen de basis voor dit experiment. De rekenregels hieronder dienen als illustratie. Geen enkele parameter is geschat op basis van ziekenhuisgegevens of nationale gegevens.</p>"],
  assumptions: ["<p>C is the expected stock of procedures the network can use independently. Each month I opportunities are retained at rate r and shared at rate s. A fraction δ of the previous stock expires. The reference uses r = s = 50%, q = 65%, a = 70%, f = 65%. Both networks share I and δ.</p><p>At the selected month a single incident occurs. Assume the number of applicable procedures is Poisson with mean C/12. At least one detects the issue. Protected review q, binding authority a and feasible execution f are successive conditional probabilities within the response window. The 12-procedure scale and 30-day window are assumptions. The comparison tests mechanisms, not national rankings, clinical safety or causal effects. A justified decision to stay is outside this scenario.</p>", "<p>C représente le nombre attendu de procédures que le réseau peut utiliser de façon autonome. Chaque mois, sur I occasions, une proportion r est conservée et une proportion s de ces acquis est partagée. Une fraction δ du stock antérieur disparaît. Pour le réseau de référence, r = s = 50 %, q = 65 %, a = 70 % et f = 65 %. Les deux réseaux ont les mêmes valeurs de I et δ.</p><p>Un incident survient au mois choisi. Le nombre de procédures applicables suit par hypothèse une loi de Poisson de moyenne C/12. Une seule suffit à détecter le problème. Les probabilités conditionnelles successives sont celles d’un examen protégé (q), d’une décision contraignante (a) et d’une mise en œuvre réalisable (f) dans le délai imparti. Le facteur 12 et le délai de 30 jours sont des hypothèses. Cette simulation ne permet ni de classer les pays, ni d’évaluer la sécurité clinique, ni d’établir une causalité. Elle exclut les cas où le maintien du système serait justifié.</p>", "<p>C là số quy trình kỳ vọng mà mạng lưới tự sử dụng được. Mỗi tháng có I cơ hội, tỷ lệ lưu giữ r và chia sẻ s. Tỷ lệ δ của số quy trình cũ mất đi. Đối chứng cố định r = s = 50%, q = 65%, a = 70%, f = 65%. Hai bên dùng chung I và δ.</p><p>Một sự cố xảy ra ở tháng được chọn. Giả định số quy trình phù hợp có phân phối Poisson với trung bình C/12. Có ít nhất một quy trình phù hợp là phát hiện được sự cố. Phản biện được bảo vệ q, thẩm quyền a và khả năng thực hiện f là các xác suất có điều kiện kế tiếp trong thời hạn xử lý. Hệ số 12 và thời hạn 30 ngày là giả định. Không dùng để xếp hạng quốc gia, đánh giá an toàn lâm sàng hoặc suy luận nhân quả. Mô hình không xét trường hợp giữ nguyên hệ thống là hợp lý.</p>", "<p>C is het verwachte aantal procedures dat het netwerk zelfstandig kan gebruiken. Van de I maandelijkse leerkansen wordt een aandeel r vastgelegd en daarvan wordt een aandeel s gedeeld. Een fractie δ van de bestaande voorraad gaat verloren. Voor de referentie geldt r = s = 50%, q = 65%, a = 70% en f = 65%. Beide netwerken hebben dezelfde I en δ.</p><p>In de gekozen maand doet zich één incident voor. We nemen aan dat het aantal toepasselijke procedures een Poissonverdeling met gemiddelde C/12 volgt. Eén procedure volstaat om het probleem te ontdekken. Beschermde beoordeling (q), bindende beslissingsbevoegdheid (a) en uitvoerbaarheid (f) zijn opeenvolgende voorwaardelijke kansen binnen de reactietermijn. De schaalfactor 12 en de termijn van 30 dagen zijn aannames. Het model laat geen uitspraken toe over landenranglijsten, klinische veiligheid of oorzakelijke effecten. Het houdt geen rekening met situaties waarin het terecht is om het systeem te behouden.</p>"],
  scenarioNote: ["Change one condition at a time. Both networks face the same incident.", "Modifiez une condition à la fois. Les deux réseaux font face au même incident.", "Thử thay đổi từng điều kiện. Hai mạng lưới đối mặt cùng một sự cố.", "Wijzig één voorwaarde per keer. Beide netwerken krijgen met hetzelfde incident te maken."],
  result: ["Safe switch within 30 days · incident in month ", "Transition sûre en 30 jours · incident au mois ", "Chuyển an toàn trong 30 ngày · sự cố tháng ", "Veilige overstap binnen 30 dagen · incident in maand "],
  yours: ["Your network", "Votre réseau", "Của bạn", "Uw netwerk"],
  baseline: ["Reference", "Référence", "Đối chứng", "Referentie"],
  points: ["Percentage points", "Points de pourcentage", "Điểm phần trăm", "Procentpunten"],
  safe: ["Chance of a safe switch", "Probabilité d’une transition sûre", "Xác suất chuyển an toàn", "Kans op een veilige overstap"],
  stock: ["Retained capability", "Capacité conservée", "Năng lực tích lũy", "Behouden capaciteit"],
  month: ["Month ", "Mois ", "Tháng ", "Maand "],
  pause: ["Ⅱ Pause", "Ⅱ Pause", "Ⅱ Dừng", "Ⅱ Pauzeren"],
  play: ["▶ Play", "▶ Lecture", "▶ Chạy", "▶ Afspelen"],
  procedures: ["Usable procedures: ", "Procédures utilisables : ", "Quy trình dùng được: ", "Bruikbare procedures: "],
  versus: [" vs ", " contre ", " so với ", " tegenover "],
  thisMonth: [" in the reference. This month: +", " pour la référence. Ce mois-ci, + ", " ở đối chứng. Tháng này: +", " bij de referentie. Deze maand + "],
  gained: [" gained, −", " acquises et − ", " tích lũy, −", " erbij en − "],
  lost: [" lost.", " perdues.", " hao hụt.", " verloren."],
  stages: [["Issue detected", "Challenge heard", "Action authorised", "Fallback activated"], ["Problème détecté", "Alerte examinée", "Action autorisée", "Repli activé"], ["Phát hiện", "Phản biện", "Phê duyệt", "Chuyển an toàn"], ["Probleem ontdekt", "Melding onderzocht", "Actie goedgekeurd", "Alternatief ingezet"]],
  noGain: ["No single increase helps at this horizon. Check for multiple closed gates, exhausted inputs or conditions already at 100%.", "Aucune hausse isolée ne suffit à cet horizon. Vérifiez si plusieurs étapes sont bloquées, si les occasions sont épuisées ou si les taux atteignent déjà 100 %.", "Tăng riêng từng điều kiện chưa cải thiện kết quả. Kiểm tra các khâu bị chặn, đầu vào hoặc mức trần 100%.", "Geen enkele afzonderlijke verhoging helpt op dit tijdstip. Controleer of meerdere fasen geblokkeerd zijn, de leerkansen op zijn of de percentages al 100% bedragen."],
  test: [" percentage points. Each test raises one condition by up to 10 points from month 0, with all others fixed. Costs are excluded.", " points de pourcentage. Chaque essai augmente une seule condition de 10 points au maximum dès le mois 0. Les autres restent fixes. Les coûts sont exclus.", " điểm phần trăm. Mỗi lần thử tăng một điều kiện tối đa 10 điểm từ tháng 0, giữ nguyên các yếu tố khác. Chưa xét chi phí.", " procentpunt. Elke test verhoogt één voorwaarde vanaf maand 0 met maximaal 10 procentpunten. De andere blijven gelijk. Kosten tellen niet mee."],
  scenario: ["Scenario", "Scénario", "Kịch bản", "Scenario"],
  mode: ["Chart", "Graphique", "Biểu đồ", "Grafiek"],
  time: ["Month", "Mois", "Tháng", "Maand"],
  csv: ["Download CSV", "Télécharger le CSV", "Tải CSV", "CSV downloaden"],
  press: ["in press", "à paraître", "sắp xuất bản", "ter perse"],
  blocked: ["The network retains {c} procedures, but the response stops here: ", "Le réseau conserve {c} procédures, mais la réponse bloque à cette étape : ", "Mạng lưới giữ được {c} quy trình, nhưng không thể vượt qua bước ", "Het netwerk behoudt {c} procedures, maar de reactie stokt hier: "],
  lesson: ["From the same {n} monthly opportunities, your network converts {rate} into shared procedures. The reference converts 25%.", "Sur les mêmes {n} occasions mensuelles, votre réseau en transforme {rate} en procédures partagées, contre 25 % pour la référence.", "Với cùng {n} cơ hội mỗi tháng, mạng lưới của bạn chuyển {rate} thành quy trình dùng chung. Đối chứng chuyển được 25%.", "Van dezelfde {n} maandelijkse leerkansen zet uw netwerk {rate} om in gedeelde procedures. Het referentienetwerk zet 25% om."],
  gain: ["Largest gain tested at month ", "Gain maximal testé au mois ", "Mức tăng lớn nhất thử được ở tháng ", "Grootste geteste winst in maand "]
};
function setLanguage(code){
 lang=languages.includes(code)?code:'en';
 const index=languages.indexOf(lang);
 copy=Object.fromEntries(Object.entries(messages).map(([key,row])=>[key,row[index]]));
}
function number(x,digits){
 return x.toLocaleString(lang,{minimumFractionDigits:digits,maximumFractionDigits:digits});
}
const suffix=()=>lang==='fr'?' %':'%';
const languageKey='kpt-lab-language';
let requestedLanguage,preferredLanguage;
try{requestedLanguage=new URLSearchParams(location.search).get('lang')}catch{}
try{preferredLanguage=localStorage.getItem(languageKey)}catch{}
setLanguage([requestedLanguage,preferredLanguage,'en'].find(code=>languages.includes(code)));
const presets=[[80,85,90,90,85,4,5],[80,85,90,95,0,4,5],[80,85,90,0,95,4,5],[85,15,90,90,85,4,5],[80,85,0,90,85,4,5],[80,85,65,70,65,4,5],reference];
const pct=x=>fmt(100*x)+suffix(),fmt=x=>number(x,1),put=(id,val)=>$(id).textContent=val;
function labels(){return copy.labels}
function drawUI(){
 document.documentElement.lang=lang;
 $('lang').value=lang;
 for(const id of ['lang','time','mode','scenario','csv']) $(id).setAttribute('aria-label',copy[id==='lang'?'language':id]);
 $('csv').title=copy.csv;
 put('press',copy.press);

 put('kicker',copy.kicker);
 put('question',copy.question);
 put('lead',copy.lead);
 put('conditions',copy.conditions);put('reset',copy.reset);
 put('commonTitle',copy.commonTitle);
 put('equal',copy.equal);
 const names=copy.scenarios;
 $('scenario').innerHTML=names.map((s,i)=>'<option '+(i===presets.length?'disabled':'')+'>'+s+'</option>').join('');
 const notes=copy.notes;
 $('controls').innerHTML=$('common').innerHTML='';
 labels().forEach((name,i)=>{$(i<5?'controls':'common').insertAdjacentHTML('beforeend','<label><span class="pair">'+name+'<output id="o'+i+'"></output></span><input aria-label="'+name+'" type="range" min="0" max="'+(i===5?12:i===6?25:100)+'" step="1" id="r'+i+'"><small>'+notes[i]+'</small></label>');$('r'+i).oninput=e=>{p[i]=+e.target.value;choice=presets.length;render()}});
 const mode=Math.max(0,$('mode').selectedIndex);
 $('mode').innerHTML=copy.modes;$('mode').selectedIndex=mode;
 $('legend').innerHTML='<span>'+copy.network+'</span><span>'+copy.reference+'</span>';
 put('path',copy.path);put('hint',copy.hint);
 put('method',copy.method);
 put('disclaimer',copy.disclaimer);
 $('explain').innerHTML=copy.intro+
 '<code>C₀ = 4 &nbsp; · &nbsp; χ = r × s &nbsp; · &nbsp; Cₘ₊₁ = (1 − δ) Cₘ + I χ<br>P = (1 − exp(−Cₘ / 12)) × q × a × f</code>'+
 copy.assumptions;
 render();
}
function graph(series,m){
 const prob=$('mode').selectedIndex===1,get=r=>prob?r.success*100:r.c,W=$('chart').clientWidth||660,H=W<480?190:222,L=37,R=W-19,B=H-30,X=i=>L+(R-L)*i/24,top=prob?100:Math.max(4,Math.ceil(Math.max(...series.flat().map(get))/4)*4),Y=n=>B-(B-17)*n/top;
 let s='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+$('chartTitle').textContent+'" font-size="11" fill="#546b71">';
 for(let j=0;j<=4;j++){let h=Y(top*j/4);s+='<path stroke="#e0e8e5" d="M'+L+' '+h+'H'+R+'"/><text x="'+(L-8)+'" y="'+(h+4)+'" text-anchor="end">'+top*j/4+'</text>'}
 for(let i=0;i<=24;i+=4)s+='<text x="'+X(i)+'" y="'+(B+19)+'" text-anchor="middle">'+i+'</text>';
 s+='<rect x="'+X(m)+'" y="12" width="'+(R-X(m))+'" height="'+(B-12)+'" fill="#edf1f0" opacity=".58"/><path stroke="#698087" d="M'+X(m)+' 12V'+B+'"/>';
 series.forEach((g,k)=>{let color=k?'#b96312':'#008276',d=g.map((r,i)=>(i?'L':'M')+X(i)+' '+Y(get(r))).join('');if(!k)s+='<path fill="#008276" opacity=".07" d="'+d+'V'+B+'H'+L+'Z"/>';s+='<path d="'+d+'" stroke="'+color+'" stroke-width="3" '+(k?'stroke-dasharray="6 5"':'')+' fill="none"/><circle cx="'+X(m)+'" cy="'+Y(get(g[m]))+'" r="'+(k?4:6)+'" fill="'+color+'" stroke="white" stroke-width="1.5"/>'});
 $('chart').innerHTML=s+'</svg>'; $('chart').onclick=e=>{$('time').value=Math.round((e.clientX-$('chart').getBoundingClientRect().left-L)*24/(R-L));render()};
}
function render(){
 const m=+$('time').value, data=compare(p),r=data[0][m],b=data[1][m],diff=(r.success-b.success)*100;
 $('scenario').selectedIndex=choice;
 put('scenarioNote',copy.scenarioNote);
 p.forEach((x,i)=>{$('r'+i).value=x;put('o'+i,x+(i===5?'':suffix()))});
 put('result',copy.result+m);
 $('metrics').innerHTML=[['mint',pct(r.success),copy.yours],['gold',pct(b.success),copy.baseline],['',(diff>0?'+':'')+fmt(diff),copy.points]].map(([c,n,l])=>'<div><span class="num '+c+'">'+n+'</span><small>'+l+'</small></div>').join('');
 const block=[2,3,4].filter(i=>p[i]===0);
 put('lesson',block.length ? copy.blocked.replace('{c}',fmt(r.c))+block.map(i=>labels()[i]).join(' / ')+'.' :
  copy.lesson.replace('{n}',p[5]).replace('{rate}',pct(p[0]*p[1]/10000)));
 put('chartTitle',$('mode').selectedIndex?copy.safe:copy.stock);
 put('stamp',copy.month+m+' / 24');put('play',clock?copy.pause:copy.play);graph(data,m);
 put('balance',copy.procedures+fmt(r.c)+copy.versus+fmt(b.c)+copy.thisMonth+fmt(r.gained)+copy.gained+fmt(r.lost)+copy.lost);
 $('bars').innerHTML=copy.stages.map((s,i)=>'<div class="stage"><span>'+s+'</span><div class="bar"><div class="fill" style="width:'+100*r.stages[i]+'%"></div><div class="mark" style="left:'+100*b.stages[i]+'%"></div></div><strong>'+fmt(r.stages[i]*100)+'</strong></div>').join('');
 const tests=p.slice(0,5).map((x,i)=>{let q=p.slice();q[i]=Math.min(100,x+10);return [(simulate(q)[m].success-r.success)*100,i,q[i]]}).sort((x,y)=>y[0]-x[0]),[gain,i,end]=tests[0];
 put('advice',gain<1e-8?copy.noGain:copy.gain+m+' · '+labels()[i]+' '+p[i]+suffix()+' → '+end+suffix()+': +'+number(gain,2)+copy.test);
}
function stop(){clearInterval(clock);clock=null}
function choose(n){stop();choice=n;p=presets[n].slice();drawUI()}
$('scenario').onchange=e=>choose(e.target.selectedIndex);
$('lang').onchange=e=>{
 setLanguage(e.target.value);
 try{localStorage.setItem(languageKey,lang)}catch{}
 try{
  const url=new URL(location.href);
  url.searchParams.set('lang',lang);
  history.replaceState(history.state,'',url);
 }catch{}
 drawUI();
};
$('equal').onclick=()=>{p=[...reference.slice(0,5),...p.slice(5)];choice=presets.length;render()};
$('reset').onclick=()=>{$('time').value=18;$('mode').selectedIndex=0;choose(0)};
$('time').oninput=()=>{stop();render()};$('mode').onchange=render;
$('play').onclick=()=>{if(clock)stop();else{if(+$('time').value===24)$('time').value=0;clock=setInterval(()=>{$('time').value=+$('time').value+1;if(+$('time').value===24)stop();render()},480)}render()};
$('csv').onclick=()=>{
 const rows=['network,month,retention_pct,sharing_pct,challenge_pct,authority_pct,fallback_pct,input,loss_pct,stock,gained,lost,detected,heard,authorised,switched'];
 compare(p).forEach((g,k)=>g.forEach(r=>rows.push([k?'reference':'scenario',r.m,...(k?[...reference.slice(0,5),...p.slice(5)]:p),r.c,r.gained,r.lost,...r.stages].join(','))));
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([rows.join('\n')],{type:'text/csv'}));a.download='sovereignty-simulation.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
};
window.onresize=render;choose(0);
