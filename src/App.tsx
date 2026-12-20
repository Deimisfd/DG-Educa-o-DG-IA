import { useState } from 'react';
import { BookOpen, GraduationCap, Users, ShieldCheck, Bot, Home, CalendarDays, ClipboardList, Bell, Menu, LogOut, Send, ChevronRight, Sparkles } from 'lucide-react';

type Role = 'Aluno' | 'Professor' | 'Administrador' | 'Responsável';
const roles: {name: Role; icon: typeof GraduationCap; desc: string}[] = [
  {name:'Aluno', icon:GraduationCap, desc:'Aulas, atividades e progresso'},
  {name:'Professor', icon:BookOpen, desc:'Turmas, conteúdos e avaliações'},
  {name:'Administrador', icon:ShieldCheck, desc:'Gestão da plataforma'},
  {name:'Responsável', icon:Users, desc:'Acompanhamento escolar'}
];

export default function App() {
  const [role, setRole] = useState<Role>('Aluno');
  const [page, setPage] = useState('Início');
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState<string[]>([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const nav = [{label:'Início',icon:Home},{label:'Minhas atividades',icon:ClipboardList},{label:'Calendário',icon:CalendarDays},{label:'DG IA',icon:Bot}];
  const send = () => {
    const value = question.trim();
    if (!value) return;
    setMessages(m => [...m, value]);
    setQuestion('');
  };
  return <div className="app-shell">
    <aside className={menuOpen ? 'sidebar open' : 'sidebar'}>
      <div className="brand"><div className="brand-mark">DG</div><div><b>DG Educação</b><small>Aprender • Evoluir • Conquistar</small></div></div>
      <div className="role-label">PERFIL DE ACESSO</div>
      <div className="role-list">{roles.map(r => <button key={r.name} className={role===r.name?'role active':'role'} onClick={()=>{setRole(r.name);setMenuOpen(false)}}><r.icon size={18}/><span>{r.name}</span></button>)}</div>
      <div className="role-label">MENU</div>
      <nav>{nav.map(n=><button key={n.label} className={page===n.label?'nav-item selected':'nav-item'} onClick={()=>{setPage(n.label);setMenuOpen(false)}}><n.icon size={18}/>{n.label}<ChevronRight size={15}/></button>)}</nav>
      <div className="sidebar-bottom"><span className="online-dot"/> Ambiente de demonstração <button className="logout" onClick={()=>{setPage('Início');setRole('Aluno')}}><LogOut size={16}/> Sair</button></div>
    </aside>
    <main className="main">
      <header className="topbar"><button className="mobile-menu" onClick={()=>setMenuOpen(!menuOpen)}><Menu/></button><div><span className="eyebrow">AMBIENTE EDUCACIONAL</span><h1>{page}</h1></div><button className="icon-button" aria-label="Notificações"><Bell/></button></header>
      {page==='Início' && <><section className="welcome"><div><span className="pill">SEU ESPAÇO DE APRENDIZAGEM</span><h2>Olá! Vamos aprender<br/><em>algo novo hoje?</em></h2><p>Organize seus estudos, acompanhe atividades e conte com apoio para aprender.</p></div><div className="welcome-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="book-emoji">📘</div><Sparkles className="sparkle"/></div></section>
      <div className="section-heading"><div><span className="eyebrow">PAINEL</span><h2>Seu ambiente</h2></div><span className="profile-chip">{role}</span></div>
      <section className="cards"><article className="feature-card"><div className="card-icon blue"><ClipboardList/></div><h3>Atividades</h3><p>Consulte tarefas e acompanhe o que precisa ser feito.</p><button onClick={()=>setPage('Minhas atividades')}>Acessar <ChevronRight size={16}/></button></article><article className="feature-card"><div className="card-icon purple"><CalendarDays/></div><h3>Calendário</h3><p>Visualize datas importantes e organize sua rotina.</p><button onClick={()=>setPage('Calendário')}>Acessar <ChevronRight size={16}/></button></article><article className="feature-card"><div className="card-icon cyan"><Bot/></div><h3>DG IA</h3><p>Assistente de apoio aos estudos, com orientação educacional.</p><button onClick={()=>setPage('DG IA')}>Conversar <ChevronRight size={16}/></button></article></section></>}
      {page==='Minhas atividades' && <section className="panel"><span className="eyebrow">ORGANIZAÇÃO</span><h2>Minhas atividades</h2><p className="muted">As atividades da sua turma aparecerão aqui quando o sistema escolar estiver conectado.</p><div className="empty-state"><ClipboardList size={34}/><b>Nenhuma atividade cadastrada</b><span>Este espaço está pronto para receber atividades.</span></div></section>}
      {page==='Calendário' && <section className="panel"><span className="eyebrow">PLANEJAMENTO</span><h2>Calendário escolar</h2><div className="empty-state"><CalendarDays size={34}/><b>Calendário aguardando configuração</b><span>Datas e eventos serão exibidos após a conexão com o calendário escolar.</span></div></section>}
      {page==='DG IA' && <section className="panel ai-panel"><div className="ai-title"><div className="card-icon purple"><Bot/></div><div><span className="eyebrow">ASSISTENTE EDUCACIONAL</span><h2>DG IA</h2></div><span className="status">Integração pendente</span></div><p className="muted">Faça perguntas sobre matérias, exercícios e organização dos estudos. A conexão com o serviço DG IA será ativada quando o endpoint privado for configurado.</p><div className="chat-log">{messages.length===0?<div className="empty-state"><Sparkles size={30}/><b>Como posso apoiar seus estudos?</b><span>Ex.: explique fotossíntese de um jeito simples.</span></div>:messages.map((m,i)=><div className="chat-message" key={i}><b>Você</b><p>{m}</p><small>Envio demonstrativo — serviço ainda não conectado.</small></div>)}</div><div className="chat-input"><input value={question} onChange={e=>setQuestion(e.target.value)} onKeyDown={e=>e.key==='Enter'&&send()} placeholder="Digite sua pergunta..." /><button onClick={send} aria-label="Enviar"><Send size={18}/></button></div></section>}
      <footer>DG Educação <span>•</span> Plataforma em desenvolvimento</footer>
    </main>
  </div>;
}
