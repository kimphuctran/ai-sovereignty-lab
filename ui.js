const $=s=>document.getElementById(s), t=(en,vi)=>v?vi:en;
let v=false,choice=0,p,clock=null;
const presets=[[80,85,90,90,85,4,5],[80,85,90,95,0,4,5],[80,85,90,0,95,4,5],[85,15,90,90,85,4,5],[80,85,0,90,85,4,5],[80,85,65,70,65,4,5],reference];
const pct=x=>(100*x).toFixed(1)+'%',fmt=x=>x.toFixed(1),put=(id,val)=>$(id).textContent=val;
function labels(){return t(['Recognise and retain','Share across institutions','Protect challenges','Authorise correction','Keep a viable fallback','New opportunities','Capability loss'],['Nhận diện và lưu giữ','Chia sẻ liên tổ chức','Bảo vệ quyền phản biện','Thẩm quyền sửa đổi','Phương án thay thế khả thi','Cơ hội học mới','Hao hụt năng lực'])}
function drawUI(){
 document.documentElement.lang=v?'vi':'en';
 put('lang',t('Tiếng Việt','English'));
 put('kicker',t('Hospital network  /  Procurement stress test  ·  Illustrative model','Mạng lưới bệnh viện  /  Thử nghiệm tình huống  ·  Mô hình minh họa'));
 put('question',t('Who can change course?','Ai có thể đổi hướng?'));
 put('lead',t('A software update causes an AI system to miss urgent referrals. Two hospital networks start with the same resources. Which can detect the problem and switch safely within 30 days?','Sau khi cập nhật, AI bỏ sót các ca chuyển tuyến khẩn cấp. Hai mạng lưới bệnh viện có cùng nguồn lực ban đầu. Bên nào có thể phát hiện vấn đề và chuyển sang phương án an toàn trong 30 ngày?'));
 put('conditions',t('Collective learning','Học hỏi tập thể'));put('reset',t('↺ Reset','↺ Đặt lại'));
 put('commonTitle',t('Shared inputs · both networks','Điều kiện chung cho hai mạng lưới'));
 put('equal',t('Match the reference settings','Đặt bằng mạng lưới đối chứng'));
 const names=t(['Coordinated learning','Authority without a fallback','Fallback without authority','Isolated teams','Unprotected challenge','Retention and sharing only','Reference network','Custom experiment'],['Học hỏi có phối hợp','Có quyền nhưng thiếu phương án','Có phương án nhưng thiếu thẩm quyền','Các nhóm biệt lập','Phản biện không được bảo vệ','Chỉ tăng lưu giữ và chia sẻ','Mạng lưới đối chứng','Tự điều chỉnh']);
 $('scenario').innerHTML=names.map((s,i)=>'<option '+(i===presets.length?'disabled':'')+'>'+s+'</option>').join('');
 const notes=t(['Share of learning opportunities documented for reuse.','Share of documented methods other sites can use.','Chance that a valid concern reaches formal review.','Chance that a reviewed concern leads to a binding decision.','Chance that an approved switch can be carried out safely.','Candidate evaluation procedures per month.','Monthly share lost through turnover or obsolescence.'],['Tỷ lệ cơ hội được ghi lại để tái sử dụng.','Tỷ lệ phương pháp đã lưu mà nơi khác sử dụng được.','Xác suất phản biện có căn cứ được xem xét chính thức.','Xác suất xem xét dẫn đến quyết định có hiệu lực.','Xác suất thực hiện an toàn việc chuyển đổi đã duyệt.','Số quy trình đánh giá tiềm năng mỗi tháng.','Tỷ lệ mất đi mỗi tháng do thay người hoặc lỗi thời.']);
 $('controls').innerHTML=$('common').innerHTML='';
 labels().forEach((name,i)=>{$(i<5?'controls':'common').insertAdjacentHTML('beforeend','<label><span class="pair">'+name+'<output id="o'+i+'"></output></span><input aria-label="'+name+'" type="range" min="0" max="'+(i===5?12:i===6?25:100)+'" step="1" id="r'+i+'"><small>'+notes[i]+'</small></label>');$('r'+i).oninput=e=>{p[i]=+e.target.value;choice=presets.length;render()}});
 const mode=Math.max(0,$('mode').selectedIndex);
 $('mode').innerHTML=t('<option>Usable procedures</option><option>Safe switch (%)</option>','<option>Quy trình dùng được</option><option>Chuyển an toàn (%)</option>');$('mode').selectedIndex=mode;
 $('legend').innerHTML='<span>'+t('Your network','Mạng lưới của bạn')+'</span><span>'+t('Reference network','Mạng lưới đối chứng')+'</span>';
 put('path',t('From evidence to action','Từ bằng chứng tới hành động'));put('hint',t('Expected cases reaching each stage per 100 incidents. Amber marks show the reference.','Số ca kỳ vọng qua từng bước trên 100 sự cố. Vạch vàng là kết quả đối chứng.'));
 put('method',t('Model, assumptions and limits','Mô hình, giả định và giới hạn'));
 put('disclaimer',t('Synthetic scenarios only','Chỉ sử dụng tình huống giả lập'));
 $('explain').innerHTML=t(
 '<p>The review proposes five institutional conditions and a candidate capability balance (sections 4.2 and equation 2). The hospital examples motivate this experiment. All numerical rules below are illustrative extensions. No parameter was estimated from hospital or national data.</p>',
 '<p>Bài tổng quan đề xuất năm điều kiện thể chế và phương trình cân bằng năng lực (mục 4.2 và phương trình 2). Hai ví dụ bệnh viện gợi ý cho mô phỏng này. Các quy tắc định lượng sau là phần mở rộng minh họa. Không có tham số nào được ước lượng từ dữ liệu bệnh viện hay quốc gia.</p>')+
 '<code>C₀ = 4 &nbsp; · &nbsp; χ = r × s &nbsp; · &nbsp; Cₘ₊₁ = (1 − δ) Cₘ + I χ<br>P = (1 − exp(−Cₘ / 12)) × q × a × f</code>'+
 t('<p>C is the expected stock of procedures the network can use independently. Each month I opportunities are retained at rate r and shared at rate s. A fraction δ of the previous stock expires. The reference uses r = s = 50%, q = 65%, a = 70%, f = 65%. Both networks share I and δ.</p><p>At the selected month a single incident occurs. Assume the number of applicable procedures is Poisson with mean C/12. At least one detects the issue. Protected review q, binding authority a and feasible execution f are successive conditional probabilities within the response window. The 12-procedure scale and 30-day window are assumptions. The comparison tests mechanisms, not national rankings, clinical safety or causal effects. A justified decision to stay is outside this scenario.</p>',
 '<p>C là số quy trình kỳ vọng mà mạng lưới tự sử dụng được. Mỗi tháng có I cơ hội, tỷ lệ lưu giữ r và chia sẻ s. Tỷ lệ δ của số quy trình cũ mất đi. Đối chứng cố định r = s = 50%, q = 65%, a = 70%, f = 65%. Hai bên dùng chung I và δ.</p><p>Một sự cố xảy ra ở tháng được chọn. Giả định số quy trình phù hợp có phân phối Poisson với trung bình C/12. Có ít nhất một quy trình phù hợp là phát hiện được sự cố. Phản biện được bảo vệ q, thẩm quyền a và khả năng thực hiện f là các xác suất có điều kiện kế tiếp trong thời hạn xử lý. Hệ số 12 và thời hạn 30 ngày là giả định. Không dùng để xếp hạng quốc gia, đánh giá an toàn lâm sàng hoặc suy luận nhân quả. Mô hình không xét trường hợp giữ nguyên hệ thống là hợp lý.</p>');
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
 put('scenarioNote',t('Change one condition at a time. Both networks face the same incident.','Thử thay đổi từng điều kiện. Hai mạng lưới đối mặt cùng một sự cố.'));
 p.forEach((x,i)=>{$('r'+i).value=x;put('o'+i,x+(i===5?'':'%'))});
 put('result',t('Safe switch within 30 days · incident in month ','Chuyển an toàn trong 30 ngày · sự cố tháng ')+m);
 $('metrics').innerHTML=[['mint',pct(r.success),t('Your network','Của bạn')],['gold',pct(b.success),t('Reference','Đối chứng')],['',(diff>0?'+':'')+fmt(diff),t('Percentage points','Điểm phần trăm')]].map(([c,n,l])=>'<div><span class="num '+c+'">'+n+'</span><small>'+l+'</small></div>').join('');
 const block=[2,3,4].filter(i=>p[i]===0);
 put('lesson',block.length?t('The network retains '+fmt(r.c)+' procedures, but the response stops here: ','Mạng lưới giữ được '+fmt(r.c)+' quy trình, nhưng không thể vượt qua bước ')+block.map(i=>labels()[i]).join(' / ')+'.':t('From the same '+p[5]+' monthly opportunities, your network converts '+pct(p[0]*p[1]/10000)+' into shared procedures. The reference converts 25%.','Với cùng '+p[5]+' cơ hội mỗi tháng, mạng lưới của bạn chuyển '+pct(p[0]*p[1]/10000)+' thành quy trình dùng chung. Đối chứng chuyển được 25%.'));
 put('chartTitle',$('mode').selectedIndex?t('Chance of a safe switch','Xác suất chuyển an toàn'):t('Retained capability','Năng lực tích lũy'));
 put('stamp',t('Month ','Tháng ')+m+' / 24');put('play',clock?t('Ⅱ Pause','Ⅱ Dừng'):t('▶ Play','▶ Chạy'));graph(data,m);
 put('balance',t('Usable procedures: ','Quy trình dùng được: ')+fmt(r.c)+t(' vs ',' so với ')+fmt(b.c)+t(' in the reference. This month: +',' ở đối chứng. Tháng này: +')+fmt(r.gained)+t(' gained, −',' tích lũy, −')+fmt(r.lost)+t(' lost.',' hao hụt.'));
 $('bars').innerHTML=t(['Issue detected','Challenge heard','Action authorised','Fallback activated'],['Phát hiện','Phản biện','Phê duyệt','Chuyển an toàn']).map((s,i)=>'<div class="stage"><span>'+s+'</span><div class="bar"><div class="fill" style="width:'+100*r.stages[i]+'%"></div><div class="mark" style="left:'+100*b.stages[i]+'%"></div></div><strong>'+fmt(r.stages[i]*100)+'</strong></div>').join('');
 const tests=p.slice(0,5).map((x,i)=>{let q=p.slice();q[i]=Math.min(100,x+10);return [(simulate(q)[m].success-r.success)*100,i,q[i]]}).sort((x,y)=>y[0]-x[0]),[gain,i,end]=tests[0];
 put('advice',gain<1e-8?t('No single increase helps at this horizon. Check for multiple closed gates, exhausted inputs or conditions already at 100%.','Tăng riêng từng điều kiện chưa cải thiện kết quả. Kiểm tra các khâu bị chặn, đầu vào hoặc mức trần 100%.'):t('Largest gain tested at month '+m+' · ','Mức tăng lớn nhất thử được ở tháng '+m+' · ')+labels()[i]+' '+p[i]+'% → '+end+'%: +'+gain.toFixed(2)+t(' percentage points. Each test raises one condition by up to 10 points from month 0, with all others fixed. Costs are excluded.',' điểm phần trăm. Mỗi lần thử tăng một điều kiện tối đa 10 điểm từ tháng 0, giữ nguyên các yếu tố khác. Chưa xét chi phí.'));
}
function stop(){clearInterval(clock);clock=null}
function choose(n){stop();choice=n;p=presets[n].slice();drawUI()}
$('scenario').onchange=e=>choose(e.target.selectedIndex);
$('lang').onclick=()=>{v=!v;drawUI()};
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
