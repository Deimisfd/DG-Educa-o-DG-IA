import { useEffect, useState } from 'react';
import { BookOpen, GraduationCap, Users, ShieldCheck, Bot, Home, CalendarDays, ClipboardList, Bell, Menu, LogOut, Send, ChevronRight, Sparkles, Server, LockKeyhole, Layers, ExternalLink } from 'lucide-react';

type AccessRole = 'STUDENT' | 'TEACHER' | 'STAFF' | 'ADMIN' | 'GUARDIAN';
type RoleOption = { label: string; value: AccessRole; icon: typeof GraduationCap; desc: string };
type SessionUser = { id: string; name: string; email: string; ra?: string; loginIdentifier?: string; role: AccessRole };
const roles: RoleOption[] = [
  { label: 'Estudante', value: 'STUDENT', icon: GraduationCap, desc: 'Aulas, atividades e progresso' },
  { label: 'Professor', value: 'TEACHER', icon: BookOpen, desc: 'Turmas, conteúdos e avaliações' },
  { label: 'Responsável', value: 'GUARDIAN', icon: Users, desc: 'Acompanhamento escolar' },
  { label: 'Gestor', value: 'STAFF', icon: Server, desc: 'Gestão escolar' },
  { label: 'Administrador', value: 'ADMIN', icon: ShieldCheck, desc: 'Administração da plataforma' }
];
function normalizeAccessRole(value: unknown): AccessRole | null {
  const normalized = String(value ?? '')
    .normalize('NFD')
    .replace(/[\\u0300-\\u036f]/g, '')
    .trim()
    .toUpperCase();

  const aliases: Record<string, AccessRole> = {
    STUDENT: 'STUDENT', ALUNO: 'STUDENT', ESTUDANTE: 'STUDENT',
    TEACHER: 'TEACHER', PROFESSOR: 'TEACHER',
    GUARDIAN: 'GUARDIAN', RESPONSAVEL: 'GUARDIAN',
    STAFF: 'STAFF', GESTOR: 'STAFF',
    ADMIN: 'ADMIN', ADMINISTRADOR: 'ADMIN'
  };
  return aliases[normalized] ?? null;
}

const brazilianStates = ([
  ['AC','Acre'],['AL','Alagoas'],['AM','Amazonas'],['AP','Amapá'],['BA','Bahia'],
  ['CE','Ceará'],['DF','Distrito Federal'],['ES','Espírito Santo'],['GO','Goiás'],
  ['MA','Maranhão'],['MG','Minas Gerais'],['MS','Mato Grosso do Sul'],['MT','Mato Grosso'],
  ['PA','Pará'],['PB','Paraíba'],['PE','Pernambuco'],['PI','Piauí'],['PR','Paraná'],
  ['RJ','Rio de Janeiro'],['RN','Rio Grande do Norte'],['RO','Rondônia'],['RR','Roraima'],
  ['RS','Rio Grande do Sul'],['SC','Santa Catarina'],['SE','Sergipe'],['SP','São Paulo'],
  ['TO','Tocantins']
] as const).slice().sort(([ufA], [ufB]) => ufA.localeCompare(ufB, 'pt-BR'));

const nav = [
  { label: 'Início', icon: Home },
  { label: 'Minhas atividades', icon: ClipboardList },
  { label: 'Boletim', icon: BookOpen },
  { label: 'Calendário', icon: CalendarDays },
  { label: 'AURA IA', icon: Bot },
  { label: 'Plataformas', icon: Layers }
];

const officialPortal = 'https://saladofuturo.educacao.sp.gov.br/';

const educationalPlatforms = [
  { name: 'Tarefa SP', area: 'Atividades e tarefas digitais', audience: 'Estudantes e professores' },
  { name: 'Materiais Digitais', area: 'Materiais de apoio às aulas', audience: 'Estudantes e professores' },
  { name: 'Redação Paulista', area: 'Produção e acompanhamento de redações', audience: 'Anos finais do EF e Ensino Médio' },
  { name: 'Prova Paulista', area: 'Avaliações da rede estadual', audience: 'Conforme etapa e calendário escolar' },
  { name: 'Plataformas de Aprendizagem', area: 'Catálogo de ferramentas educacionais', audience: 'Conforme turma e elegibilidade' },
  { name: 'Speak', area: 'Aprendizagem de língua inglesa', audience: '7º ano do EF à 3ª série do EM, conforme oferta' },
  { name: 'Leia SP', area: 'Leitura e atividades de língua portuguesa', audience: 'Anos finais do EF e Ensino Médio' },
  { name: 'Matific', area: 'Aprendizagem de matemática', audience: 'Conforme etapa e oferta da rede' },
  { name: 'Robótica (MakeCode)', area: 'Programação e projetos de robótica', audience: 'Anos finais do EF e Ensino Médio' },
  { name: 'Altura', area: 'Plataforma educacional digital', audience: 'Conforme etapa e oferta da rede' },
  { name: 'Khan Academy', area: 'Trilhas e exercícios de aprendizagem', audience: 'Ensino Médio' },
  { name: 'Prepara SP', area: 'Preparação para vestibulares, Provão Paulista e ENEM', audience: '2ª e 3ª séries do Ensino Médio' },
  { name: 'Projeto de Empreendedorismo', area: 'Conteúdos de empreendedorismo', audience: '3ª série do itinerário de exatas' },
  { name: 'Prontos pro Mundo', area: 'Aprofundamento intensivo de inglês', audience: 'Estudantes elegíveis pelo programa' },
  { name: 'Elefante Letrado', area: 'Leitura e alfabetização', audience: 'Anos iniciais do Ensino Fundamental' },
  // Ferramentas também registradas nos guias oficiais de navegação da Sala do Futuro (2025).
  { name: 'Wizard', area: 'Aprendizagem de idiomas', audience: 'Disponibilidade conforme turma e contrato da rede' },
  { name: 'Me Salva!', area: 'Apoio aos estudos e preparação acadêmica', audience: 'Disponibilidade conforme turma e oferta' },
  { name: 'SFA Redações', area: 'Ferramenta de redação', audience: 'Conforme liberação da rede' },
  { name: 'SFA Provas', area: 'Ferramenta de avaliações', audience: 'Conforme liberação da rede' },
  { name: 'SFA Tarefas', area: 'Ferramenta de atividades', audience: 'Conforme liberação da rede' },
  { name: 'CMSP — Centro de Mídias', area: 'Canais e salas de aula virtuais', audience: 'Conforme perfil e turma' },
  { name: 'Apoio Presencial e Digital', area: 'Conteúdos e orientações complementares', audience: 'Conforme organização da escola' },
  { name: 'Boletim Escolar', area: 'Consulta de notas, médias e resultados', audience: 'Conforme dados liberados pela escola' }
];

const runtimeConfig = (window as any).__AURA_CONFIG__;
const runtimeApi = runtimeConfig && runtimeConfig.apiBaseUrl;
const API_URL = String(runtimeApi || import.meta.env.VITE_API_URL || '').trim().replace(/\/$/, '');
const APP_VERSION = '1.0.8';
const REPOSITORY_URL = 'https://github.com/Deimisfd/DG-Educa-o-DG-IA';
const REMOTE_VERSION_URL = 'https://raw.githubusercontent.com/Deimisfd/DG-Educa-o-DG-IA/main/public/version.json';

function isNewerVersion(remote: string, current: string) {
  const toParts = (value: string) => value.split('.').map(part => Number.parseInt(part, 10) || 0);
  const a = toParts(remote);
  const b = toParts(current);
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    const left = a[i] || 0;
    const right = b[i] || 0;
    if (left !== right) return left > right;
  }
  return false;
}


export default function App() {
  const [selectedRole, setSelectedRole] = useState<AccessRole>('STUDENT');
  const [user, setUser] = useState<SessionUser | null>(null);
  const [token, setToken] = useState<string>(() => localStorage.getItem('aura-aprender-token') ?? '');
  const [identifierNumber, setIdentifierNumber] = useState('');
  const [identifierDigit, setIdentifierDigit] = useState('');
  const [stateUf, setStateUf] = useState('SP');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [page, setPage] = useState('Início');
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState<string[]>([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activities, setActivities] = useState<any[]>([]);
  const [grades, setGrades] = useState<any[]>([]);
  const [schoolEvents, setSchoolEvents] = useState<any[]>([]);
  const [schoolLoading, setSchoolLoading] = useState(false);
  const [schoolError, setSchoolError] = useState('');
  const [platformSearch, setPlatformSearch] = useState('');

  useEffect(() => {
    let active = true;
    const checkForUpdate = async () => {
      try {
        const response = await fetch(REMOTE_VERSION_URL + '?check=' + Date.now(), { cache: 'no-store' });
        if (!response.ok) return;
        const release = await response.json();
        if (!active || typeof release.version !== 'string') return;
        if (isNewerVersion(release.version, APP_VERSION)) {
          window.location.assign(REPOSITORY_URL);
        }
      } catch {
        // Sem conexão, mantém o aplicativo aberto normalmente.
      }
    };
    void checkForUpdate();
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!user || !token || !API_URL) return;
    if (!['Minhas atividades', 'Boletim', 'Calendário'].includes(page)) return;
    let active = true;
    setSchoolLoading(true);
    setSchoolError('');
    const headers = { Authorization: 'Bearer ' + token };
    const requests: Promise<void>[] = [];
    if (page === 'Minhas atividades') {
      requests.push(fetch(API_URL + '/api/school/activities', { headers })
        .then(async response => { const data = await response.json().catch(() => ({})); if (!response.ok) throw new Error(data.error || 'Não foi possível carregar as atividades.'); if (active) setActivities(Array.isArray(data.activities) ? data.activities : []); }));
    }
    if (page === 'Boletim' && user.role === 'STUDENT') {
      requests.push(fetch(API_URL + '/api/school/students/' + encodeURIComponent(user.id) + '/grades', { headers })
        .then(async response => { const data = await response.json().catch(() => ({})); if (!response.ok) throw new Error(data.error || 'Não foi possível carregar o boletim.'); if (active) setGrades(Array.isArray(data.grades) ? data.grades : []); }));
    }
    if (page === 'Calendário') {
      requests.push(fetch(API_URL + '/api/school/calendar', { headers })
        .then(async response => { const data = await response.json().catch(() => ({})); if (!response.ok) throw new Error(data.error || 'Não foi possível carregar o calendário.'); if (active) setSchoolEvents(Array.isArray(data.events) ? data.events : []); }));
    }
    Promise.all(requests).catch(error => { if (active) setSchoolError(error instanceof Error ? error.message : 'Falha ao consultar os dados escolares.'); })
      .finally(() => { if (active) setSchoolLoading(false); });
    return () => { active = false; };
  }, [page, user, token]);

  useEffect(() => {
    if (!token || !API_URL) return;
    fetch(API_URL + '/api/auth/me', { headers: { Authorization: 'Bearer ' + token } })
      .then(async response => {
        if (!response.ok) throw new Error('Sessão expirada. Entre novamente.');
        const data = await response.json();
        const role = normalizeAccessRole(data.user?.role);
        if (!data.user || !role) throw new Error('O servidor retornou um perfil inválido.');
        setUser({ ...data.user, role });
      })
      .catch(() => { localStorage.removeItem('aura-aprender-token'); setToken(''); setUser(null); });
  }, [token]);

  async function signIn(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    if (!API_URL) { setError('Servidor de autenticação não configurado. A instituição precisa informar a URL HTTPS da API do Aura Script.'); return; }
    setBusy(true);
    try {
      const response = await fetch(API_URL + '/api/auth/login', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier: `${identifierNumber.trim()}-${identifierDigit.trim().toUpperCase()}`, stateUf, role: selectedRole, password })
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || 'Não foi possível entrar. Confira os dados.');
      if (typeof data.token !== 'string' || !data.token.trim() || !data.user || typeof data.user !== 'object') throw new Error('A URL configurada respondeu, mas não é a API de autenticação do Aura Script ou não retornou token e usuário. Verifique VITE_API_URL e a implantação do servidor.');
      const returnedRole = normalizeAccessRole(data.user.role);
      if (returnedRole !== selectedRole) {
        const returnedLabel = roles.find(role => role.value === returnedRole)?.label;
        throw new Error(returnedRole
          ? `Esta conta está cadastrada como ${returnedLabel}. Selecione esse perfil para continuar.`
          : 'O servidor retornou um perfil desconhecido. A instituição precisa revisar o cadastro.');
      }
      localStorage.setItem('aura-aprender-token', data.token);
      setToken(data.token);
      setUser({ ...data.user, role: returnedRole });
      setPassword('');
      setPage('Início');
    } catch (e) { setError(e instanceof Error ? e.message : 'Falha de conexão com o servidor.'); }
    finally { setBusy(false); }
  }

  async function signOut() {
    const currentToken = token;
    setBusy(true);
    try {
      if (API_URL && currentToken) await fetch(API_URL + '/api/auth/logout', { method: 'POST', headers: { Authorization: 'Bearer ' + currentToken } });
    } catch { /* A sessão local será encerrada mesmo sem rede. */ }
    localStorage.removeItem('aura-aprender-token');
    setToken('');
    setUser(null);
    setPassword('');
    setQuestion('');
    setMessages([]);
    setPage('Início');
    setError('');
    setBusy(false);
  }

  const send = () => { const value = question.trim(); if (!value) return; setMessages(m => [...m, value]); setQuestion(''); };

  if (!user) return <div className="auth-shell"><section className="auth-card">
    <div className="brand auth-brand"><div className="brand-mark">AU</div><div><b>Aura Script</b><small>Aprender • Evoluir • Conquistar</small></div></div>
    <span className="eyebrow">ACESSO À PLATAFORMA</span><h1>Entrar no Aura Script</h1><p className="muted">Selecione seu perfil e entre com a conta cadastrada pela instituição.</p>
    <div className="auth-roles">{roles.map(r => <button type="button" key={r.value} className={selectedRole===r.value?'auth-role active':'auth-role'} onClick={()=>{setSelectedRole(r.value);setError('')}}><r.icon size={19}/><span>{r.label}</span></button>)}</div>
    <form onSubmit={signIn} className="auth-form">
      <div className="identifier-fields">
        <label>{selectedRole === 'STUDENT' ? 'Número do RA' : 'Número do RG'}<input type="text" inputMode="numeric" autoComplete="username" value={identifierNumber} onChange={e=>setIdentifierNumber(e.target.value.replace(/\D/g,'').slice(0,20))} placeholder="Somente números" pattern="[0-9]{1,20}" title="Digite somente números." required /></label>
        <label className="digit-field">Dígito<input type="text" inputMode="text" value={identifierDigit} onChange={e=>setIdentifierDigit(e.target.value.toUpperCase().replace(/[^0-9X]/g,'').slice(0,1))} placeholder="0–9 ou X" pattern="[0-9Xx]" title="Informe um dígito numérico ou X, conforme o documento." required /></label>
        <label className="uf-field">UF emissora<select value={stateUf} onChange={e=>setStateUf(e.target.value)} required>{brazilianStates.map(([uf])=><option key={uf} value={uf}>{uf}</option>)}</select></label>
      </div>
      <label>Senha<input type="password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Digite sua senha" required /></label>
      {error && <div className="auth-error" role="alert">{error}</div>}
      <button className="primary-button" type="submit" disabled={busy}>{busy?'Conectando...':<> <LockKeyhole size={17}/> Conectar como {roles.find(r=>r.value===selectedRole)?.label}</>}</button>
    </form>
    <div className="auth-note"><ShieldCheck size={16}/><span>O acesso depende de uma conta ativa e de um servidor configurado. Não existe cadastro automático nesta tela.</span></div>
  </section></div>;

  return <div className="app-shell">
    <aside className={menuOpen ? 'sidebar open' : 'sidebar'}>
      <div className="brand"><div className="brand-mark">AU</div><div><b>Aura Script</b><small>Aprender • Evoluir • Conquistar</small></div></div>
      <div className="role-label">PERFIL CONECTADO</div><div className="connected-user"><b>{user.name}</b><small>{roles.find(r=>r.value===user.role)?.label} • Identificador: {user.loginIdentifier || user.ra || '—'}</small></div>
      <div className="role-label">MENU</div>
      <nav>{nav.map(n=><button key={n.label} className={page===n.label?'nav-item selected':'nav-item'} onClick={()=>{setPage(n.label);setMenuOpen(false)}}><n.icon size={18}/>{n.label}<ChevronRight size={15}/></button>)}</nav>
      <div className="sidebar-bottom"><span className="online-dot"/> Sessão autenticada <button className="logout" onClick={signOut} disabled={busy}><LogOut size={16}/> Sair da conta</button></div>
    </aside>
    <main className="main">
      <header className="topbar"><button className="mobile-menu" onClick={()=>setMenuOpen(!menuOpen)}><Menu/></button><div><span className="eyebrow">AMBIENTE EDUCACIONAL</span><h1>{page}</h1></div><button className="icon-button" aria-label="Notificações"><Bell/></button></header>
      {page==='Início' && <><section className="welcome"><div><span className="pill">SEU ESPAÇO DE APRENDIZAGEM</span><h2>Olá, {user.name.split(' ')[0]}!<br/><em>Vamos aprender?</em></h2><p>Você está conectado ao Aura Script com o perfil {roles.find(r=>r.value===user.role)?.label}.</p></div><div className="welcome-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="book-emoji">📘</div><Sparkles className="sparkle"/></div></section>
      <div className="section-heading"><div><span className="eyebrow">PAINEL</span><h2>Seu ambiente</h2></div><span className="profile-chip">{roles.find(r=>r.value===user.role)?.label}</span></div>
      <section className="release-notice" aria-label="Novidades da versão 1.0.8"><div className="release-notice-icon"><Sparkles size={20}/></div><div className="release-notice-content"><span className="eyebrow">NOVA ATUALIZAÇÃO • VERSÃO 1.0.8</span><h2>Novidades do Aura Script</h2><p>O acesso ao servidor agora usa o endereço da API configurado pela instituição, com mensagens mais claras quando o serviço não está configurado ou não retorna uma sessão válida.</p><p className="release-notice-note">Atenção: o login real ainda depende da API hospedada, do banco de dados e de contas institucionais ativas. Esta atualização não substitui a autenticação da escola.</p><a href="https://github.com/Deimisfd/DG-Educa-o-DG-IA/blob/main/README.md" target="_blank" rel="noreferrer">Ler detalhes da atualização no README <ChevronRight size={15}/></a></div></section>
      <section className="cards"><article className="feature-card"><div className="card-icon blue"><ClipboardList/></div><h3>Atividades</h3><p>Consulte tarefas e acompanhe o que precisa ser feito.</p><button onClick={()=>setPage('Minhas atividades')}>Acessar <ChevronRight size={16}/></button></article><article className="feature-card"><div className="card-icon purple"><CalendarDays/></div><h3>Calendário</h3><p>Visualize datas importantes e organize sua rotina.</p><button onClick={()=>setPage('Calendário')}>Acessar <ChevronRight size={16}/></button></article><article className="feature-card"><div className="card-icon cyan"><Bot/></div><h3>AURA IA</h3><p>Assistente de apoio aos estudos, com orientação educacional.</p><button onClick={()=>setPage('AURA IA')}>Conversar <ChevronRight size={16}/></button></article></section></>}
      {page==='Minhas atividades' && <section className="panel"><span className="eyebrow">ORGANIZAÇÃO ESCOLAR</span><h2>Minhas atividades</h2><p className="muted">Atividades publicadas para suas turmas, quando disponibilizadas pela escola.</p>{schoolLoading && <p className="muted">Carregando atividades...</p>}{schoolError && <div className="auth-error" role="alert">{schoolError}</div>}{activities.length===0 && !schoolLoading ? <div className="empty-state"><ClipboardList size={34}/><b>Nenhuma atividade disponível</b><span>As atividades aparecerão aqui quando forem publicadas e vinculadas à sua turma.</span></div> : <div className="school-list">{activities.map((activity:any)=><article className="school-item" key={activity.id}><div><b>{activity.title}</b><p>{activity.description}</p><small>{activity.dueAt ? 'Prazo: '+new Date(activity.dueAt).toLocaleString('pt-BR') : 'Sem prazo informado'} • {activity.status==='PUBLISHED'?'Publicada':activity.status}</small></div><button onClick={()=>{setQuestion('Ajude-me a entender e resolver esta atividade: '+activity.title+' — '+activity.description);setPage('AURA IA')}}>Estudar atividade</button></article>)}</div>}<p className="platforms-note">O Aura Script organiza as atividades recebidas do servidor. A entrega e a conclusão dentro de plataformas externas continuam nos respectivos ambientes oficiais.</p></section>}
      {page==='Boletim' && <section className="panel"><span className="eyebrow">ACOMPANHAMENTO ESCOLAR</span><h2>Boletim</h2><p className="muted">Notas lançadas pela escola e disponibilizadas ao Aura Script.</p>{user.role!=='STUDENT' ? <div className="empty-state"><BookOpen size={34}/><b>Consulta individual</b><span>O boletim individual do estudante poderá ser consultado quando houver vínculo e permissão institucional.</span></div> : <>{schoolLoading && <p className="muted">Carregando boletim...</p>}{schoolError && <div className="auth-error" role="alert">{schoolError}</div>}{grades.length===0 && !schoolLoading ? <div className="empty-state"><BookOpen size={34}/><b>Nenhuma nota disponível</b><span>As notas aparecerão quando forem registradas e liberadas pela instituição.</span></div> : <div className="school-list">{grades.map((grade:any)=><article className="school-item" key={grade.id}><div><b>{grade.subject}</b><p>Nota: {String(grade.value)}</p><small>{new Date(grade.createdAt).toLocaleDateString('pt-BR')}{grade.note?' • '+grade.note:''}</small></div></article>)}</div>}</>}</section>}
      {page==='Calendário' && <section className="panel"><span className="eyebrow">PLANEJAMENTO</span><h2>Calendário escolar</h2>{schoolLoading && <p className="muted">Carregando calendário...</p>}{schoolError && <div className="auth-error" role="alert">{schoolError}</div>}{schoolEvents.length===0 && !schoolLoading ? <div className="empty-state"><CalendarDays size={34}/><b>Nenhum evento cadastrado</b><span>Eventos escolares aparecerão aqui quando forem publicados.</span></div> : <div className="school-list">{schoolEvents.map((event:any)=><article className="school-item" key={event.id}><div><b>{event.title}</b><p>{event.description || 'Evento escolar'}</p><small>{new Date(event.startsAt).toLocaleString('pt-BR')}{event.endsAt?' até '+new Date(event.endsAt).toLocaleString('pt-BR'):''}</small></div></article>)}</div>}</section>}
      {page==='Plataformas' && <section className="panel platforms-panel">
        <div className="platforms-heading"><div><span className="eyebrow">ECOSSISTEMA EDUCACIONAL</span><h2>Plataformas da rede estadual</h2><p className="muted">Catálogo de ferramentas identificadas nos materiais oficiais da Secretaria da Educação de São Paulo. A disponibilidade depende da série, turma, perfil e elegibilidade.</p></div></div>
        <a className="official-portal-button" href={officialPortal} target="_blank" rel="noreferrer"><ExternalLink size={17}/> Abrir Sala do Futuro oficial</a>
        <label className="platform-search-label">Buscar plataforma<input value={platformSearch} onChange={e=>setPlatformSearch(e.target.value)} placeholder="Digite o nome da plataforma..." /></label><div className="platform-grid">{educationalPlatforms.filter(platform=>(platform.name+' '+platform.area+' '+platform.audience).toLocaleLowerCase('pt-BR').includes(platformSearch.toLocaleLowerCase('pt-BR'))).map(platform=><a className="platform-card" key={platform.name} href={officialPortal} target="_blank" rel="noreferrer"><div className="platform-card-icon"><Layers size={18}/></div><h3>{platform.name}</h3><p>{platform.area}</p><small>{platform.audience}</small><span className="platform-access">Consultar acesso oficial <ExternalLink size={12}/></span></a>)}</div>
        <p className="platforms-note">O Aura Script organiza os atalhos e as informações. O acesso às contas, atividades e dados continua sendo realizado no ambiente oficial da Secretaria. Não há integração direta com os sistemas internos nem sincronização automática de notas ou presença nesta versão.</p>
      </section>}
      {page==='AURA IA' && <section className="panel ai-panel"><div className="ai-title"><div className="card-icon purple"><Bot/></div><div><span className="eyebrow">ASSISTENTE EDUCACIONAL</span><h2>AURA IA</h2></div><span className="status">Serviço não configurado</span></div><p className="muted">A autenticação está ativa, mas o serviço de IA precisa de uma integração própria no servidor.</p><div className="chat-log">{messages.length===0?<div className="empty-state"><Sparkles size={30}/><b>Como posso apoiar seus estudos?</b><span>Ex.: explique fotossíntese de um jeito simples.</span></div>:messages.map((m,i)=><div className="chat-message" key={i}><b>Você</b><p>{m}</p><small>Mensagem local — IA ainda não conectada.</small></div>)}</div><div className="chat-input"><input value={question} onChange={e=>setQuestion(e.target.value)} onKeyDown={e=>e.key==='Enter'&&send()} placeholder="Digite sua pergunta..."/><button onClick={send} aria-label="Enviar"><Send size={18}/></button></div></section>}
      <footer>Aura Script <span>•</span> Plataforma em desenvolvimento</footer>
    </main>
  </div>;
}
