(function(){
"use strict";
const CONFIG={url:"https://cxlcetkeukdtkolizitm.supabase.co",key:"sb_publishable_4k9MISz3eSr1ti81tLNmHQ_Z__5ZTOC",bucket:"documentos"};

/* ---------- utilidades ---------- */
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));
const MES=["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"];
const fd=d=>{if(!d)return"—";const[y,m,dd]=String(d).slice(0,10).split("-");return `${dd}/${m}/${y}`};
const today=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`};
const addDays=(iso,n)=>{const d=new Date(iso+"T12:00:00");d.setDate(d.getDate()+n);return d.toISOString().slice(0,10)};
const brl=v=>v==null||v===""?"—":"R$ "+Number(v).toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:2});
const toast=t=>{const el=document.createElement("div");el.className="toast";el.textContent=t;document.body.appendChild(el);setTimeout(()=>el.remove(),3200)};
const errMsg=e=>{const m=(e&&e.message)||String(e||"");if(/row-level|permission|policy|42501/i.test(m))return"Seu perfil não tem permissão para esta ação.";if(/duplicate|unique/i.test(m))return"Já existe um registro com esse valor (campo único).";if(/check constraint/i.test(m))return"Algum valor está fora do permitido. Confira os campos.";if(/mime|Invalid.*type/i.test(m))return"Tipo de arquivo não aceito. Use PDF, Word, JPG ou PNG.";if(/size|exceeded/i.test(m))return"Arquivo maior que 10 MB.";return m||"Erro inesperado."};

/* ---------- rótulos ---------- */
const L={
  situacao:{ativo:["Ativo","ok"],afastado:["Afastado","pend"],ferias:["Férias","sug"],desligado:["Desligado","neutral"]},
  tipo_contrato:{clt:"CLT",estagio:"Estágio",pj:"PJ",aprendiz:"Aprendiz",temporario:"Temporário"},
  ferias_status:{programada:["Programada","neutral"],em_analise:["Em análise","pend"],aprovada:["Aprovada","ok"],reprogramar:["Reprogramar","no"],a_confirmar:["A confirmar","pend"],tirada:["Tirada","sug"],cancelada:["Cancelada","neutral"]},
  atestado_tipo:{medico:"Médico",odontologico:"Odontológico",acompanhamento:"Acompanhamento",comparecimento:"Comparecimento",outro:"Outro"},
  ciclo_status:{planejado:["Planejado","neutral"],aberto:["Aberto","ok"],encerrado:["Encerrado","neutral"]},
  aval_tipo:{gestor:"Gestor",autoavaliacao:"Autoavaliação",rh:"RH","360":"360°"},
  aval_status:{rascunho:["Rascunho","pend"],concluida:["Concluída","ok"],feedback_dado:["Feedback dado","sug"]},
  pdi_status:{aberto:["Aberto","neutral"],em_andamento:["Em andamento","pend"],concluido:["Concluído","ok"],cancelado:["Cancelado","neutral"]},
  acao_tipo:{curso:"Curso",treinamento:"Treinamento",mentoria:"Mentoria",projeto:"Projeto",leitura:"Leitura",job_rotation:"Job rotation",outro:"Outro"},
  acao_status:{pendente:["Pendente","pend"],em_andamento:["Em andamento","sug"],concluida:["Concluída","ok"],cancelada:["Cancelada","neutral"]},
  vaga_status:{aberta:["Aberta","ok"],pausada:["Pausada","pend"],encerrada:["Encerrada","neutral"],cancelada:["Cancelada","neutral"]},
  etapa:{triagem:["Triagem","neutral"],entrevista_rh:["Entrevista RH","sug"],teste:["Teste","sug"],entrevista_gestor:["Entrevista gestor","sug"],proposta:["Proposta","pend"],contratado:["Contratado","ok"],reprovado:["Reprovado","no"],desistiu:["Desistiu","neutral"],banco_talentos:["Banco de talentos","neutral"]},
  origem_cand:{indicacao:"Indicação",linkedin:"LinkedIn",site:"Site",indeed:"Indeed",infojobs:"InfoJobs",whatsapp:"WhatsApp",espontaneo:"Espontâneo",outro:"Outro"},
  evento_tipo:{anotacao:"Anotação",mudanca_etapa:"Mudança de etapa",entrevista:"Entrevista",contato:"Contato",teste:"Teste"},
  camp_status:{planejamento:["Planejamento","neutral"],aprovada:["Aprovada","ok"],concluida:["Concluída","sug"],cancelada:["Cancelada","neutral"]},
  perfil:{admin:"Administrador",consulta:"Consulta"},
  doc_tipo:{rg_cpf:"RG / CPF",ctps:"CTPS",comprovante_residencia:"Comprovante de residência",contrato:"Contrato de trabalho",aditivo:"Aditivo contratual",certidao:"Certidão",diploma:"Diploma",certificado:"Certificado",titulo_eleitor:"Título de eleitor",reservista:"Reservista",cnh:"CNH",foto:"Foto 3x4",termo:"Termo assinado",declaracao:"Declaração",outro:"Outro"},
  exame_tipo:{admissional:"Admissional",periodico:"Periódico",retorno_trabalho:"Retorno ao trabalho",mudanca_risco:"Mudança de risco",demissional:"Demissional"},
  exame_res:{apto:["Apto","ok"],apto_restricao:["Apto c/ restrição","pend"],inapto:["Inapto","no"]},
  trein_cat:{nr:"NR (norma regulamentadora)",integracao:"Integração",interno:"Interno",externo:"Externo",obrigatorio:"Obrigatório",desenvolvimento:"Desenvolvimento"},
  part_status:{agendado:["Agendado","pend"],concluido:["Concluído","ok"],reprovado:["Reprovado","no"],faltou:["Faltou","neutral"]},
  ocor_tipo:{advertencia_verbal:["Advertência verbal","pend"],advertencia_escrita:["Advertência escrita","no"],suspensao:["Suspensão","no"],elogio:["Elogio","ok"],feedback:["Feedback","sug"],acidente_trabalho:["Acidente de trabalho","no"],falta_injustificada:["Falta injustificada","pend"],atraso:["Atraso","neutral"],outro:["Outro","neutral"]},
  benef_tipo:{vale_transporte:"Vale-transporte",vale_refeicao:"Vale-refeição",vale_alimentacao:"Vale-alimentação",plano_saude:"Plano de saúde",plano_odonto:"Plano odontológico",seguro_vida:"Seguro de vida",auxilio:"Auxílio",outro:"Outro"}
};
const lab=(map,v)=>{const x=L[map]&&L[map][v];return x==null?(v??"—"):(Array.isArray(x)?x[0]:x)};
const pill=(map,v)=>{const x=L[map]&&L[map][v];if(!x)return v?esc(v):"—";return Array.isArray(x)?`<span class="pill ${x[1]}">${esc(x[0])}</span>`:esc(x)};
const optsOf=map=>Object.keys(L[map]).map(k=>[k,lab(map,k)]);

/* ---------- estado ---------- */
const S={sb:null,me:null,tab:"painel",lk:{setores:[],cargos:[],funcionarios:[],vagas:[],criterios:[],ciclos:[],treinamentos:[],beneficios:[]},f:{}};
const isAdmin=()=>S.me&&S.me.perfil==="admin";
const byId=(list,id)=>list.find(x=>x.id===id);
const nomeFunc=id=>{const f=byId(S.lk.funcionarios,id);return f?f.nome_completo:"—"};
const nomeSetor=id=>{const f=byId(S.lk.setores,id);return f?f.nome:"—"};
const nomeCargo=id=>{const f=byId(S.lk.cargos,id);return f?f.nome:"—"};
const nomeVaga=id=>{const f=byId(S.lk.vagas,id);return f?f.titulo:"—"};

async function loadLookups(){
  const sb=S.sb;
  const [s,c,f,v,cr,ci,tr,be]=await Promise.all([
    sb.from("setores").select("*").order("nome"),
    sb.from("cargos").select("*").order("nome"),
    sb.from("funcionarios").select("id,nome_completo,situacao,setor_id,cargo_id,data_nascimento,data_admissao,matricula").order("nome_completo"),
    sb.from("vagas").select("*").order("data_abertura",{ascending:false}),
    sb.from("avaliacao_criterios").select("*").order("ordem"),
    sb.from("avaliacao_ciclos").select("*").order("data_inicio",{ascending:false,nullsFirst:false}),
    sb.from("treinamentos").select("*").order("nome"),
    sb.from("beneficios").select("*").order("nome")
  ]);
  S.lk={setores:s.data||[],cargos:c.data||[],funcionarios:f.data||[],vagas:v.data||[],criterios:cr.data||[],ciclos:ci.data||[],treinamentos:tr.data||[],beneficios:be.data||[]};
}

/* ---------- arquivos (bucket privado "documentos") ---------- */
const safeName=n=>n.normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^\w.\-]+/g,"_").slice(-80);
async function uploadFile(folder,file){
  if(file.size>10*1024*1024)throw new Error("Arquivo maior que 10 MB.");
  const path=`${folder}/${Date.now()}-${Math.random().toString(36).slice(2,7)}-${safeName(file.name)}`;
  const {error}=await S.sb.storage.from(CONFIG.bucket).upload(path,file,{upsert:false,contentType:file.type||undefined});
  if(error)throw error;
  return path;
}
async function openFile(path){
  const w=window.open("about:blank","_blank");
  const {data,error}=await S.sb.storage.from(CONFIG.bucket).createSignedUrl(path,300);
  if(error||!data){if(w)w.close();toast(errMsg(error));return}
  if(w)w.location=data.signedUrl;else location.href=data.signedUrl;
}
const fileLabel=p=>p?decodeURIComponent(p.split("/").pop().replace(/^\d+-[a-z0-9]+-/,"")):"";
document.addEventListener("click",e=>{const b=e.target.closest("[data-open-file]");if(b){e.preventDefault();e.stopPropagation();openFile(b.dataset.openFile)}});
const fileBtn=p=>p?`<button class="btn sm" data-open-file="${esc(p)}" title="${esc(fileLabel(p))}">Ver arquivo</button>`:`<span class="sub">—</span>`;

/* ---------- formulário genérico ---------- */
/* campo: {k,l,t:'text|textarea|date|number|money|select|fk|file|email|tel|stars',o:opções|chave de L,fk:'setores|cargos|funcionarios|vagas|ciclos',req,full,help,folder} */
function fkOptions(fk){
  if(fk==="setores")return S.lk.setores.map(x=>[x.id,x.nome+(x.ativo?"":" (inativo)")]);
  if(fk==="cargos")return S.lk.cargos.map(x=>[x.id,x.nome+(x.ativo?"":" (inativo)")]);
  if(fk==="funcionarios")return S.lk.funcionarios.map(x=>[x.id,x.nome_completo+(x.situacao==="desligado"?" (desligado)":"")]);
  if(fk==="vagas")return S.lk.vagas.map(x=>[x.id,x.titulo+(x.status!=="aberta"?` (${lab("vaga_status",x.status).toLowerCase()})`:"")]);
  if(fk==="ciclos")return S.lk.ciclos.map(x=>[x.id,x.nome]);
  if(fk==="treinamentos")return S.lk.treinamentos.map(x=>[x.id,x.nome+(x.ativo?"":" (inativo)")]);
  if(fk==="beneficios")return S.lk.beneficios.map(x=>[x.id,x.nome+(x.ativo?"":" (inativo)")]);
  return [];
}
function fieldHTML(fl,val){
  const dis=isAdmin()?"":" disabled";
  const req=fl.req?" required":"";
  const cls=fl.full||fl.t==="textarea"||fl.t==="file"?"f full":"f";
  const name=`name="${fl.k}"`;
  const help=fl.help?`<small>${esc(fl.help)}</small>`:"";
  let inp;
  if(fl.t==="textarea")inp=`<textarea ${name}${req}${dis}>${esc(val)}</textarea>`;
  else if(fl.t==="select"||fl.t==="fk"){
    const op=fl.t==="fk"?fkOptions(fl.fk):(typeof fl.o==="string"?optsOf(fl.o):fl.o);
    inp=`<select ${name}${req}${dis}>${fl.req&&val!=null?"":`<option value="">—</option>`}${op.map(([k,t])=>`<option value="${esc(k)}"${String(k)===String(val??"")?" selected":""}>${esc(t)}</option>`).join("")}</select>`;
  }
  else if(fl.t==="stars")inp=`<select ${name}${dis}><option value="">—</option>${[1,2,3,4,5].map(n=>`<option value="${n}"${String(val)===String(n)?" selected":""}>${"★".repeat(n)}${"☆".repeat(5-n)} (${n})</option>`).join("")}</select>`;
  else if(fl.t==="file"){
    return `<div class="${cls}" style="display:flex;flex-direction:column;gap:5px;font-size:13px;font-weight:500">${esc(fl.l)}${help}
      <div class="file" data-file="${fl.k}"><span class="name">${val?esc(fileLabel(val)):"Nenhum arquivo anexado"}</span>
      ${val?fileBtn(val):""}
      ${isAdmin()?`<label class="btn sm">${val?"Trocar arquivo":"Anexar arquivo"}<input type="file" accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"></label>`:""}
      ${isAdmin()&&val?`<button type="button" class="btn sm ghost" data-clear>Remover</button>`:""}
      <input type="hidden" ${name} value="${esc(val||"")}"></div></div>`;
  }
  else{
    const type={date:"date",number:"number",money:"number",email:"email",tel:"tel"}[fl.t]||"text";
    const step=fl.t==="money"?' step="0.01" min="0"':fl.t==="number"?' step="any"':"";
    inp=`<input type="${type}" ${name} value="${esc(val??"")}"${step}${req}${dis}${fl.max?` maxlength="${fl.max}"`:""}>`;
  }
  return `<label class="${cls}">${esc(fl.l)}${fl.req?" *":""}${help}${inp}</label>`;
}
function wireFiles(root){
  root.querySelectorAll(".file").forEach(box=>{
    const inp=box.querySelector("input[type=file]"),hid=box.querySelector("input[type=hidden]"),nm=box.querySelector(".name");
    if(inp)inp.addEventListener("change",()=>{const f=inp.files[0];box._file=f||null;nm.textContent=f?`${f.name} (será enviado ao salvar)`:(hid.value?fileLabel(hid.value):"Nenhum arquivo anexado")});
    const clr=box.querySelector("[data-clear]");
    if(clr)clr.addEventListener("click",()=>{hid.value="";box._file=null;nm.textContent="Arquivo será removido ao salvar";box.querySelectorAll("[data-open-file]").forEach(b=>b.remove());clr.remove()});
  });
}
async function readForm(form,fields){
  const out={};
  for(const fl of fields){
    if(fl.t==="file"){
      const box=form.querySelector(`.file[data-file="${fl.k}"]`);
      const hid=box.querySelector("input[type=hidden]");
      if(box._file){out[fl.k]=await uploadFile(fl.folder||"outros",box._file)}else out[fl.k]=hid.value||null;
      continue;
    }
    const el=form.elements[fl.k];if(!el)continue;
    let v=el.value.trim();
    if(v===""){out[fl.k]=null;continue}
    if(fl.t==="number"||fl.t==="money"||fl.t==="stars")v=Number(v);
    else if(fl.t==="fk")v=Number(v);
    else if(fl.k==="cpf")v=v.replace(/\D/g,"");
    else if(fl.k==="uf")v=v.toUpperCase().slice(0,2);
    out[fl.k]=v;
  }
  return out;
}

/* ---------- diálogo ---------- */
const dlg=$("#dlg"),dlgBody=$("#dlgBody");
function openDialog(title,html){
  dlgBody.innerHTML=`<div class="dlg-h"><h2>${esc(title)}</h2><button class="btn ghost" data-close aria-label="Fechar">✕ Fechar</button></div>${html}`;
  dlgBody.querySelector("[data-close]").onclick=()=>dlg.close();
  if(!dlg.open)dlg.showModal();
  dlgBody.scrollTop=0;
  return dlgBody;
}
/* abre formulário de registro; opts: {table,title,fields,rec,defaults,after(rec),extras(rec,el),beforeSave(data,rec),onSaved(row)} */
function recordForm(o){
  const rec=o.rec||{};const isNew=!rec[o.pk||"id"];
  const vals={...(o.defaults||{}),...rec};
  const el=openDialog((isNew?"Novo: ":"")+o.title,`
    <form id="recForm" style="display:flex;flex-direction:column;gap:16px">
      <div class="grid">${o.fields.map(fl=>fieldHTML(fl,vals[fl.k])).join("")}</div>
      ${o.middle?`<div id="recMiddle"></div>`:""}
      <div class="actions">${isAdmin()?`<button class="btn primary" type="submit">Salvar</button>`:`<span class="hint">Perfil de consulta: somente leitura.</span>`}
      ${!isNew&&isAdmin()&&o.canDelete!==false?`<button class="btn no" type="button" id="recDel">Excluir</button>`:""}
      <p class="msg" id="recMsg"></p></div>
    </form>
    ${!isNew&&o.extras?`<div class="extras" id="recExtras"></div>`:""}`);
  const form=el.querySelector("#recForm"),msg=el.querySelector("#recMsg");
  wireFiles(form);
  if(o.middle)o.middle(el.querySelector("#recMiddle"),rec);
  form.addEventListener("submit",async ev=>{
    ev.preventDefault();msg.className="msg";msg.textContent="Salvando…";
    const btn=form.querySelector("button[type=submit]");btn.disabled=true;
    try{
      let data=await readForm(form,o.fields);
      if(o.beforeSave)data=(await o.beforeSave(data,rec,form))||data;
      let res;
      if(isNew)res=await S.sb.from(o.table).insert(data).select().single();
      else res=await S.sb.from(o.table).update(data).eq(o.pk||"id",rec[o.pk||"id"]).select().single();
      if(res.error)throw res.error;
      if(o.afterSave)await o.afterSave(res.data,form);
      dlg.close();toast("Salvo.");
      await loadLookups();render();
    }catch(e){msg.className="msg err";msg.textContent=errMsg(e)}
    btn.disabled=false;
  });
  const del=el.querySelector("#recDel");
  if(del)del.onclick=async()=>{
    if(!confirm("Excluir este registro? Essa ação não pode ser desfeita."))return;
    try{
      if(o.beforeDelete)await o.beforeDelete(rec);
      const {error}=await S.sb.from(o.table).delete().eq(o.pk||"id",rec[o.pk||"id"]);
      if(error)throw error;
      dlg.close();toast("Excluído.");await loadLookups();render();
    }catch(e){msg.className="msg err";msg.textContent=/foreign key|23503/.test(e.message||"")?"Não dá para excluir: existem registros ligados a este item.":errMsg(e)}
  };
  if(!isNew&&o.extras)o.extras(rec,el.querySelector("#recExtras"));
  return el;
}

/* ---------- tabela genérica ---------- */
function table(cols,rows,onClick){
  (S.tables||(S.tables=[])).push({cols,rows});
  if(!rows.length)return `<div class="empty">Nenhum registro encontrado.</div>`;
  return `<div class="tscroll"><table class="vt"><thead><tr>${cols.map(c=>`<th${c.num?' class="num"':""}>${esc(c.h)}</th>`).join("")}</tr></thead><tbody>
  ${rows.map((r,i)=>`<tr class="${onClick?"click":""}" data-i="${i}" tabindex="${onClick?0:-1}">${cols.map(c=>`<td${c.num?' class="num"':""}>${c.f?c.f(r):esc(r[c.k]??"—")}</td>`).join("")}</tr>`).join("")}
  </tbody></table></div>`;
}
function wireTable(root,rows,onClick){
  root.querySelectorAll("tr.click").forEach(tr=>{
    const go=()=>onClick(rows[+tr.dataset.i]);
    tr.addEventListener("click",e=>{if(!e.target.closest("button,a"))go()});
    tr.addEventListener("keydown",e=>{if(e.key==="Enter")go()});
  });
}
const panel=(title,inner,btn,noExport)=>`<section class="panel"><div class="phead"><h2>${esc(title)}</h2><div class="actions">${noExport?"":`<button class="btn sm ghost" data-export="${esc(title)}">⬇ Excel</button>`}${btn&&isAdmin()?btn:""}</div></div>${inner}</section>`;
/* exporta a tabela de um painel para CSV (abre no Excel) */
function wireExports(){}
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-export]");if(!b)return;
  {
    const sec=b.closest("section.panel");
    {
      const tblEl=sec.querySelector("table.vt");if(!tblEl){toast("Nada para exportar.");return}
      const lines=[...tblEl.querySelectorAll("tr")].map(tr=>[...tr.children].map(td=>{let t=(td.tagName==="TH"?td.textContent:td.innerText).replace(/\s*\n\s*/g," · ").replace(/Ver arquivo/g,"anexado").trim();return '"'+t.replace(/"/g,'""')+'"'}).join(";"));
      const blob=new Blob(["\ufeff"+lines.join("\r\n")],{type:"text/csv;charset=utf-8"});
      const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=`${b.dataset.export.replace(/[^\wÀ-ú ]+/g,"").trim()} ${today()}.csv`;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500);
    }
  }
});
const norm=s=>String(s||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();

/* ================= MÓDULOS ================= */
const TABS=[["painel","Painel"],["funcionarios","Funcionários"],["documentos","Documentos"],["ferias","Férias"],["atestados","Atestados"],["exames","Exames (ASO)"],["treinamentos","Treinamentos"],["ocorrencias","Ocorrências"],["beneficios","Benefícios"],["avaliacoes","Avaliações"],["pdi","PDI"],["candidatos","Candidatos"],["vagas","Vagas"],["campanhas","Campanhas"],["cadastros","Cadastros"]];
const main=$("#main");

/* ----- Painel ----- */
async function viewPainel(){
  const sb=S.sb,t=today(),em30=addDays(t,30),mes=t.slice(0,7);
  const [fer,ate,cand,exa,par,docs]=await Promise.all([
    sb.from("ferias_periodos").select("id,funcionario_id,data_inicio,data_fim,dias,status").gte("data_fim",t).lte("data_inicio",em30).neq("status","cancelada").order("data_inicio"),
    sb.from("atestados").select("id,dias,data_inicio").gte("data_inicio",mes+"-01"),
    sb.from("candidatos").select("id,etapa"),
    sb.from("exames_ocupacionais").select("funcionario_id,tipo,data_exame,data_vencimento").neq("tipo","demissional"),
    sb.from("treinamento_participacoes").select("funcionario_id,treinamento_id,data_realizacao,data_vencimento,status").eq("status","concluido"),
    sb.from("documentos_funcionario").select("funcionario_id,tipo,data_validade").lte("data_validade",em30)
  ]);
  /* alertas */
  const ativosIds=new Set(S.lk.funcionarios.filter(x=>x.situacao!=="desligado").map(x=>x.id));
  const alerts=[];
  ultimoPorFunc(exa.data||[],r=>r.funcionario_id).forEach(e=>{if(ativosIds.has(e.funcionario_id)&&e.data_vencimento&&e.data_vencimento<=em30)alerts.push({d:e.data_vencimento,txt:`ASO de ${nomeFunc(e.funcionario_id)}`,tab:"exames"})});
  const comAso=new Set((exa.data||[]).map(e=>e.funcionario_id));
  const semAso=[...ativosIds].filter(id=>!comAso.has(id)).length;
  ultimoPorFunc(par.data||[],r=>r.funcionario_id+"-"+r.treinamento_id).forEach(p=>{if(ativosIds.has(p.funcionario_id)&&p.data_vencimento&&p.data_vencimento<=em30)alerts.push({d:p.data_vencimento,txt:`${(byId(S.lk.treinamentos,p.treinamento_id)||{}).nome||"Treinamento"} · ${nomeFunc(p.funcionario_id)}`,tab:"treinamentos"})});
  (docs.data||[]).forEach(d=>{if(ativosIds.has(d.funcionario_id))alerts.push({d:d.data_validade,txt:`${lab("doc_tipo",d.tipo)} de ${nomeFunc(d.funcionario_id)}`,tab:"documentos"})});
  /* contrato de experiência (CLT): 45 e 90 dias após admissão */
  S.lk.funcionarios.filter(x=>x.situacao!=="desligado"&&x.data_admissao&&x.data_admissao>=addDays(t,-95)).forEach(x=>{
    [[44,"1º período (45 dias)"],[89,"2º período (90 dias)"]].forEach(([n,l])=>{const d=addDays(x.data_admissao,n);if(d>=t&&d<=addDays(t,15))alerts.push({d,txt:`Experiência de ${x.nome_completo}: fim do ${l}`,tab:"funcionarios",exp:true})});
  });
  alerts.sort((a,b)=>a.d.localeCompare(b.d));
  const F=S.lk.funcionarios;const c=k=>F.filter(x=>x.situacao===k).length;
  const ativos=F.filter(x=>x.situacao!=="desligado").length;
  const emProc=(cand.data||[]).filter(x=>!["contratado","reprovado","desistiu","banco_talentos"].includes(x.etapa)).length;
  const diasAt=(ate.data||[]).reduce((a,b)=>a+(b.dias||0),0);
  const m=+t.slice(5,7);
  const aniv=F.filter(x=>x.situacao!=="desligado"&&x.data_nascimento&&+x.data_nascimento.slice(5,7)===m).sort((a,b)=>a.data_nascimento.slice(8)-b.data_nascimento.slice(8));
  const tempo=F.filter(x=>x.situacao!=="desligado"&&x.data_admissao&&+x.data_admissao.slice(5,7)===m&&x.data_admissao.slice(0,4)<t.slice(0,4));
  main.innerHTML=`
  <section class="panel"><h2>Visão geral</h2>
    <div class="kpis">
      <div><span class="k">Funcionários ativos</span><span class="v">${ativos}</span></div>
      <div><span class="k">De férias</span><span class="v">${c("ferias")}</span></div>
      <div><span class="k">Afastados</span><span class="v">${c("afastado")}</span></div>
      <div><span class="k">Atestados no mês</span><span class="v">${(ate.data||[]).length}</span><span class="sub">${diasAt} dia(s)</span></div>
      <div><span class="k">Vagas abertas</span><span class="v">${S.lk.vagas.filter(v=>v.status==="aberta").length}</span></div>
      <div><span class="k">Candidatos em processo</span><span class="v">${emProc}</span></div>
    </div></section>
  <section class="panel"><h3>Atenção: vencimentos e prazos</h3>
    ${semAso?`<p class="msg err">${semAso} funcionário(s) ativo(s) sem ASO registrado. <button class="btn sm" data-go="exames">Ver</button></p>`:""}
    ${alerts.length?`<div class="sublist">${alerts.map(a=>`<div class="row"><span>${esc(a.txt)}</span><span class="actions">${a.exp?`<span class="pill sug">${fd(a.d)}</span>`:venc(a.d)}<button class="btn sm ghost" data-go="${a.tab}">Abrir</button></span></div>`).join("")}</div>`:`<p class="hint">Nada vencendo nos próximos 30 dias (ASO, treinamentos, documentos) nem contratos de experiência terminando nos próximos 15 dias.</p>`}
  </section>
  <div class="two">
    <section class="panel"><h3>Férias nos próximos 30 dias</h3>
      ${(fer.data||[]).length?`<div class="sublist">${fer.data.map(p=>`<div class="row"><span><b>${esc(nomeFunc(p.funcionario_id))}</b><br><span class="sub">${fd(p.data_inicio)} a ${fd(p.data_fim)} · ${p.dias} dias</span></span>${pill("ferias_status",p.status)}</div>`).join("")}</div>`:`<p class="hint">Nenhuma férias programada nesse período.</p>`}
    </section>
    <section class="panel"><h3>Aniversariantes de ${MES[m-1]}</h3>
      ${aniv.length?`<div class="sublist">${aniv.map(x=>`<div class="row"><span>${esc(x.nome_completo)}</span><span class="sub">${x.data_nascimento.slice(8)}/${x.data_nascimento.slice(5,7)}</span></div>`).join("")}</div>`:`<p class="hint">Nenhum aniversariante com data de nascimento cadastrada.</p>`}
      ${tempo.length?`<h3 style="margin-top:8px">Tempo de casa em ${MES[m-1]}</h3><div class="sublist">${tempo.map(x=>`<div class="row"><span>${esc(x.nome_completo)}</span><span class="sub">${+t.slice(0,4)-+x.data_admissao.slice(0,4)} ano(s)</span></div>`).join("")}</div>`:""}
    </section>
  </div>`;
  main.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>go(b.dataset.go));
}

/* ----- Funcionários ----- */
const FUNC_FIELDS=[
  {k:"nome_completo",l:"Nome completo",req:true,full:true},{k:"matricula",l:"Matrícula"},{k:"cpf",l:"CPF",help:"Só números (11 dígitos)",max:14},{k:"rg",l:"RG"},
  {k:"data_nascimento",l:"Nascimento",t:"date"},{k:"email",l:"E-mail",t:"email"},{k:"telefone",l:"Telefone",t:"tel"},
  {k:"setor_id",l:"Setor",t:"fk",fk:"setores"},{k:"cargo_id",l:"Cargo",t:"fk",fk:"cargos"},{k:"gestor_id",l:"Gestor",t:"fk",fk:"funcionarios"},
  {k:"data_admissao",l:"Admissão",t:"date"},{k:"tipo_contrato",l:"Contrato",t:"select",o:"tipo_contrato"},{k:"jornada_semanal_horas",l:"Jornada semanal (h)",t:"number"},
  {k:"salario",l:"Salário (R$)",t:"money"},{k:"situacao",l:"Situação",t:"select",o:"situacao",req:true},
  {k:"cep",l:"CEP"},{k:"logradouro",l:"Logradouro"},{k:"numero",l:"Número"},{k:"complemento",l:"Complemento"},{k:"bairro",l:"Bairro"},{k:"cidade",l:"Cidade"},{k:"uf",l:"UF",max:2},
  {k:"data_desligamento",l:"Data de desligamento",t:"date"},{k:"motivo_desligamento",l:"Motivo do desligamento"},
  {k:"curriculo_path",l:"Currículo / documento",t:"file",folder:"funcionarios",help:"PDF, Word, JPG ou PNG até 10 MB"},
  {k:"observacoes",l:"Observações",t:"textarea"}
];
async function openFuncionario(id){
  let rec={};
  if(id){const {data,error}=await S.sb.from("funcionarios").select("*").eq("id",id).single();if(error){toast(errMsg(error));return}rec=data}
  recordForm({table:"funcionarios",title:rec.nome_completo||"Funcionário",fields:FUNC_FIELDS,rec,defaults:{situacao:"ativo",tipo_contrato:"clt"},
    extras:async(r,box)=>{
      const [h,fp,at,av,pd,dc,ex,tp,oc,fb]=await Promise.all([
        S.sb.from("historico_funcionario").select("*").eq("funcionario_id",r.id).order("alterado_em",{ascending:false}),
        S.sb.from("ferias_periodos").select("*").eq("funcionario_id",r.id).order("data_inicio",{ascending:false}),
        S.sb.from("atestados").select("*").eq("funcionario_id",r.id).order("data_inicio",{ascending:false}),
        S.sb.from("avaliacoes").select("id,data_avaliacao,tipo,status").eq("funcionario_id",r.id).order("data_avaliacao",{ascending:false}),
        S.sb.from("pdis").select("id,titulo,status,periodo_fim").eq("funcionario_id",r.id).order("periodo_inicio",{ascending:false}),
        S.sb.from("documentos_funcionario").select("*").eq("funcionario_id",r.id).order("tipo"),
        S.sb.from("exames_ocupacionais").select("*").eq("funcionario_id",r.id).order("data_exame",{ascending:false}),
        S.sb.from("treinamento_participacoes").select("*").eq("funcionario_id",r.id).order("data_realizacao",{ascending:false}),
        S.sb.from("ocorrencias").select("*").eq("funcionario_id",r.id).order("data",{ascending:false}),
        S.sb.from("funcionario_beneficios").select("*").eq("funcionario_id",r.id)
      ]);
      const campo={cargo_id:["Cargo",nomeCargo],setor_id:["Setor",nomeSetor],salario:["Salário",v=>brl(v)],situacao:["Situação",v=>lab("situacao",v)]};
      const hv=(c,v)=>v==null?"—":(campo[c]?campo[c][1](c==="salario"?v:(c==="situacao"?v:+v)):v);
      const L0=(arr,f,empty)=>(arr.data||[]).length?`<div class="sublist">${arr.data.map(f).join("")}</div>`:`<p class="hint">${empty}</p>`;
      box.innerHTML=`
        <div class="phead"><h3>Documentos</h3>${isAdmin()?`<button class="btn sm" id="fDoc">+ Anexar documento</button>`:""}</div>
        ${L0(dc,d=>`<div class="row"><span>${esc(lab("doc_tipo",d.tipo))}${d.descricao?` · <span class="sub">${esc(d.descricao)}</span>`:""}</span><span class="actions">${d.data_validade?venc(d.data_validade):""}${fileBtn(d.arquivo_path)}</span></div>`,"Nenhum documento anexado.")}
        <h3>Exames (ASO)</h3>${L0(ex,e=>`<div class="row"><span>${esc(lab("exame_tipo",e.tipo))} · ${fd(e.data_exame)} ${pill("exame_res",e.resultado)}</span><span class="actions">${venc(e.data_vencimento)}${fileBtn(e.arquivo_path)}</span></div>`,"Nenhum exame registrado.")}
        <h3>Treinamentos</h3>${L0(tp,p=>`<div class="row"><span>${esc((byId(S.lk.treinamentos,p.treinamento_id)||{}).nome||"—")} · ${fd(p.data_realizacao)}</span><span class="actions">${pill("part_status",p.status)}${p.data_vencimento?venc(p.data_vencimento):""}</span></div>`,"Nenhum treinamento registrado.")}
        <h3>Benefícios</h3>${L0(fb,b=>`<div class="row"><span>${esc((byId(S.lk.beneficios,b.beneficio_id)||{}).nome||"—")} · desde ${fd(b.data_inicio)}${b.data_fim?" até "+fd(b.data_fim):""}</span><span class="sub">${b.valor_desconto?"desconto "+brl(b.valor_desconto):""}</span></div>`,"Nenhum benefício vinculado.")}
        <h3>Ocorrências</h3>${L0(oc,o=>`<div class="row"><span>${fd(o.data)} · <span class="sub">${esc((o.descricao||"").slice(0,90))}</span></span>${pill("ocor_tipo",o.tipo)}</div>`,"Nenhuma ocorrência.")}
        <h3>Férias</h3>${(fp.data||[]).length?`<div class="sublist">${fp.data.map(p=>`<div class="row"><span>${fd(p.data_inicio)} a ${fd(p.data_fim)} · ${p.dias} dias</span>${pill("ferias_status",p.status)}</div>`).join("")}</div>`:`<p class="hint">Sem períodos de férias.</p>`}
        <h3>Atestados</h3>${(at.data||[]).length?`<div class="sublist">${at.data.map(p=>`<div class="row"><span>${fd(p.data_inicio)} · ${p.dias} dia(s) · ${esc(lab("atestado_tipo",p.tipo))}</span>${p.arquivo_path?fileBtn(p.arquivo_path):""}</div>`).join("")}</div>`:`<p class="hint">Sem atestados.</p>`}
        <h3>Avaliações e PDI</h3>${(av.data||[]).length+(pd.data||[]).length?`<div class="sublist">${(av.data||[]).map(a=>`<div class="row"><span>Avaliação ${esc(lab("aval_tipo",a.tipo))} · ${fd(a.data_avaliacao)}</span>${pill("aval_status",a.status)}</div>`).join("")}${(pd.data||[]).map(a=>`<div class="row"><span>PDI: ${esc(a.titulo)}</span>${pill("pdi_status",a.status)}</div>`).join("")}</div>`:`<p class="hint">Nenhuma avaliação ou PDI.</p>`}
        <h3>Histórico de alterações</h3>${(h.data||[]).length?`<ol class="timeline">${h.data.map(x=>`<li><b>${esc((campo[x.campo]||[x.campo])[0])}</b>: ${esc(hv(x.campo,x.valor_anterior))} → ${esc(hv(x.campo,x.valor_novo))} <span class="sub">${fd(x.alterado_em)}</span></li>`).join("")}</ol>`:`<p class="hint">Mudanças de cargo, setor, salário e situação aparecem aqui automaticamente.</p>`}`;
      const fdb=box.querySelector("#fDoc");if(fdb)fdb.onclick=()=>recordForm({table:"documentos_funcionario",title:"Documento de "+r.nome_completo,fields:DOC_FIELDS,defaults:{funcionario_id:r.id,tipo:"outro"}});
    }});
}
async function viewFuncionarios(){
  const f=S.f.func||(S.f.func={q:"",sit:"ativos",setor:""});
  const {data,error}=await S.sb.from("funcionarios").select("id,matricula,nome_completo,setor_id,cargo_id,data_admissao,tipo_contrato,situacao,telefone,curriculo_path").order("nome_completo");
  if(error){main.innerHTML=`<div class="empty">${esc(errMsg(error))}</div>`;return}
  const rows=data.filter(r=>(f.sit==="todos"||(f.sit==="ativos"?r.situacao!=="desligado":r.situacao===f.sit))&&(!f.setor||String(r.setor_id)===f.setor)&&(!f.q||norm(r.nome_completo+" "+(r.matricula||"")).includes(norm(f.q))));
  const cnt=k=>k==="todos"?data.length:k==="ativos"?data.filter(r=>r.situacao!=="desligado").length:data.filter(r=>r.situacao===k).length;
  main.innerHTML=panel("Funcionários",`
    <div class="toolbar"><input type="search" id="q" placeholder="Buscar por nome ou matrícula" value="${esc(f.q)}">
      <select id="setor"><option value="">Todos os setores</option>${S.lk.setores.map(s=>`<option value="${s.id}"${String(s.id)===f.setor?" selected":""}>${esc(s.nome)}</option>`).join("")}</select></div>
    <div class="chips">${[["ativos","Não desligados"],["ativo","Ativos"],["ferias","Férias"],["afastado","Afastados"],["desligado","Desligados"],["todos","Todos"]].map(([k,t])=>`<button data-sit="${k}" aria-pressed="${f.sit===k}">${t}<span class="n">${cnt(k)}</span></button>`).join("")}</div>
    <div id="tbl">${table([
      {h:"Nome",f:r=>`<b>${esc(r.nome_completo)}</b>${r.matricula?`<br><span class="sub mono">${esc(r.matricula)}</span>`:""}`},
      {h:"Setor",f:r=>esc(nomeSetor(r.setor_id))},{h:"Cargo",f:r=>esc(nomeCargo(r.cargo_id))},
      {h:"Admissão",f:r=>fd(r.data_admissao)},{h:"Contrato",f:r=>esc(lab("tipo_contrato",r.tipo_contrato))},
      {h:"Situação",f:r=>pill("situacao",r.situacao)},{h:"Arquivo",f:r=>fileBtn(r.curriculo_path)}],rows,true)}</div>
    <p class="hint">${rows.length} de ${data.length} funcionário(s). Clique numa linha para ver e editar.</p>`,
    `<button class="btn primary" id="novo">+ Novo funcionário</button>`);
  wireTable(main,rows,r=>openFuncionario(r.id));
  $("#q").oninput=e=>{f.q=e.target.value;clearTimeout(S._t);S._t=setTimeout(()=>{viewFuncionarios().then(()=>{const q=$("#q");q.focus();q.setSelectionRange(q.value.length,q.value.length)})},250)};
  $("#setor").onchange=e=>{f.setor=e.target.value;viewFuncionarios()};
  main.querySelectorAll("[data-sit]").forEach(b=>b.onclick=()=>{f.sit=b.dataset.sit;viewFuncionarios()});
  const n=$("#novo");if(n)n.onclick=()=>openFuncionario(null);
}

/* ----- Férias ----- */
const FER_FIELDS=[{k:"funcionario_id",l:"Funcionário",t:"fk",fk:"funcionarios",req:true,full:true},{k:"data_inicio",l:"Início",t:"date",req:true},{k:"data_fim",l:"Fim",t:"date",req:true},{k:"status",l:"Status",t:"select",o:"ferias_status",req:true},{k:"observacao",l:"Observação",t:"textarea"}];
const SALDO_FIELDS=[{k:"funcionario_id",l:"Funcionário",t:"fk",fk:"funcionarios",req:true,full:true},{k:"data_referencia",l:"Data de referência",t:"date",req:true},{k:"dias_ja_tirados",l:"Dias já tirados",t:"number",req:true},{k:"saldo_planilha",l:"Saldo na planilha (dias)",t:"number"},{k:"historico_informado",l:"Histórico informado",t:"textarea"},{k:"sugestao_informada",l:"Sugestão informada",t:"textarea"}];
async function viewFerias(){
  const f=S.f.fer||(S.f.fer={st:"futuras",q:"",modo:"periodos"});
  const [p,s]=await Promise.all([S.sb.from("ferias_periodos").select("*").order("data_inicio",{ascending:false}),S.sb.from("ferias_saldo_inicial").select("*")]);
  if(p.error){main.innerHTML=`<div class="empty">${esc(errMsg(p.error))}</div>`;return}
  const t=today();
  const per=p.data,saldos=s.data||[];
  const fq=r=>!f.q||norm(nomeFunc(r.funcionario_id)).includes(norm(f.q));
  let inner;
  if(f.modo==="periodos"){
    const rows=per.filter(r=>fq(r)&&(f.st==="todas"||(f.st==="futuras"?r.data_fim>=t&&r.status!=="cancelada":r.status===f.st))).sort((a,b)=>f.st==="futuras"?a.data_inicio.localeCompare(b.data_inicio):0);
    inner=`<div class="chips">${[["futuras","Atuais e futuras"],...optsOf("ferias_status"),["todas","Todas"]].map(([k,tt])=>`<button data-st="${k}" aria-pressed="${f.st===k}">${esc(tt)}</button>`).join("")}</div>
    <div id="tbl">${table([{h:"Funcionário",f:r=>`<b>${esc(nomeFunc(r.funcionario_id))}</b>`},{h:"Início",f:r=>fd(r.data_inicio)},{h:"Fim",f:r=>fd(r.data_fim)},{h:"Dias",num:true,f:r=>r.dias},{h:"Status",f:r=>pill("ferias_status",r.status)},{h:"Origem",f:r=>r.origem==="planilha"?"Planilha":"Manual"},{h:"Observação",f:r=>`<span class="sub">${esc(r.observacao||"")}</span>`}],rows,true)}</div>`;
    main.innerHTML=panel("Férias",tool()+inner,`<button class="btn primary" id="novo">+ Programar férias</button>`);
    wireTable(main,rows,r=>recordForm({table:"ferias_periodos",title:"Férias de "+nomeFunc(r.funcionario_id),fields:FER_FIELDS,rec:r}));
  }else{
    const ativos=S.lk.funcionarios.filter(x=>x.situacao!=="desligado"&&fq({funcionario_id:x.id}));
    const rows=ativos.map(fn=>{
      const si=saldos.find(x=>x.funcionario_id===fn.id);
      const ref=si?si.data_referencia:"0000-01-01";
      const depois=per.filter(x=>x.funcionario_id===fn.id&&x.data_inicio>ref&&x.status!=="cancelada");
      const tiradas=depois.filter(x=>x.status==="tirada"||x.data_fim<t).reduce((a,b)=>a+b.dias,0);
      const prog=depois.filter(x=>x.status!=="tirada"&&x.data_fim>=t).reduce((a,b)=>a+b.dias,0);
      const saldo=si&&si.saldo_planilha!=null?si.saldo_planilha-tiradas:null;
      return {fn,si,tiradas,prog,saldo,id:fn.id};
    });
    inner=`<p class="hint">Saldo atual = saldo da planilha na data de referência menos as férias registradas depois dessa data. Clique para ajustar o saldo inicial.</p>
    ${table([{h:"Funcionário",f:r=>`<b>${esc(r.fn.nome_completo)}</b>`},{h:"Admissão",f:r=>fd(r.fn.data_admissao)},{h:"Referência",f:r=>r.si?fd(r.si.data_referencia):"—"},{h:"Saldo planilha",num:true,f:r=>r.si&&r.si.saldo_planilha!=null?r.si.saldo_planilha:"—"},{h:"Tiradas depois",num:true,f:r=>r.tiradas},{h:"Programadas",num:true,f:r=>r.prog},{h:"Saldo atual",num:true,f:r=>r.saldo==null?"—":`<b style="color:${r.saldo<0?"var(--no)":"inherit"}">${r.saldo}</b>`},{h:"Sugestão",f:r=>`<span class="sub">${esc(r.si&&r.si.sugestao_informada||"")}</span>`}],rows,true)}`;
    main.innerHTML=panel("Férias · saldos",tool()+inner,"");
    wireTable(main,rows,r=>recordForm({table:"ferias_saldo_inicial",pk:"funcionario_id",title:"Saldo de "+r.fn.nome_completo,fields:SALDO_FIELDS,rec:r.si||{},defaults:{funcionario_id:r.fn.id,data_referencia:t,dias_ja_tirados:0}}));
  }
  function tool(){return `<div class="toolbar"><div class="chips"><button data-modo="periodos" aria-pressed="${f.modo==="periodos"}">Períodos</button><button data-modo="saldos" aria-pressed="${f.modo==="saldos"}">Saldos por funcionário</button></div><input type="search" id="q" placeholder="Buscar funcionário" value="${esc(f.q)}"></div>`}
  main.querySelectorAll("[data-st]").forEach(b=>b.onclick=()=>{f.st=b.dataset.st;viewFerias()});
  main.querySelectorAll("[data-modo]").forEach(b=>b.onclick=()=>{f.modo=b.dataset.modo;viewFerias()});
  $("#q").onchange=e=>{f.q=e.target.value;viewFerias()};
  const n=$("#novo");if(n)n.onclick=()=>recordForm({table:"ferias_periodos",title:"Férias",fields:FER_FIELDS,defaults:{status:"programada"},
    beforeSave:d=>{if(d.data_fim<d.data_inicio)throw new Error("A data de fim deve ser depois do início.");return d}});
}

/* ----- Atestados ----- */
const AT_FIELDS=[{k:"funcionario_id",l:"Funcionário",t:"fk",fk:"funcionarios",req:true,full:true},{k:"tipo",l:"Tipo",t:"select",o:"atestado_tipo",req:true},{k:"data_inicio",l:"Início",t:"date",req:true},{k:"data_fim",l:"Fim",t:"date",req:true},{k:"horas",l:"Horas (se parcial)",t:"number"},{k:"cid",l:"CID"},{k:"profissional",l:"Profissional"},{k:"registro_profissional",l:"Registro (CRM/CRO)"},{k:"data_entrega",l:"Entregue em",t:"date"},{k:"arquivo_path",l:"Arquivo do atestado",t:"file",folder:"atestados",help:"PDF, Word, JPG ou PNG até 10 MB"},{k:"observacao",l:"Observação",t:"textarea"}];
async function viewAtestados(){
  const f=S.f.at||(S.f.at={q:"",mes:today().slice(0,7)});
  let q=S.sb.from("atestados").select("*").order("data_inicio",{ascending:false});
  if(f.mes)q=q.gte("data_inicio",f.mes+"-01").lte("data_inicio",f.mes+"-31");
  const {data,error}=await q;
  if(error){main.innerHTML=`<div class="empty">${esc(errMsg(error))}</div>`;return}
  const rows=data.filter(r=>!f.q||norm(nomeFunc(r.funcionario_id)).includes(norm(f.q)));
  main.innerHTML=panel("Atestados",`
    <div class="toolbar"><label class="f" style="flex-direction:row;align-items:center;gap:8px">Mês <input type="month" id="mes" value="${esc(f.mes)}" style="max-width:170px"></label><button class="btn sm ghost" id="todos">Ver todos</button><input type="search" id="q" placeholder="Buscar funcionário" value="${esc(f.q)}"></div>
    <div class="kpis"><div><span class="k">Atestados</span><span class="v">${rows.length}</span></div><div><span class="k">Dias</span><span class="v">${rows.reduce((a,b)=>a+(b.dias||0),0)}</span></div><div><span class="k">Pessoas</span><span class="v">${new Set(rows.map(r=>r.funcionario_id)).size}</span></div></div>
    ${table([{h:"Funcionário",f:r=>`<b>${esc(nomeFunc(r.funcionario_id))}</b>`},{h:"Tipo",f:r=>esc(lab("atestado_tipo",r.tipo))},{h:"Período",f:r=>`${fd(r.data_inicio)}${r.data_fim!==r.data_inicio?" a "+fd(r.data_fim):""}`},{h:"Dias",num:true,f:r=>r.dias},{h:"CID",f:r=>esc(r.cid||"—")},{h:"Profissional",f:r=>esc(r.profissional||"—")},{h:"Arquivo",f:r=>fileBtn(r.arquivo_path)}],rows,true)}`,
    `<button class="btn primary" id="novo">+ Lançar atestado</button>`);
  wireTable(main,rows,r=>recordForm({table:"atestados",title:"Atestado de "+nomeFunc(r.funcionario_id),fields:AT_FIELDS,rec:r}));
  $("#mes").onchange=e=>{f.mes=e.target.value;viewAtestados()};
  $("#todos").onclick=()=>{f.mes="";viewAtestados()};
  $("#q").onchange=e=>{f.q=e.target.value;viewAtestados()};
  const n=$("#novo");if(n)n.onclick=()=>recordForm({table:"atestados",title:"Atestado",fields:AT_FIELDS,defaults:{tipo:"medico",data_entrega:today()},
    beforeSave:d=>{if(d.data_fim<d.data_inicio)throw new Error("A data de fim deve ser depois do início.");return d}});
}

/* ----- Avaliações ----- */
const AV_FIELDS=[{k:"funcionario_id",l:"Funcionário",t:"fk",fk:"funcionarios",req:true,full:true},{k:"ciclo_id",l:"Ciclo",t:"fk",fk:"ciclos"},{k:"tipo",l:"Tipo",t:"select",o:"aval_tipo",req:true},{k:"avaliador",l:"Avaliador"},{k:"data_avaliacao",l:"Data",t:"date",req:true},{k:"status",l:"Status",t:"select",o:"aval_status",req:true},{k:"data_feedback",l:"Data do feedback",t:"date"},{k:"pontos_fortes",l:"Pontos fortes",t:"textarea"},{k:"pontos_melhoria",l:"Pontos de melhoria",t:"textarea"},{k:"comentario_geral",l:"Comentário geral",t:"textarea"}];
const CICLO_FIELDS=[{k:"nome",l:"Nome do ciclo",req:true,full:true},{k:"data_inicio",l:"Início",t:"date"},{k:"data_fim",l:"Fim",t:"date"},{k:"status",l:"Status",t:"select",o:"ciclo_status",req:true}];
function media(notas){const C=S.lk.criterios;let s=0,p=0;notas.forEach(n=>{const c=byId(C,n.criterio_id);const w=c?Number(c.peso):1;s+=Number(n.nota)*w;p+=w});return p?s/p:null}
async function openAvaliacao(rec){
  let notas=[];
  if(rec&&rec.id){const r=await S.sb.from("avaliacao_notas").select("*").eq("avaliacao_id",rec.id);notas=r.data||[]}
  const crits=S.lk.criterios.filter(c=>c.ativo||notas.some(n=>n.criterio_id===c.id));
  const dis=isAdmin()?"":" disabled";
  recordForm({table:"avaliacoes",title:rec&&rec.id?"Avaliação de "+nomeFunc(rec.funcionario_id):"Avaliação",fields:AV_FIELDS,rec:rec||{},defaults:{tipo:"gestor",status:"rascunho",data_avaliacao:today(),ciclo_id:(S.lk.ciclos.find(c=>c.status==="aberto")||{}).id},
    middle:(box)=>{box.innerHTML=`<h3>Notas por critério <span class="sub">(1 a 5)</span></h3>${crits.length?`<div class="notas">${crits.map(c=>{const n=notas.find(x=>x.criterio_id===c.id)||{};return `<div class="inline" style="gap:6px"><label class="f">${esc(c.nome)} <small>${esc(c.descricao||"")}${Number(c.peso)!==1?` · peso ${c.peso}`:""}</small>
      <select data-crit="${c.id}"${dis}><option value="">—</option>${[1,2,3,4,5].map(v=>`<option value="${v}"${Number(n.nota)===v?" selected":""}>${v}</option>`).join("")}</select></label>
      <input data-com="${c.id}" placeholder="Comentário (opcional)" value="${esc(n.comentario||"")}"${dis}></div>`}).join("")}</div><p class="hint" id="mediaTxt"></p>`:`<p class="hint">Cadastre critérios em Cadastros.</p>`}`;
      const upd=()=>{const ns=[...box.querySelectorAll("[data-crit]")].filter(s=>s.value).map(s=>({criterio_id:+s.dataset.crit,nota:+s.value}));const m=media(ns);const t=box.querySelector("#mediaTxt");if(t)t.textContent=m==null?"":`Média ponderada: ${m.toFixed(2).replace(".",",")}`};
      box.querySelectorAll("[data-crit]").forEach(s=>s.onchange=upd);upd();
    },
    afterSave:async(row,form)=>{
      const ns=[...form.querySelectorAll("[data-crit]")].filter(s=>s.value).map(s=>({avaliacao_id:row.id,criterio_id:+s.dataset.crit,nota:+s.value,comentario:(form.querySelector(`[data-com="${s.dataset.crit}"]`).value||"").trim()||null}));
      let r=await S.sb.from("avaliacao_notas").delete().eq("avaliacao_id",row.id);if(r.error)throw r.error;
      if(ns.length){r=await S.sb.from("avaliacao_notas").insert(ns);if(r.error)throw r.error}
    },
    beforeDelete:async r=>{const x=await S.sb.from("avaliacao_notas").delete().eq("avaliacao_id",r.id);if(x.error)throw x.error}
  });
}
async function viewAvaliacoes(){
  const f=S.f.av||(S.f.av={ciclo:"",q:""});
  let q=S.sb.from("avaliacoes").select("*,avaliacao_notas(criterio_id,nota)").order("data_avaliacao",{ascending:false});
  if(f.ciclo)q=q.eq("ciclo_id",+f.ciclo);
  const {data,error}=await q;
  if(error){main.innerHTML=`<div class="empty">${esc(errMsg(error))}</div>`;return}
  const rows=data.filter(r=>!f.q||norm(nomeFunc(r.funcionario_id)).includes(norm(f.q)));
  main.innerHTML=panel("Avaliações de desempenho",`
    <div class="toolbar"><select id="ciclo"><option value="">Todos os ciclos</option>${S.lk.ciclos.map(c=>`<option value="${c.id}"${String(c.id)===f.ciclo?" selected":""}>${esc(c.nome)}</option>`).join("")}</select><input type="search" id="q" placeholder="Buscar funcionário" value="${esc(f.q)}"></div>
    ${table([{h:"Funcionário",f:r=>`<b>${esc(nomeFunc(r.funcionario_id))}</b>`},{h:"Ciclo",f:r=>esc((byId(S.lk.ciclos,r.ciclo_id)||{}).nome||"—")},{h:"Tipo",f:r=>esc(lab("aval_tipo",r.tipo))},{h:"Avaliador",f:r=>esc(r.avaliador||"—")},{h:"Data",f:r=>fd(r.data_avaliacao)},{h:"Média",num:true,f:r=>{const m=media(r.avaliacao_notas||[]);return m==null?"—":m.toFixed(2).replace(".",",")}},{h:"Status",f:r=>pill("aval_status",r.status)}],rows,true)}`,
    `<button class="btn primary" id="novo">+ Nova avaliação</button>`)+
    panel("Ciclos de avaliação",table([{h:"Ciclo",f:r=>`<b>${esc(r.nome)}</b>`},{h:"Início",f:r=>fd(r.data_inicio)},{h:"Fim",f:r=>fd(r.data_fim)},{h:"Status",f:r=>pill("ciclo_status",r.status)}],S.lk.ciclos,true),`<button class="btn" id="novoCiclo">+ Novo ciclo</button>`);
  const secs=main.querySelectorAll("section.panel");
  wireTable(secs[0],rows,r=>{const {avaliacao_notas,...rec}=r;openAvaliacao(rec)});
  wireTable(secs[1],S.lk.ciclos,r=>recordForm({table:"avaliacao_ciclos",title:r.nome,fields:CICLO_FIELDS,rec:r}));
  $("#ciclo").onchange=e=>{f.ciclo=e.target.value;viewAvaliacoes()};
  $("#q").onchange=e=>{f.q=e.target.value;viewAvaliacoes()};
  const n=$("#novo");if(n)n.onclick=()=>openAvaliacao(null);
  const nc=$("#novoCiclo");if(nc)nc.onclick=()=>recordForm({table:"avaliacao_ciclos",title:"Ciclo",fields:CICLO_FIELDS,defaults:{status:"aberto"}});
}

/* ----- PDI ----- */
const PDI_FIELDS=[{k:"funcionario_id",l:"Funcionário",t:"fk",fk:"funcionarios",req:true,full:true},{k:"titulo",l:"Título do PDI",req:true,full:true},{k:"periodo_inicio",l:"Início",t:"date",req:true},{k:"periodo_fim",l:"Fim",t:"date"},{k:"responsavel",l:"Responsável"},{k:"status",l:"Status",t:"select",o:"pdi_status",req:true},{k:"objetivo",l:"Objetivo",t:"textarea"},{k:"observacao",l:"Observação",t:"textarea"}];
const ACAO_FIELDS=[{k:"competencia",l:"Competência",req:true},{k:"acao",l:"Ação",req:true},{k:"tipo",l:"Tipo",t:"select",o:"acao_tipo",req:true},{k:"prazo",l:"Prazo",t:"date"},{k:"status",l:"Status",t:"select",o:"acao_status",req:true},{k:"concluida_em",l:"Concluída em",t:"date"},{k:"evidencia",l:"Evidência",t:"textarea"},{k:"observacao",l:"Observação",t:"textarea"}];
function openPdi(rec){
  recordForm({table:"pdis",title:rec&&rec.id?"PDI · "+nomeFunc(rec.funcionario_id):"PDI",fields:PDI_FIELDS,rec:rec||{},defaults:{status:"aberto",periodo_inicio:today()},
    beforeDelete:async r=>{const x=await S.sb.from("pdi_acoes").delete().eq("pdi_id",r.id);if(x.error)throw x.error},
    extras:async(r,box)=>{
      const draw=async()=>{
        const {data}=await S.sb.from("pdi_acoes").select("*").eq("pdi_id",r.id).order("prazo",{nullsFirst:false});
        box.innerHTML=`<div class="phead"><h3>Ações do PDI</h3>${isAdmin()?`<button class="btn sm" id="addAcao">+ Ação</button>`:""}</div>
        <div id="acaoForm"></div>
        ${(data||[]).length?`<div class="sublist">${data.map(a=>`<div class="row" data-a="${a.id}" style="cursor:pointer"><span><b>${esc(a.competencia)}</b>: ${esc(a.acao)}<br><span class="sub">${esc(lab("acao_tipo",a.tipo))} · prazo ${fd(a.prazo)}</span></span>${pill("acao_status",a.status)}</div>`).join("")}</div>`:`<p class="hint">Nenhuma ação ainda.</p>`}`;
        const form=a=>{const fb=box.querySelector("#acaoForm");fb.innerHTML=`<form class="inline"><div class="grid">${ACAO_FIELDS.map(fl=>fieldHTML(fl,(a||{tipo:"treinamento",status:"pendente"})[fl.k])).join("")}</div><div class="actions">${isAdmin()?`<button class="btn primary sm">Salvar ação</button>${a?`<button type="button" class="btn sm no" data-del>Excluir</button>`:""}`:""}<button type="button" class="btn sm ghost" data-cancel>Fechar</button><p class="msg"></p></div></form>`;
          const fm=fb.querySelector("form"),msg=fm.querySelector(".msg");
          fm.querySelector("[data-cancel]").onclick=()=>fb.innerHTML="";
          fm.onsubmit=async e=>{e.preventDefault();try{const d=await readForm(fm,ACAO_FIELDS);if(d.status==="concluida"&&!d.concluida_em)d.concluida_em=today();const res=a?await S.sb.from("pdi_acoes").update(d).eq("id",a.id):await S.sb.from("pdi_acoes").insert({...d,pdi_id:r.id});if(res.error)throw res.error;draw()}catch(er){msg.className="msg err";msg.textContent=errMsg(er)}};
          const dl=fm.querySelector("[data-del]");if(dl)dl.onclick=async()=>{if(!confirm("Excluir esta ação?"))return;const res=await S.sb.from("pdi_acoes").delete().eq("id",a.id);if(res.error){msg.className="msg err";msg.textContent=errMsg(res.error)}else draw()};
          fb.scrollIntoView({block:"nearest"});
        };
        const ad=box.querySelector("#addAcao");if(ad)ad.onclick=()=>form(null);
        box.querySelectorAll("[data-a]").forEach(el=>el.onclick=()=>form(data.find(x=>x.id===+el.dataset.a)));
      };
      draw();
    }});
}
async function viewPdi(){
  const f=S.f.pdi||(S.f.pdi={st:"ativos"});
  const {data,error}=await S.sb.from("pdis").select("*,pdi_acoes(status)").order("periodo_inicio",{ascending:false});
  if(error){main.innerHTML=`<div class="empty">${esc(errMsg(error))}</div>`;return}
  const rows=data.filter(r=>f.st==="todos"||(f.st==="ativos"?["aberto","em_andamento"].includes(r.status):r.status===f.st));
  main.innerHTML=panel("Planos de Desenvolvimento Individual",`
    <div class="chips">${[["ativos","Em aberto"],...optsOf("pdi_status"),["todos","Todos"]].map(([k,t])=>`<button data-st="${k}" aria-pressed="${f.st===k}">${esc(t)}</button>`).join("")}</div>
    ${table([{h:"Funcionário",f:r=>`<b>${esc(nomeFunc(r.funcionario_id))}</b>`},{h:"PDI",f:r=>esc(r.titulo)},{h:"Período",f:r=>`${fd(r.periodo_inicio)} a ${fd(r.periodo_fim)}`},{h:"Responsável",f:r=>esc(r.responsavel||"—")},{h:"Ações concluídas",num:true,f:r=>{const a=r.pdi_acoes||[];return `${a.filter(x=>x.status==="concluida").length}/${a.length}`}},{h:"Status",f:r=>pill("pdi_status",r.status)}],rows,true)}`,
    `<button class="btn primary" id="novo">+ Novo PDI</button>`);
  wireTable(main,rows,r=>{const {pdi_acoes,...rec}=r;openPdi(rec)});
  main.querySelectorAll("[data-st]").forEach(b=>b.onclick=()=>{f.st=b.dataset.st;viewPdi()});
  const n=$("#novo");if(n)n.onclick=()=>openPdi(null);
}

/* ----- Candidatos ----- */
const CAND_FIELDS=[{k:"nome",l:"Nome",req:true,full:true},{k:"email",l:"E-mail",t:"email"},{k:"telefone",l:"Telefone / WhatsApp",t:"tel"},{k:"cidade",l:"Cidade"},{k:"linkedin",l:"LinkedIn"},{k:"vaga_id",l:"Vaga",t:"fk",fk:"vagas"},{k:"etapa",l:"Etapa",t:"select",o:"etapa",req:true},{k:"origem",l:"Como chegou",t:"select",o:"origem_cand"},{k:"indicado_por",l:"Indicado por"},{k:"pretensao_salarial",l:"Pretensão salarial (R$)",t:"money"},{k:"disponibilidade",l:"Disponibilidade"},{k:"avaliacao_geral",l:"Avaliação geral",t:"stars"},
  {k:"curriculo_path",l:"Currículo",t:"file",folder:"curriculos",help:"PDF, Word, JPG ou PNG até 10 MB"},{k:"motivo_reprovacao",l:"Motivo da reprovação",full:true},{k:"observacoes",l:"Observações",t:"textarea"}];
const ETAPAS_ATIVAS=["triagem","entrevista_rh","teste","entrevista_gestor","proposta"];
function openCandidato(rec){
  recordForm({table:"candidatos",title:rec&&rec.id?rec.nome:"Candidato",fields:CAND_FIELDS,rec:rec||{},defaults:{etapa:"triagem",vaga_id:S.f.cand&&S.f.cand.vaga?+S.f.cand.vaga:null},
    beforeDelete:async r=>{const x=await S.sb.from("candidato_eventos").delete().eq("candidato_id",r.id);if(x.error)throw x.error;if(r.curriculo_path)await S.sb.storage.from(CONFIG.bucket).remove([r.curriculo_path])},
    extras:async(r,box)=>{
      const draw=async()=>{
        const {data}=await S.sb.from("candidato_eventos").select("*").eq("candidato_id",r.id).order("data",{ascending:false}).order("created_at",{ascending:false});
        box.innerHTML=`<h3>Histórico do processo</h3>
        ${isAdmin()?`<form class="inline" id="evForm"><div class="grid"><label class="f">Tipo<select name="tipo">${optsOf("evento_tipo").filter(([k])=>k!=="mudanca_etapa").map(([k,t])=>`<option value="${k}">${t}</option>`).join("")}</select></label><label class="f">Data<input type="date" name="data" value="${today()}" required></label><label class="f full">Comentário<textarea name="comentario" required placeholder="Ex.: Entrevista feita, boa comunicação…"></textarea></label></div><div class="actions"><button class="btn sm primary">Registrar</button><p class="msg"></p></div></form>`:""}
        ${(data||[]).length?`<ol class="timeline">${data.map(e=>`<li><b>${esc(lab("evento_tipo",e.tipo))}</b>${e.etapa?` · ${pill("etapa",e.etapa)}`:""} <span class="sub">${fd(e.data)}${e.autor?" · "+esc(e.autor):""}</span>${e.comentario?`<br>${esc(e.comentario)}`:""}</li>`).join("")}</ol>`:`<p class="hint">Sem registros.</p>`}`;
        const ef=box.querySelector("#evForm");
        if(ef)ef.onsubmit=async e=>{e.preventDefault();const d=Object.fromEntries(new FormData(ef));const res=await S.sb.from("candidato_eventos").insert({candidato_id:r.id,tipo:d.tipo,data:d.data,comentario:d.comentario.trim(),autor:S.me.nome});if(res.error){const m=ef.querySelector(".msg");m.className="msg err";m.textContent=errMsg(res.error)}else draw()};
      };
      draw();
    }});
}
async function viewCandidatos(){
  const f=S.f.cand||(S.f.cand={etapa:"ativos",vaga:"",q:""});
  const {data,error}=await S.sb.from("candidatos").select("*").order("updated_at",{ascending:false});
  if(error){main.innerHTML=`<div class="empty">${esc(errMsg(error))}</div>`;return}
  const base=data.filter(r=>(!f.vaga||String(r.vaga_id)===f.vaga)&&(!f.q||norm(r.nome+" "+(r.email||"")+" "+(r.cidade||"")).includes(norm(f.q))));
  const rows=base.filter(r=>f.etapa==="todos"||(f.etapa==="ativos"?ETAPAS_ATIVAS.includes(r.etapa):r.etapa===f.etapa));
  const cnt=k=>k==="todos"?base.length:k==="ativos"?base.filter(r=>ETAPAS_ATIVAS.includes(r.etapa)).length:base.filter(r=>r.etapa===k).length;
  main.innerHTML=panel("Candidatos",`
    <div class="toolbar"><select id="vaga"><option value="">Todas as vagas</option>${S.lk.vagas.map(v=>`<option value="${v.id}"${String(v.id)===f.vaga?" selected":""}>${esc(v.titulo)}</option>`).join("")}</select><input type="search" id="q" placeholder="Buscar nome, e-mail ou cidade" value="${esc(f.q)}"></div>
    <div class="chips">${[["ativos","Em processo"],...optsOf("etapa"),["todos","Todos"]].map(([k,t])=>`<button data-et="${k}" aria-pressed="${f.etapa===k}">${esc(t)}<span class="n">${cnt(k)}</span></button>`).join("")}</div>
    ${table([{h:"Candidato",f:r=>`<b>${esc(r.nome)}</b><br><span class="sub">${esc([r.telefone,r.email].filter(Boolean).join(" · "))}</span>`},{h:"Vaga",f:r=>esc(nomeVaga(r.vaga_id))},{h:"Etapa",f:r=>pill("etapa",r.etapa)},{h:"Origem",f:r=>esc(lab("origem_cand",r.origem))},{h:"Pretensão",num:true,f:r=>brl(r.pretensao_salarial)},{h:"Nota",f:r=>r.avaliacao_geral?"★".repeat(r.avaliacao_geral):"—"},{h:"Currículo",f:r=>fileBtn(r.curriculo_path)}],rows,true)}
    <p class="hint">Clique num candidato para editar, anexar o currículo e registrar entrevistas. Mudanças de etapa entram no histórico automaticamente.</p>`,
    `<button class="btn primary" id="novo">+ Novo candidato</button>`);
  wireTable(main,rows,r=>openCandidato(r));
  main.querySelectorAll("[data-et]").forEach(b=>b.onclick=()=>{f.etapa=b.dataset.et;viewCandidatos()});
  $("#vaga").onchange=e=>{f.vaga=e.target.value;viewCandidatos()};
  $("#q").onchange=e=>{f.q=e.target.value;viewCandidatos()};
  const n=$("#novo");if(n)n.onclick=()=>openCandidato(null);
}

/* ----- Vagas ----- */
const VAGA_FIELDS=[{k:"titulo",l:"Título da vaga",req:true,full:true},{k:"setor_id",l:"Setor",t:"fk",fk:"setores"},{k:"cargo_id",l:"Cargo",t:"fk",fk:"cargos"},{k:"quantidade",l:"Quantidade",t:"number",req:true},{k:"salario_previsto",l:"Salário previsto (R$)",t:"money"},{k:"status",l:"Status",t:"select",o:"vaga_status",req:true},{k:"data_abertura",l:"Abertura",t:"date",req:true},{k:"data_fechamento",l:"Fechamento",t:"date"},{k:"descricao",l:"Descrição",t:"textarea"},{k:"requisitos",l:"Requisitos",t:"textarea"}];
async function viewVagas(){
  const {data}=await S.sb.from("candidatos").select("vaga_id,etapa");
  const c=data||[];
  main.innerHTML=panel("Vagas",table([{h:"Vaga",f:r=>`<b>${esc(r.titulo)}</b>`},{h:"Setor",f:r=>esc(nomeSetor(r.setor_id))},{h:"Qtd.",num:true,f:r=>r.quantidade},{h:"Abertura",f:r=>fd(r.data_abertura)},{h:"Candidatos",num:true,f:r=>c.filter(x=>x.vaga_id===r.id).length},{h:"Em processo",num:true,f:r=>c.filter(x=>x.vaga_id===r.id&&ETAPAS_ATIVAS.includes(x.etapa)).length},{h:"Status",f:r=>pill("vaga_status",r.status)},{h:"",f:r=>`<button class="btn sm" data-ver="${r.id}">Ver candidatos</button>`}],S.lk.vagas,true),`<button class="btn primary" id="novo">+ Nova vaga</button>`);
  wireTable(main,S.lk.vagas,r=>recordForm({table:"vagas",title:r.titulo,fields:VAGA_FIELDS,rec:r}));
  main.querySelectorAll("[data-ver]").forEach(b=>b.onclick=e=>{e.stopPropagation();S.f.cand={etapa:"todos",vaga:b.dataset.ver,q:""};go("candidatos")});
  const n=$("#novo");if(n)n.onclick=()=>recordForm({table:"vagas",title:"Vaga",fields:VAGA_FIELDS,defaults:{status:"aberta",quantidade:1,data_abertura:today()}});
}

/* ----- Campanhas ----- */
const CAMP_FIELDS=[{k:"nome",l:"Nome da campanha",req:true,full:true},{k:"data_referencia",l:"Data",t:"date"},{k:"orcamento_previsto",l:"Orçamento previsto (R$)",t:"money"},{k:"status",l:"Status",t:"select",o:"camp_status",req:true},{k:"descricao",l:"Descrição",t:"textarea"}];
const OPC_FIELDS=[{k:"item",l:"Item",req:true},{k:"fornecedor",l:"Fornecedor"},{k:"grupo",l:"Grupo"},{k:"valor_por_pessoa",l:"Valor por pessoa (R$)",t:"money",req:true},{k:"link",l:"Link"},{k:"descricao",l:"Descrição",t:"textarea"}];
function openCampanha(rec){
  recordForm({table:"campanhas",title:rec&&rec.id?rec.nome:"Campanha",fields:CAMP_FIELDS,rec:rec||{},defaults:{status:"planejamento"},
    beforeDelete:async r=>{for(const t of ["campanha_opcoes","campanha_entregas"]){const x=await S.sb.from(t).delete().eq("campanha_id",r.id);if(x.error)throw x.error}},
    extras:async(r,box)=>{
      const draw=async()=>{
        const [o,e]=await Promise.all([S.sb.from("campanha_opcoes").select("*").eq("campanha_id",r.id).order("valor_por_pessoa"),S.sb.from("campanha_entregas").select("*").eq("campanha_id",r.id)]);
        const op=o.data||[],en=e.data||[];
        const ativos=S.lk.funcionarios.filter(x=>x.situacao!=="desligado");
        const esc1=op.find(x=>x.escolhida);
        box.innerHTML=`<div class="phead"><h3>Opções / orçamentos</h3>${isAdmin()?`<button class="btn sm" id="addOp">+ Opção</button>`:""}</div><div id="opForm"></div>
        ${op.length?`<div class="sublist">${op.map(x=>`<div class="row"><span><b>${esc(x.item)}</b>${x.fornecedor?` · ${esc(x.fornecedor)}`:""}<br><span class="sub">${brl(x.valor_por_pessoa)} por pessoa · total estimado ${brl(x.valor_por_pessoa*ativos.length)} (${ativos.length} pessoas)</span>${x.link?` <a class="sub" href="${esc(x.link)}" target="_blank" rel="noopener">link</a>`:""}</span><span class="actions">${x.escolhida?`<span class="pill ok">Escolhida</span>`:isAdmin()?`<button class="btn sm" data-esc="${x.id}">Escolher</button>`:""}${isAdmin()?`<button class="btn sm ghost" data-delop="${x.id}">Excluir</button>`:""}</span></div>`).join("")}</div>`:`<p class="hint">Nenhuma opção cadastrada.</p>`}
        <h3>Entregas <span class="sub">${en.filter(x=>x.entregue_em).length} de ${ativos.length}</span></h3>
        <div class="sublist" style="max-height:340px;overflow:auto">${ativos.map(fn=>{const x=en.find(y=>y.funcionario_id===fn.id);return `<label class="row" style="cursor:pointer"><span>${esc(fn.nome_completo)}</span><span class="actions"><span class="sub">${x&&x.entregue_em?fd(x.entregue_em):""}</span><input type="checkbox" data-ent="${fn.id}"${x&&x.entregue_em?" checked":""}${isAdmin()?"":" disabled"}></span></label>`}).join("")}</div>`;
        const ao=box.querySelector("#addOp");
        if(ao)ao.onclick=()=>{const fb=box.querySelector("#opForm");fb.innerHTML=`<form class="inline"><div class="grid">${OPC_FIELDS.map(fl=>fieldHTML(fl,null)).join("")}</div><div class="actions"><button class="btn sm primary">Salvar opção</button><button type="button" class="btn sm ghost" data-c>Fechar</button><p class="msg"></p></div></form>`;const fm=fb.querySelector("form");fm.querySelector("[data-c]").onclick=()=>fb.innerHTML="";fm.onsubmit=async ev=>{ev.preventDefault();const d=await readForm(fm,OPC_FIELDS);const res=await S.sb.from("campanha_opcoes").insert({...d,campanha_id:r.id});if(res.error){const m=fm.querySelector(".msg");m.className="msg err";m.textContent=errMsg(res.error)}else draw()}};
        box.querySelectorAll("[data-esc]").forEach(b=>b.onclick=async()=>{await S.sb.from("campanha_opcoes").update({escolhida:false}).eq("campanha_id",r.id);const res=await S.sb.from("campanha_opcoes").update({escolhida:true}).eq("id",+b.dataset.esc);if(res.error)toast(errMsg(res.error));draw()});
        box.querySelectorAll("[data-delop]").forEach(b=>b.onclick=async()=>{if(!confirm("Excluir esta opção?"))return;const res=await S.sb.from("campanha_opcoes").delete().eq("id",+b.dataset.delop);if(res.error)toast(errMsg(res.error));draw()});
        box.querySelectorAll("[data-ent]").forEach(cb=>cb.onchange=async()=>{const fid=+cb.dataset.ent;const x=en.find(y=>y.funcionario_id===fid);let res;
          if(cb.checked)res=x?await S.sb.from("campanha_entregas").update({entregue_em:today()}).eq("id",x.id):await S.sb.from("campanha_entregas").insert({campanha_id:r.id,funcionario_id:fid,entregue_em:today()});
          else res=await S.sb.from("campanha_entregas").update({entregue_em:null}).eq("id",x.id);
          if(res.error){toast(errMsg(res.error));cb.checked=!cb.checked}else draw()});
        void esc1;
      };
      draw();
    }});
}
async function viewCampanhas(){
  const {data,error}=await S.sb.from("campanhas").select("*,campanha_opcoes(valor_por_pessoa,escolhida),campanha_entregas(entregue_em)").order("data_referencia",{ascending:false,nullsFirst:false});
  if(error){main.innerHTML=`<div class="empty">${esc(errMsg(error))}</div>`;return}
  const n=S.lk.funcionarios.filter(x=>x.situacao!=="desligado").length;
  main.innerHTML=panel("Campanhas e ações internas",`<p class="hint">Datas comemorativas, brindes e kits: compare orçamentos por pessoa e marque as entregas.</p>`+table([{h:"Campanha",f:r=>`<b>${esc(r.nome)}</b>`},{h:"Data",f:r=>fd(r.data_referencia)},{h:"Orçamento",num:true,f:r=>brl(r.orcamento_previsto)},{h:"Escolhida (total)",num:true,f:r=>{const e=(r.campanha_opcoes||[]).find(x=>x.escolhida);return e?brl(e.valor_por_pessoa*n):"—"}},{h:"Entregas",num:true,f:r=>`${(r.campanha_entregas||[]).filter(x=>x.entregue_em).length}/${n}`},{h:"Status",f:r=>pill("camp_status",r.status)}],data,true),`<button class="btn primary" id="novo">+ Nova campanha</button>`);
  wireTable(main,data,r=>{const {campanha_opcoes,campanha_entregas,...rec}=r;openCampanha(rec)});
  const b=$("#novo");if(b)b.onclick=()=>openCampanha(null);
}

/* ----- Cadastros ----- */
async function viewCadastros(){
  const {data:users}=await S.sb.from("usuarios_rh").select("*").order("nome");
  const simple=(title,tbl,list,id)=>panel(title,`<div id="${id}">${table([{h:"Nome",f:r=>`<b>${esc(r.nome)}</b>`},{h:"Situação",f:r=>r.ativo?`<span class="pill ok">Ativo</span>`:`<span class="pill neutral">Inativo</span>`}],list,true)}</div>`,`<button class="btn" data-new="${tbl}">+ Novo</button>`);
  const SIMPLE_F=[{k:"nome",l:"Nome",req:true,full:true},{k:"ativo",l:"Situação",t:"select",o:[["true","Ativo"],["false","Inativo"]],req:true}];
  const CRIT_F=[{k:"nome",l:"Critério",req:true,full:true},{k:"descricao",l:"Descrição",t:"textarea"},{k:"peso",l:"Peso",t:"number",req:true},{k:"ordem",l:"Ordem",t:"number",req:true},{k:"ativo",l:"Situação",t:"select",o:[["true","Ativo"],["false","Inativo"]],req:true}];
  const fixBool=d=>{if(d.ativo!=null)d.ativo=d.ativo==="true"||d.ativo===true;return d};
  main.innerHTML=`<div class="two">${simple("Setores","setores",S.lk.setores,"tSet")}${simple("Cargos","cargos",S.lk.cargos,"tCar")}</div>`+
    panel("Critérios de avaliação",`<div id="tCri">${table([{h:"Ordem",num:true,f:r=>r.ordem},{h:"Critério",f:r=>`<b>${esc(r.nome)}</b><br><span class="sub">${esc(r.descricao||"")}</span>`},{h:"Peso",num:true,f:r=>r.peso},{h:"Situação",f:r=>r.ativo?`<span class="pill ok">Ativo</span>`:`<span class="pill neutral">Inativo</span>`}],S.lk.criterios,true)}</div>`,`<button class="btn" data-new="avaliacao_criterios">+ Novo critério</button>`)+
    panel("Usuários do RH",`<p class="hint">Só quem está nesta lista entra no sistema. <b>Administrador</b> pode cadastrar e editar; <b>Consulta</b> só visualiza.</p>
      <div id="tUsr">${table([{h:"Nome",f:r=>`<b>${esc(r.nome)}</b>`},{h:"Perfil",f:r=>esc(lab("perfil",r.perfil))},{h:"Situação",f:r=>r.ativo?`<span class="pill ok">Ativo</span>`:`<span class="pill neutral">Inativo</span>`}],users||[],true)}</div>`,`<button class="btn" id="novoUsr">+ Adicionar usuário</button>`);
  const pairs=[["#tSet","setores",S.lk.setores,SIMPLE_F,"Setor"],["#tCar","cargos",S.lk.cargos,SIMPLE_F,"Cargo"],["#tCri","avaliacao_criterios",S.lk.criterios,CRIT_F,"Critério"]];
  for(const [sel,tbl,list,fields,t] of pairs){
    wireTable($(sel),list,r=>recordForm({table:tbl,title:r.nome,fields,rec:{...r,ativo:String(r.ativo)},beforeSave:fixBool}));
    const b=main.querySelector(`[data-new="${tbl}"]`);if(b)b.onclick=()=>recordForm({table:tbl,title:t,fields,defaults:{ativo:"true",peso:1,ordem:(list.length+1)},beforeSave:fixBool});
  }
  const USR_F=[{k:"nome",l:"Nome",req:true,full:true},{k:"perfil",l:"Perfil",t:"select",o:"perfil",req:true},{k:"ativo",l:"Situação",t:"select",o:[["true","Ativo"],["false","Inativo"]],req:true}];
  wireTable($("#tUsr"),users||[],r=>recordForm({table:"usuarios_rh",pk:"user_id",title:r.nome,fields:USR_F,rec:{...r,ativo:String(r.ativo)},canDelete:r.user_id!==S.me.user_id,
    beforeSave:d=>{fixBool(d);if(r.user_id===S.me.user_id&&(d.perfil!=="admin"||!d.ativo))throw new Error("Você não pode tirar o seu próprio acesso de administrador.");return d}}));
  const nu=$("#novoUsr");
  if(nu)nu.onclick=()=>{
    const el=openDialog("Adicionar usuário do RH",`<p class="hint">A pessoa precisa ter um login criado no Supabase (Authentication → Users → Add user, com e-mail e senha). Depois informe o mesmo e-mail aqui.</p>
      <form id="uf" style="display:flex;flex-direction:column;gap:14px"><div class="grid"><label class="f full">E-mail do login *<input type="email" name="email" required></label><label class="f">Nome *<input name="nome" required></label><label class="f">Perfil<select name="perfil"><option value="consulta">Consulta</option><option value="admin">Administrador</option></select></label></div>
      <div class="actions"><button class="btn primary">Adicionar</button><p class="msg"></p></div></form>`);
    const fm=el.querySelector("#uf");
    fm.onsubmit=async e=>{e.preventDefault();const d=Object.fromEntries(new FormData(fm));const m=fm.querySelector(".msg");
      const {error}=await S.sb.rpc("adicionar_usuario_rh",{p_email:d.email.trim(),p_nome:d.nome.trim(),p_perfil:d.perfil});
      if(error){m.className="msg err";m.textContent=/nao_encontrado|não encontrado/i.test(error.message)?"Nenhum login com esse e-mail. Crie primeiro em Authentication → Users no Supabase.":errMsg(error)}else{dlg.close();toast("Usuário adicionado.");render()}};
  };
}

/* ----- utilidades de vencimento ----- */
const venc=d=>{if(!d)return `<span class="sub">—</span>`;const t=today();if(d<t)return `<span class="pill no">Vencido ${fd(d)}</span>`;if(d<=addDays(t,30))return `<span class="pill pend">Vence ${fd(d)}</span>`;return `<span class="sub">${fd(d)}</span>`};
const addMonths=(iso,m)=>{if(!iso||!m)return null;const d=new Date(iso+"T12:00:00");d.setMonth(d.getMonth()+Number(m));return d.toISOString().slice(0,10)};
const funcFilter=(rows,q)=>rows.filter(r=>!q||norm(nomeFunc(r.funcionario_id)).includes(norm(q)));
const searchBox=(id,v,ph)=>`<input type="search" id="${id}" placeholder="${ph||"Buscar funcionário"}" value="${esc(v||"")}">`;
const ultimoPorFunc=(rows,key)=>{const m=new Map();rows.forEach(r=>{const k=key(r);const o=m.get(k);if(!o||(r.data_exame||r.data_realizacao)>(o.data_exame||o.data_realizacao))m.set(k,r)});return [...m.values()]};

/* ----- Documentos ----- */
const DOC_FIELDS=[{k:"funcionario_id",l:"Funcionário",t:"fk",fk:"funcionarios",req:true,full:true},{k:"tipo",l:"Tipo de documento",t:"select",o:"doc_tipo",req:true},{k:"descricao",l:"Descrição"},{k:"data_emissao",l:"Emissão",t:"date"},{k:"data_validade",l:"Validade",t:"date",help:"Se o documento vence (ex.: CNH)"},{k:"arquivo_path",l:"Arquivo",t:"file",folder:"documentos",help:"PDF, Word, JPG ou PNG até 10 MB"},{k:"observacao",l:"Observação",t:"textarea"}];
const DOCS_ADMISSAO=["rg_cpf","ctps","comprovante_residencia","contrato","foto","titulo_eleitor"];
async function viewDocumentos(){
  const f=S.f.doc||(S.f.doc={q:"",modo:"lista",tipo:""});
  const {data,error}=await S.sb.from("documentos_funcionario").select("*").order("created_at",{ascending:false});
  if(error)throw error;
  const tool=`<div class="toolbar"><div class="chips"><button data-m="lista" aria-pressed="${f.modo==="lista"}">Todos os documentos</button><button data-m="pend" aria-pressed="${f.modo==="pend"}">Pendências de admissão</button></div>${searchBox("q",f.q)}${f.modo==="lista"?`<select id="tipo"><option value="">Todos os tipos</option>${optsOf("doc_tipo").map(([k,t])=>`<option value="${k}"${k===f.tipo?" selected":""}>${t}</option>`).join("")}</select>`:""}</div>`;
  if(f.modo==="lista"){
    const rows=funcFilter(data,f.q).filter(r=>!f.tipo||r.tipo===f.tipo);
    main.innerHTML=panel("Documentos dos funcionários",tool+table([{h:"Funcionário",f:r=>`<b>${esc(nomeFunc(r.funcionario_id))}</b>`},{h:"Tipo",f:r=>esc(lab("doc_tipo",r.tipo))},{h:"Descrição",f:r=>esc(r.descricao||"—")},{h:"Emissão",f:r=>fd(r.data_emissao)},{h:"Validade",f:r=>venc(r.data_validade)},{h:"Arquivo",f:r=>fileBtn(r.arquivo_path)}],rows,true),`<button class="btn primary" id="novo">+ Anexar documento</button>`);
    wireTable(main,rows,r=>recordForm({table:"documentos_funcionario",title:lab("doc_tipo",r.tipo)+" · "+nomeFunc(r.funcionario_id),fields:DOC_FIELDS,rec:r}));
    $("#tipo").onchange=e=>{f.tipo=e.target.value;viewDocumentos()};
  }else{
    const ativos=S.lk.funcionarios.filter(x=>x.situacao!=="desligado"&&(!f.q||norm(x.nome_completo).includes(norm(f.q))));
    const rows=ativos.map(fn=>{const tem=new Set(data.filter(d=>d.funcionario_id===fn.id&&d.arquivo_path).map(d=>d.tipo));return {fn,falta:DOCS_ADMISSAO.filter(k=>!tem.has(k))}}).filter(r=>r.falta.length);
    main.innerHTML=panel("Pendências de documentos",tool+`<p class="hint">Documentos básicos esperados: ${DOCS_ADMISSAO.map(k=>lab("doc_tipo",k)).join(", ")}. Mostra quem ainda não tem o arquivo anexado.</p>`+table([{h:"Funcionário",f:r=>`<b>${esc(r.fn.nome_completo)}</b>`},{h:"Faltando",f:r=>r.falta.map(k=>`<span class="pill pend" style="margin:2px">${esc(lab("doc_tipo",k))}</span>`).join(" ")},{h:"Qtd.",num:true,f:r=>r.falta.length}],rows,true),`<button class="btn primary" id="novo">+ Anexar documento</button>`);
    wireTable(main,rows,r=>recordForm({table:"documentos_funcionario",title:"Documento",fields:DOC_FIELDS,defaults:{funcionario_id:r.fn.id,tipo:r.falta[0]}}));
  }
  main.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{f.modo=b.dataset.m;viewDocumentos()});
  $("#q").onchange=e=>{f.q=e.target.value;viewDocumentos()};
  const n=$("#novo");if(n)n.onclick=()=>recordForm({table:"documentos_funcionario",title:"Documento",fields:DOC_FIELDS,defaults:{tipo:"outro"}});
}

/* ----- Exames ocupacionais (ASO) ----- */
const EX_FIELDS=[{k:"funcionario_id",l:"Funcionário",t:"fk",fk:"funcionarios",req:true,full:true},{k:"tipo",l:"Tipo de exame",t:"select",o:"exame_tipo",req:true},{k:"data_exame",l:"Data do exame",t:"date",req:true},{k:"data_vencimento",l:"Vencimento",t:"date",help:"Em branco = 12 meses após o exame (exceto demissional)"},{k:"resultado",l:"Resultado",t:"select",o:"exame_res",req:true},{k:"clinica",l:"Clínica"},{k:"medico",l:"Médico (CRM)"},{k:"arquivo_path",l:"ASO digitalizado",t:"file",folder:"aso"},{k:"observacao",l:"Observação",t:"textarea"}];
const exBefore=d=>{if(!d.data_vencimento&&d.tipo!=="demissional")d.data_vencimento=addMonths(d.data_exame,12);return d};
async function viewExames(){
  const f=S.f.ex||(S.f.ex={q:"",modo:"situacao"});
  const {data,error}=await S.sb.from("exames_ocupacionais").select("*").order("data_exame",{ascending:false});
  if(error)throw error;
  const t=today();
  const tool=`<div class="toolbar"><div class="chips"><button data-m="situacao" aria-pressed="${f.modo==="situacao"}">Situação por funcionário</button><button data-m="todos" aria-pressed="${f.modo==="todos"}">Todos os exames</button></div>${searchBox("q",f.q)}</div>`;
  let rows,cols;
  if(f.modo==="situacao"){
    const ult=new Map(ultimoPorFunc(data.filter(x=>x.tipo!=="demissional"),r=>r.funcionario_id).map(r=>[r.funcionario_id,r]));
    rows=S.lk.funcionarios.filter(x=>x.situacao!=="desligado"&&(!f.q||norm(x.nome_completo).includes(norm(f.q)))).map(fn=>({fn,e:ult.get(fn.id),id:fn.id}));
    const rank=r=>!r.e?0:!r.e.data_vencimento?3:r.e.data_vencimento<t?1:r.e.data_vencimento<=addDays(t,30)?2:3;
    rows.sort((a,b)=>rank(a)-rank(b)||a.fn.nome_completo.localeCompare(b.fn.nome_completo));
    const sem=rows.filter(r=>!r.e).length,venc_=rows.filter(r=>r.e&&r.e.data_vencimento&&r.e.data_vencimento<t).length,breve=rows.filter(r=>r.e&&r.e.data_vencimento>=t&&r.e.data_vencimento<=addDays(t,30)).length;
    main.innerHTML=panel("Exames ocupacionais (ASO)",tool+`<div class="kpis"><div><span class="k">Sem ASO registrado</span><span class="v">${sem}</span></div><div><span class="k">Vencidos</span><span class="v" style="color:var(--no)">${venc_}</span></div><div><span class="k">Vencem em 30 dias</span><span class="v" style="color:var(--pend)">${breve}</span></div></div>`+
      table([{h:"Funcionário",f:r=>`<b>${esc(r.fn.nome_completo)}</b>`},{h:"Último exame",f:r=>r.e?`${fd(r.e.data_exame)} <span class="sub">${esc(lab("exame_tipo",r.e.tipo))}</span>`:`<span class="pill no">Sem registro</span>`},{h:"Resultado",f:r=>r.e?pill("exame_res",r.e.resultado):"—"},{h:"Vencimento",f:r=>r.e?venc(r.e.data_vencimento):"—"},{h:"ASO",f:r=>r.e?fileBtn(r.e.arquivo_path):"—"}],rows,true),`<button class="btn primary" id="novo">+ Registrar exame</button>`);
    wireTable(main,rows,r=>r.e?recordForm({table:"exames_ocupacionais",title:"ASO · "+r.fn.nome_completo,fields:EX_FIELDS,rec:r.e,beforeSave:exBefore}):recordForm({table:"exames_ocupacionais",title:"ASO",fields:EX_FIELDS,defaults:{funcionario_id:r.fn.id,tipo:"periodico",resultado:"apto",data_exame:t},beforeSave:exBefore}));
  }else{
    rows=funcFilter(data,f.q);
    main.innerHTML=panel("Exames ocupacionais (ASO)",tool+table([{h:"Funcionário",f:r=>`<b>${esc(nomeFunc(r.funcionario_id))}</b>`},{h:"Tipo",f:r=>esc(lab("exame_tipo",r.tipo))},{h:"Data",f:r=>fd(r.data_exame)},{h:"Resultado",f:r=>pill("exame_res",r.resultado)},{h:"Vencimento",f:r=>venc(r.data_vencimento)},{h:"Clínica",f:r=>esc(r.clinica||"—")},{h:"ASO",f:r=>fileBtn(r.arquivo_path)}],rows,true),`<button class="btn primary" id="novo">+ Registrar exame</button>`);
    wireTable(main,rows,r=>recordForm({table:"exames_ocupacionais",title:"ASO · "+nomeFunc(r.funcionario_id),fields:EX_FIELDS,rec:r,beforeSave:exBefore}));
  }
  main.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{f.modo=b.dataset.m;viewExames()});
  $("#q").onchange=e=>{f.q=e.target.value;viewExames()};
  const n=$("#novo");if(n)n.onclick=()=>recordForm({table:"exames_ocupacionais",title:"Exame",fields:EX_FIELDS,defaults:{tipo:"periodico",resultado:"apto",data_exame:t},beforeSave:exBefore});
}

/* ----- Treinamentos ----- */
const TR_FIELDS=[{k:"nome",l:"Nome do treinamento",req:true,full:true},{k:"categoria",l:"Categoria",t:"select",o:"trein_cat",req:true},{k:"carga_horaria",l:"Carga horária (h)",t:"number"},{k:"validade_meses",l:"Validade (meses)",t:"number",help:"Em branco = não vence"},{k:"instrutor",l:"Instrutor / empresa"},{k:"ativo",l:"Situação",t:"select",o:[["true","Ativo"],["false","Inativo"]],req:true},{k:"descricao",l:"Conteúdo / descrição",t:"textarea"}];
const PART_FIELDS=[{k:"funcionario_id",l:"Funcionário",t:"fk",fk:"funcionarios",req:true,full:true},{k:"treinamento_id",l:"Treinamento",t:"fk",fk:"treinamentos",req:true,full:true},{k:"data_realizacao",l:"Data",t:"date",req:true},{k:"status",l:"Status",t:"select",o:"part_status",req:true},{k:"data_vencimento",l:"Vencimento",t:"date",help:"Em branco = calculado pela validade do treinamento"},{k:"certificado_path",l:"Certificado / lista de presença",t:"file",folder:"certificados"},{k:"observacao",l:"Observação",t:"textarea"}];
const partBefore=d=>{if(!d.data_vencimento){const tr=byId(S.lk.treinamentos,d.treinamento_id);if(tr&&tr.validade_meses)d.data_vencimento=addMonths(d.data_realizacao,tr.validade_meses)}return d};
const boolFix=d=>{if(d.ativo!=null)d.ativo=d.ativo==="true"||d.ativo===true;return d};
async function viewTreinamentos(){
  const f=S.f.tr||(S.f.tr={q:"",tr:"",modo:"part"});
  const {data,error}=await S.sb.from("treinamento_participacoes").select("*").order("data_realizacao",{ascending:false});
  if(error)throw error;
  const nomeTr=id=>(byId(S.lk.treinamentos,id)||{}).nome||"—";
  const rows=funcFilter(data,f.q).filter(r=>!f.tr||String(r.treinamento_id)===f.tr);
  const t=today();
  const vencendo=ultimoPorFunc(data.filter(r=>r.status==="concluido"&&r.data_vencimento),r=>r.funcionario_id+"-"+r.treinamento_id).filter(r=>r.data_vencimento<=addDays(t,30)&&(byId(S.lk.funcionarios,r.funcionario_id)||{}).situacao!=="desligado");
  main.innerHTML=panel("Treinamentos realizados",`<div class="toolbar"><select id="tr"><option value="">Todos os treinamentos</option>${S.lk.treinamentos.map(x=>`<option value="${x.id}"${String(x.id)===f.tr?" selected":""}>${esc(x.nome)}</option>`).join("")}</select>${searchBox("q",f.q)}</div>
    ${vencendo.length?`<div class="inline"><b>Reciclagem necessária (vencidos ou vencendo em 30 dias)</b><div class="sublist">${vencendo.map(r=>`<div class="row"><span>${esc(nomeFunc(r.funcionario_id))} · ${esc(nomeTr(r.treinamento_id))}</span>${venc(r.data_vencimento)}</div>`).join("")}</div></div>`:""}
    ${table([{h:"Funcionário",f:r=>`<b>${esc(nomeFunc(r.funcionario_id))}</b>`},{h:"Treinamento",f:r=>esc(nomeTr(r.treinamento_id))},{h:"Data",f:r=>fd(r.data_realizacao)},{h:"Status",f:r=>pill("part_status",r.status)},{h:"Vencimento",f:r=>venc(r.data_vencimento)},{h:"Certificado",f:r=>fileBtn(r.certificado_path)}],rows,true)}`,
    `<button class="btn primary" id="novo">+ Registrar participação</button>`)+
    panel("Catálogo de treinamentos",table([{h:"Treinamento",f:r=>`<b>${esc(r.nome)}</b>`},{h:"Categoria",f:r=>esc(lab("trein_cat",r.categoria))},{h:"Carga",num:true,f:r=>r.carga_horaria?r.carga_horaria+"h":"—"},{h:"Validade",f:r=>r.validade_meses?r.validade_meses+" meses":"Não vence"},{h:"Participantes",num:true,f:r=>new Set(data.filter(x=>x.treinamento_id===r.id&&x.status==="concluido").map(x=>x.funcionario_id)).size},{h:"Situação",f:r=>r.ativo?`<span class="pill ok">Ativo</span>`:`<span class="pill neutral">Inativo</span>`}],S.lk.treinamentos,true),`<button class="btn" id="novoTr">+ Novo treinamento</button>`);
  const secs=main.querySelectorAll("section.panel");
  wireTable(secs[0],rows,r=>recordForm({table:"treinamento_participacoes",title:nomeTr(r.treinamento_id)+" · "+nomeFunc(r.funcionario_id),fields:PART_FIELDS,rec:r,beforeSave:partBefore}));
  wireTable(secs[1],S.lk.treinamentos,r=>recordForm({table:"treinamentos",title:r.nome,fields:TR_FIELDS,rec:{...r,ativo:String(r.ativo)},beforeSave:boolFix}));
  $("#tr").onchange=e=>{f.tr=e.target.value;viewTreinamentos()};
  $("#q").onchange=e=>{f.q=e.target.value;viewTreinamentos()};
  const n=$("#novo");if(n)n.onclick=()=>recordForm({table:"treinamento_participacoes",title:"Participação em treinamento",fields:PART_FIELDS,defaults:{status:"concluido",data_realizacao:t,treinamento_id:f.tr?+f.tr:null},beforeSave:partBefore,
    afterSave:null});
  const nt=$("#novoTr");if(nt)nt.onclick=()=>recordForm({table:"treinamentos",title:"Treinamento",fields:TR_FIELDS,defaults:{categoria:"interno",ativo:"true"},beforeSave:boolFix});
}

/* ----- Ocorrências ----- */
const OC_FIELDS=[{k:"funcionario_id",l:"Funcionário",t:"fk",fk:"funcionarios",req:true,full:true},{k:"tipo",l:"Tipo",t:"select",o:"ocor_tipo",req:true},{k:"data",l:"Data",t:"date",req:true},{k:"dias_suspensao",l:"Dias de suspensão",t:"number"},{k:"testemunhas",l:"Testemunhas"},{k:"descricao",l:"Descrição do ocorrido",t:"textarea",req:true},{k:"arquivo_path",l:"Documento assinado / CAT",t:"file",folder:"ocorrencias"}];
async function viewOcorrencias(){
  const f=S.f.oc||(S.f.oc={q:"",tipo:""});
  const {data,error}=await S.sb.from("ocorrencias").select("*").order("data",{ascending:false});
  if(error)throw error;
  const base=funcFilter(data,f.q);const rows=base.filter(r=>!f.tipo||r.tipo===f.tipo);
  const cnt=k=>base.filter(r=>r.tipo===k).length;
  main.innerHTML=panel("Ocorrências e registros disciplinares",`<div class="toolbar">${searchBox("q",f.q)}</div>
    <div class="chips"><button data-t="" aria-pressed="${!f.tipo}">Todas<span class="n">${base.length}</span></button>${optsOf("ocor_tipo").filter(([k])=>cnt(k)).map(([k,t])=>`<button data-t="${k}" aria-pressed="${f.tipo===k}">${esc(t)}<span class="n">${cnt(k)}</span></button>`).join("")}</div>
    ${table([{h:"Data",f:r=>fd(r.data)},{h:"Funcionário",f:r=>`<b>${esc(nomeFunc(r.funcionario_id))}</b>`},{h:"Tipo",f:r=>pill("ocor_tipo",r.tipo)+(r.dias_suspensao?` <span class="sub">${r.dias_suspensao} dia(s)</span>`:"")},{h:"Descrição",f:r=>`<span class="sub">${esc((r.descricao||"").slice(0,140))}</span>`},{h:"Documento",f:r=>fileBtn(r.arquivo_path)}],rows,true)}
    <p class="hint">Registre advertências, suspensões, elogios, acidentes de trabalho e outros fatos. Anexe o documento assinado.</p>`,
    `<button class="btn primary" id="novo">+ Nova ocorrência</button>`);
  wireTable(main,rows,r=>recordForm({table:"ocorrencias",title:lab("ocor_tipo",r.tipo)+" · "+nomeFunc(r.funcionario_id),fields:OC_FIELDS,rec:r}));
  main.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>{f.tipo=b.dataset.t;viewOcorrencias()});
  $("#q").onchange=e=>{f.q=e.target.value;viewOcorrencias()};
  const n=$("#novo");if(n)n.onclick=()=>recordForm({table:"ocorrencias",title:"Ocorrência",fields:OC_FIELDS,defaults:{tipo:"advertencia_verbal",data:today()}});
}

/* ----- Benefícios ----- */
const BEN_FIELDS=[{k:"nome",l:"Nome do benefício",req:true,full:true},{k:"tipo",l:"Tipo",t:"select",o:"benef_tipo",req:true},{k:"fornecedor",l:"Fornecedor / operadora"},{k:"valor_empresa",l:"Custo padrão p/ empresa (R$)",t:"money"},{k:"ativo",l:"Situação",t:"select",o:[["true","Ativo"],["false","Inativo"]],req:true}];
const FB_FIELDS=[{k:"funcionario_id",l:"Funcionário",t:"fk",fk:"funcionarios",req:true,full:true},{k:"beneficio_id",l:"Benefício",t:"fk",fk:"beneficios",req:true},{k:"data_inicio",l:"Início",t:"date",req:true},{k:"data_fim",l:"Fim",t:"date"},{k:"valor_empresa",l:"Custo empresa (R$/mês)",t:"money",help:"Em branco = custo padrão"},{k:"valor_desconto",l:"Desconto em folha (R$/mês)",t:"money"},{k:"dependentes",l:"Dependentes",t:"number"},{k:"observacao",l:"Observação",t:"textarea"}];
async function viewBeneficios(){
  const f=S.f.be||(S.f.be={q:"",b:""});
  const {data,error}=await S.sb.from("funcionario_beneficios").select("*").order("data_inicio",{ascending:false});
  if(error)throw error;
  const t=today();
  const vig=data.filter(r=>!r.data_fim||r.data_fim>=t);
  const rows=funcFilter(vig,f.q).filter(r=>!f.b||String(r.beneficio_id)===f.b);
  const B=id=>byId(S.lk.beneficios,id)||{};
  const custo=r=>r.valor_empresa!=null?Number(r.valor_empresa):Number(B(r.beneficio_id).valor_empresa||0);
  const total=rows.reduce((a,r)=>a+custo(r),0),desc=rows.reduce((a,r)=>a+Number(r.valor_desconto||0),0);
  main.innerHTML=panel("Benefícios vigentes",`<div class="toolbar"><select id="b"><option value="">Todos os benefícios</option>${S.lk.beneficios.map(x=>`<option value="${x.id}"${String(x.id)===f.b?" selected":""}>${esc(x.nome)}</option>`).join("")}</select>${searchBox("q",f.q)}</div>
    <div class="kpis"><div><span class="k">Vínculos</span><span class="v">${rows.length}</span></div><div><span class="k">Custo empresa / mês</span><span class="v">${brl(total)}</span></div><div><span class="k">Descontos / mês</span><span class="v">${brl(desc)}</span></div></div>
    ${table([{h:"Funcionário",f:r=>`<b>${esc(nomeFunc(r.funcionario_id))}</b>`},{h:"Benefício",f:r=>esc(B(r.beneficio_id).nome||"—")},{h:"Início",f:r=>fd(r.data_inicio)},{h:"Dependentes",num:true,f:r=>r.dependentes||0},{h:"Custo empresa",num:true,f:r=>brl(custo(r))},{h:"Desconto",num:true,f:r=>brl(r.valor_desconto)}],rows,true)}`,
    `<button class="btn primary" id="novo">+ Vincular benefício</button>`)+
    panel("Tipos de benefício",S.lk.beneficios.length?table([{h:"Benefício",f:r=>`<b>${esc(r.nome)}</b>`},{h:"Tipo",f:r=>esc(lab("benef_tipo",r.tipo))},{h:"Fornecedor",f:r=>esc(r.fornecedor||"—")},{h:"Custo padrão",num:true,f:r=>brl(r.valor_empresa)},{h:"Ativos",num:true,f:r=>vig.filter(x=>x.beneficio_id===r.id).length},{h:"Situação",f:r=>r.ativo?`<span class="pill ok">Ativo</span>`:`<span class="pill neutral">Inativo</span>`}],S.lk.beneficios,true):`<div class="empty">Cadastre primeiro os benefícios que a IMBAT oferece (vale-transporte, plano de saúde…).</div>`,`<button class="btn" id="novoB">+ Novo benefício</button>`);
  const secs=main.querySelectorAll("section.panel");
  wireTable(secs[0],rows,r=>recordForm({table:"funcionario_beneficios",title:(B(r.beneficio_id).nome||"Benefício")+" · "+nomeFunc(r.funcionario_id),fields:FB_FIELDS,rec:r}));
  wireTable(secs[1],S.lk.beneficios,r=>recordForm({table:"beneficios",title:r.nome,fields:BEN_FIELDS,rec:{...r,ativo:String(r.ativo)},beforeSave:boolFix}));
  $("#b").onchange=e=>{f.b=e.target.value;viewBeneficios()};
  $("#q").onchange=e=>{f.q=e.target.value;viewBeneficios()};
  const n=$("#novo");if(n)n.onclick=()=>{if(!S.lk.beneficios.length){toast("Cadastre um benefício primeiro.");return}recordForm({table:"funcionario_beneficios",title:"Benefício do funcionário",fields:FB_FIELDS,defaults:{data_inicio:t,dependentes:0}})};
  const nb=$("#novoB");if(nb)nb.onclick=()=>recordForm({table:"beneficios",title:"Benefício",fields:BEN_FIELDS,defaults:{tipo:"vale_transporte",ativo:"true"},beforeSave:boolFix});
}

/* ================= navegação ================= */
const VIEWS={documentos:viewDocumentos,exames:viewExames,treinamentos:viewTreinamentos,ocorrencias:viewOcorrencias,beneficios:viewBeneficios,painel:viewPainel,funcionarios:viewFuncionarios,ferias:viewFerias,atestados:viewAtestados,avaliacoes:viewAvaliacoes,pdi:viewPdi,candidatos:viewCandidatos,vagas:viewVagas,campanhas:viewCampanhas,cadastros:viewCadastros};
function drawTabs(){
  $("#tabs").innerHTML=TABS.map(([k,t])=>`<button role="tab" data-tab="${k}" aria-selected="${S.tab===k}">${t}</button>`).join("");
  $("#tabs").querySelectorAll("button").forEach(b=>b.onclick=()=>go(b.dataset.tab));
}
function go(t){S.tab=t;try{history.replaceState(null,"","#"+t)}catch(e){}render()}
async function render(){
  drawTabs();
  S.tables=[];
  try{await VIEWS[S.tab]();wireExports()}catch(e){if(e&&e.message==="__done")return;main.innerHTML=`<div class="empty">Não foi possível carregar: ${esc(errMsg(e))}</div>`}
}
/* erros silenciosos usados como "fluxo concluído" */
window.addEventListener("unhandledrejection",e=>{if(e.reason&&e.reason.message==="__done")e.preventDefault()});

/* ================= autenticação ================= */
function show(id){["#loginView","#gateView","#appView"].forEach(s=>$(s).hidden=s!==id)}
function gate(t,x){$("#gateTitle").textContent=t;$("#gateText").textContent=x;show("#gateView")}
async function enter(session){
  if(!session){show("#loginView");return}
  const {data,error}=await S.sb.from("usuarios_rh").select("*").eq("user_id",session.user.id).maybeSingle();
  if(error){gate("Erro de conexão",errMsg(error));return}
  if(!data||!data.ativo){gate("Sem acesso","Seu login existe, mas não está liberado no sistema do RH. Peça a um administrador para incluir você em Cadastros → Usuários do RH.");return}
  S.me=data;
  $("#meName").textContent=data.nome;$("#meRole").textContent=lab("perfil",data.perfil);
  const h=location.hash.slice(1);if(VIEWS[h])S.tab=h;
  show("#appView");
  await loadLookups();render();
}
async function boot(){
  if(!window.supabase){gate("Sem conexão","Não foi possível carregar a biblioteca do banco de dados. Verifique a internet e recarregue a página.");return}
  S.sb=window.supabase.createClient(CONFIG.url,CONFIG.key,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
  let recovering=/type=recovery/.test(location.hash);
  S.sb.auth.onAuthStateChange((ev,session)=>{
    if(ev==="PASSWORD_RECOVERY"){recovering=true;show("#loginView");$("#loginForm").hidden=true;$("#newPassForm").hidden=false;return}
    if(ev==="SIGNED_OUT"){S.me=null;show("#loginView")}
  });
  $("#loginForm").onsubmit=async e=>{
    e.preventDefault();const fm=e.target,m=$("#loginMsg");m.className="msg";m.textContent="Entrando…";
    const {data,error}=await S.sb.auth.signInWithPassword({email:fm.email.value.trim(),password:fm.senha.value});
    if(error){m.className="msg err";m.textContent=/invalid/i.test(error.message)?"E-mail ou senha incorretos.":errMsg(error);return}
    m.textContent="";enter(data.session);
  };
  $("#forgot").onclick=async()=>{
    const email=$("#loginForm").email.value.trim(),m=$("#loginMsg");
    if(!email){m.className="msg err";m.textContent="Digite seu e-mail acima e clique de novo.";return}
    const {error}=await S.sb.auth.resetPasswordForEmail(email,{redirectTo:location.origin+location.pathname});
    m.className=error?"msg err":"msg good";m.textContent=error?errMsg(error):"Se o e-mail estiver cadastrado, você vai receber um link para criar nova senha.";
  };
  $("#newPassForm").onsubmit=async e=>{
    e.preventDefault();const m=$("#newPassMsg");
    const {error}=await S.sb.auth.updateUser({password:e.target.senha.value});
    if(error){m.className="msg err";m.textContent=errMsg(error);return}
    recovering=false;$("#newPassForm").hidden=true;$("#loginForm").hidden=false;history.replaceState(null,"",location.pathname);
    const {data}=await S.sb.auth.getSession();enter(data.session);
  };
  const out=async()=>{await S.sb.auth.signOut();location.hash="";show("#loginView")};
  $("#logout").onclick=out;$("#gateOut").onclick=out;
  const {data}=await S.sb.auth.getSession();
  if(recovering)return;
  enter(data.session);
}
boot();
})();
