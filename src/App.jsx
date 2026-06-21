import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft, ArrowRight, BadgeCheck, BriefcaseBusiness, Building2, Calendar,
  Check, CheckCircle2, ChevronDown, Circle, Clock3, Code2, Database,
  ExternalLink, FileCheck2, Filter, GitBranch, Home, LayoutDashboard, Link2,
  ListChecks, Mail, Menu, Search, Send, ShieldCheck, Star, TestTube2,
  UserRound, UsersRound, X
} from 'lucide-react';

const COLORS = {
  background: '#001710', panel: '#30403a', border: '#66736e', lime: '#b6ff18', purple: '#d75bea'
};

const CASES = [
  {
    id: 'telegram-bot', type: 'Backend-кейс', title: 'API для Telegram-бота', difficulty: 'Junior',
    skills: ['Python', 'Django', 'PostgreSQL'], time: '4–6 часов', client: 'EcoTech',
    context: 'EcoTech получает обращения клиентов через несколько разрозненных каналов. Команде нужен единый Telegram-бот, который сохраняет заявки и позволяет операторам управлять их статусом.',
    requirements: ['Авторизация пользователя по Telegram ID', 'Создание, просмотр, изменение и закрытие заявок', 'Хранение данных в PostgreSQL', 'Структурированное логирование приложения', 'README с инструкцией локального запуска'],
    criteria: ['Качество кода', 'Архитектура', 'Работа с Git', 'Тестирование'],
    deliverables: ['Публичный GitHub-репозиторий', 'Миграции базы данных', 'Автоматические тесты', 'Документация по запуску']
  },
  {
    id: 'auth-service', type: 'Backend-кейс', title: 'Сервис аутентификации', difficulty: 'Junior+',
    skills: ['Django REST', 'JWT', 'Redis'], time: '5–7 часов', client: 'FinFlow',
    context: 'FinFlow выносит аутентификацию из монолита и нуждается в небольшом безопасном сервисе для доступа к аккаунтам и управления жизненным циклом токенов.',
    requirements: ['Эндпоинты регистрации и входа', 'JWT access- и refresh-токены', 'Отзыв refresh-токенов', 'Ограничение запросов через Redis', 'Журналирование событий безопасности'],
    criteria: ['Безопасность', 'Проектирование API', 'Архитектура', 'Тестирование'],
    deliverables: ['Публичный GitHub-репозиторий', 'Документация OpenAPI', 'Автоматические тесты', 'Документация по запуску']
  },
  {
    id: 'responsive-dashboard', type: 'Frontend-кейс', title: 'Адаптивный дашборд', difficulty: 'Junior',
    skills: ['React', 'TypeScript', 'CSS'], time: '4–6 часов', client: 'Codify',
    context: 'Codify нужен адаптивный операционный дашборд, который остаётся понятным на ноутбуках, планшетах и смартфонах.',
    requirements: ['Адаптивная вёрстка для трёх контрольных точек', 'Типизированные переиспользуемые компоненты', 'Поиск и фильтрация', 'Состояния загрузки и пустой выдачи', 'Управление с клавиатуры'],
    criteria: ['Точность интерфейса', 'Компонентный дизайн', 'Доступность', 'Тестирование'],
    deliverables: ['Публичный GitHub-репозиторий', 'Опциональная ссылка на демо', 'Компонентные тесты', 'Документация по запуску']
  },
  {
    id: 'statement-parser', type: 'Кейс по аналитике данных', title: 'Парсер банковских выписок', difficulty: 'Junior+',
    skills: ['Python', 'Pandas', 'SQL'], time: '6–8 часов', client: 'Namba Data',
    context: 'Namba Data нужен воспроизводимый конвейер, который очищает банковские выписки и формирует ежемесячную сводку расходов.',
    requirements: ['Разбор файлов CSV и XLSX', 'Нормализация категорий транзакций', 'Обработка некорректных строк', 'Сохранение очищенных записей', 'Формирование итоговых метрик'],
    criteria: ['Качество данных', 'Надёжность', 'Структура кода', 'Тестирование'],
    deliverables: ['Публичный GitHub-репозиторий', 'Пример результата', 'Автоматические тесты', 'Документ с допущениями по данным']
  }
];

const INITIAL_CANDIDATES = [
  {
    id: 'elmyrza', name: 'Элмырза Б.', role: 'Junior Backend-разработчик', email: 'elmyrza@example.com',
    github: 'github.com/elmyrza', score: 85, casesCompleted: 1, visible: true,
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=240&q=85',
    skills: [{ name: 'Python', score: 87 }, { name: 'Django', score: 82 }, { name: 'PostgreSQL', score: 79 }, { name: 'Git', score: 90 }, { name: 'Тестирование', score: 75 }],
    completedCases: [{ name: 'Оптимизация финтех-API', score: 85, date: '18 июня 2026', repo: 'github.com/elmyrza/tmb-api' }],
    verificationHistory: ['Владение репозиторием подтверждено', 'Пройдено 14 из 15 автоматических тестов', 'Архитектура кода проверена', 'Оценка навыков сформирована']
  },
  {
    id: 'ayana', name: 'Аяна К.', role: 'Junior Frontend-разработчик', email: 'ayana@example.com',
    github: 'github.com/ayana', score: 91, casesCompleted: 2, visible: true,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=240&q=85',
    skills: [{ name: 'React', score: 93 }, { name: 'TypeScript', score: 89 }, { name: 'CSS', score: 94 }, { name: 'Git', score: 88 }, { name: 'Тестирование', score: 82 }],
    completedCases: [{ name: 'Адаптивный дашборд', score: 91, date: '16 июня 2026', repo: 'github.com/ayana/dashboard' }, { name: 'Интерфейс фильтра товаров', score: 88, date: '9 июня 2026', repo: 'github.com/ayana/filter-ui' }],
    verificationHistory: ['Профиль GitHub подтверждён', 'Пройдено 19 из 20 автоматических тестов', 'Адаптивный интерфейс проверен', 'Оценка навыков сформирована']
  },
  {
    id: 'aziret', name: 'Азирет Т.', role: 'Junior аналитик данных', email: 'aziret@example.com',
    github: 'github.com/aziret', score: 78, casesCompleted: 1, visible: true,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=240&q=85',
    skills: [{ name: 'Python', score: 84 }, { name: 'Pandas', score: 81 }, { name: 'SQL', score: 76 }, { name: 'Git', score: 74 }, { name: 'Тестирование', score: 69 }],
    completedCases: [{ name: 'Парсер банковских выписок', score: 78, date: '12 июня 2026', repo: 'github.com/aziret/parser' }],
    verificationHistory: ['Владение репозиторием подтверждено', 'Пройдено 10 из 12 автоматических тестов', 'Конвейер данных проверен', 'Оценка навыков сформирована']
  }
];

const EVALUATION_STEPS = [
  { label: 'Анализ репозитория', detail: 'Проверены структура репозитория и история Git' },
  { label: 'Запуск тестов', detail: 'Автоматические тесты кейса выполнены в изолированной среде' },
  { label: 'Код-ревью', detail: 'Проверены качество кода, архитектура и поддерживаемость' },
  { label: 'AI-оценка', detail: 'Результаты сопоставлены с подтверждаемыми навыками' },
  { label: 'Формирование оценки навыков', detail: 'Рассчитана итоговая оценка компетенций' }
];

const join = (...values) => values.filter(Boolean).join(' ');

function Logo() {
  return <div className="flex items-center gap-3"><div className="grid h-10 w-16 place-items-center rounded rounded-tr-xl text-base font-black tracking-[-.12em]" style={{ background: COLORS.lime, color: COLORS.background }}>TMB</div><div><div className="text-[12px] font-extrabold tracking-[.12em] text-white">TRUST ME BRO</div><div className="text-[9px] tracking-[.16em] text-white/45">НАВЫКИ ПРОВЕРЕНЫ</div></div></div>;
}

function PrimaryButton({ children, className = '', ...props }) {
  return <button {...props} className={join('inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-extrabold transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40', className)} style={{ background: COLORS.lime, color: COLORS.background }}>{children}</button>;
}

function SecondaryButton({ children, className = '', ...props }) {
  return <button {...props} className={join('inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/50 px-6 text-sm font-bold text-white transition hover:bg-white/10', className)}>{children}</button>;
}

function Landing({ setScreen }) {
  return <main className="min-h-screen text-white" style={{ background: COLORS.background }}>
    <header className="mx-auto flex h-24 max-w-[1360px] items-center px-5 lg:px-10"><Logo/><nav className="ml-auto hidden items-center gap-8 text-sm text-white/70 md:flex"><button onClick={() => setScreen('cases')}>Кейсы</button><button onClick={() => setScreen('directory')}>Проверенные специалисты</button><button onClick={() => setScreen('registration')}>Для соискателей</button></nav><PrimaryButton onClick={() => setScreen('registration')} className="ml-5 min-h-10 px-5 text-xs">Проверить навыки</PrimaryButton></header>
    <section className="relative overflow-hidden border-y border-white/15"><div className="absolute inset-0 opacity-50" style={{ background: `radial-gradient(circle at 12% 100%, ${COLORS.purple}, transparent 30%), radial-gradient(circle at 80% 100%, ${COLORS.lime}, transparent 34%)` }}/><div className="relative mx-auto flex min-h-[640px] max-w-[1360px] items-center px-5 py-20 lg:px-10"><div className="max-w-4xl"><div className="inline-flex rounded-full border border-white/25 bg-black/20 px-4 py-2 text-[11px] font-bold tracking-[.12em]">ПРОВЕРКА НАВЫКОВ JUNIOR-СПЕЦИАЛИСТОВ</div><h1 className="mt-7 text-5xl font-black leading-[.98] tracking-[-.055em] sm:text-7xl lg:text-[88px]">Не верьте резюме.<br/><span style={{ color: COLORS.lime }}>Доверяйте проверенной работе.</span></h1><p className="mt-7 max-w-2xl text-base leading-7 text-white/70">Выполните практический индустриальный кейс, отправьте GitHub-репозиторий и получите подтверждённый профиль навыков для работодателей.</p><div className="mt-9 flex flex-wrap gap-3"><PrimaryButton onClick={() => setScreen('registration')}>Проверить навыки <ArrowRight size={17}/></PrimaryButton><SecondaryButton onClick={() => setScreen('passport')}>Посмотреть демо <ExternalLink size={16}/></SecondaryButton></div></div></div></section>
    <section className="mx-auto max-w-[1200px] px-5 py-24 lg:px-10"><div className="text-center"><p className="text-xs font-bold uppercase tracking-[.18em]" style={{ color: COLORS.lime }}>Проблема</p><h2 className="mt-4 text-4xl font-bold tracking-tight">Резюме содержит заявления. Найму нужны доказательства.</h2></div><div className="mt-12 grid gap-5 md:grid-cols-3">{[['Навыки со слов кандидата','Кандидат сам оценивает свой уровень, а работодатель не может воспроизвести доказательства.'],['Заявления в портфолио','Скриншот не подтверждает авторство, архитектуру, работу с Git и тестирование.'],['Неясный сигнал для найма','Потенциал junior-специалиста теряется, когда реальные результаты нельзя уверенно сравнить.']].map(([title,text]) => <article key={title} className="rounded-xl border border-white/35 p-7" style={{ background: COLORS.panel }}><h3 className="text-xl font-bold">{title}</h3><p className="mt-5 text-sm leading-6 text-white/70">{text}</p></article>)}</div></section>
    <section className="border-y border-white/15 bg-black/15"><div className="mx-auto max-w-[1200px] px-5 py-24 lg:px-10"><div className="text-center"><p className="text-xs font-bold uppercase tracking-[.18em]" style={{ color: COLORS.lime }}>Как это работает</p><h2 className="mt-4 text-4xl font-bold">Три понятных шага</h2></div><div className="mt-12 grid gap-5 md:grid-cols-3">{[['01','Выберите практический кейс','Выберите задачу под свою специализацию и junior-уровень.'],['02','Отправьте выполненную работу','Реализуйте решение и отправьте публичный GitHub-репозиторий.'],['03','Получите Skill Passport','Автотесты и ревью сформируют профессиональный отчёт о компетенциях.']].map(([number,title,text]) => <div key={number} className="rounded-xl border border-white/30 p-7" style={{ background: '#345f15' }}><span className="text-sm font-black" style={{ color: COLORS.lime }}>{number}</span><h3 className="mt-5 text-xl font-bold">{title}</h3><p className="mt-5 text-sm leading-6 text-white/75">{text}</p></div>)}</div></div></section>
    <section className="mx-auto grid max-w-[1200px] gap-12 px-5 py-24 lg:grid-cols-2 lg:px-10"><div><p className="text-xs font-bold uppercase tracking-[.18em]" style={{ color: COLORS.lime }}>Преимущества</p><h2 className="mt-4 text-4xl font-bold">Надёжные доказательства для обеих сторон.</h2></div><div className="grid gap-5 sm:grid-cols-2">{['Подтверждённые практические навыки','Сопоставимые оценки навыков','История выполненных кейсов','Прямые доказательства в GitHub'].map(item => <div key={item} className="flex items-center gap-3 border-b border-white/20 py-4"><CheckCircle2 size={20} style={{ color: COLORS.lime }}/><span className="font-semibold">{item}</span></div>)}</div></section>
    <section className="border-t border-white/15 px-5 py-20 text-center"><h2 className="text-4xl font-bold">Замените заявления проверенной работой.</h2><p className="mx-auto mt-4 max-w-xl text-sm text-white/60">Создайте профиль, выполните первый кейс и поделитесь достоверными результатами с работодателями.</p><PrimaryButton onClick={() => setScreen('registration')} className="mt-8">Создать профиль кандидата <ArrowRight size={17}/></PrimaryButton></section>
  </main>;
}

function Registration({ setScreen, setCurrentUser }) {
  const [form, setForm] = useState({ name: '', email: '', github: '', specialization: 'Backend' });
  const [errors, setErrors] = useState({});
  const submit = event => {
    event.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = 'Введите имя и фамилию';
    if (!form.email.includes('@')) next.email = 'Введите корректный email';
    if (!form.github.includes('github.com')) next.github = 'Введите ссылку на профиль GitHub';
    setErrors(next);
    if (Object.keys(next).length) return;
    setCurrentUser({ ...form, role: `Junior-специалист: ${form.specialization}`, score: 0, casesCompleted: 0 });
    setScreen('dashboard');
  };
  return <main className="relative min-h-screen overflow-hidden text-white" style={{ background: '#000706' }}><div className="absolute inset-x-0 bottom-0 h-1/2 opacity-65" style={{ background: `radial-gradient(circle at 20% 80%, ${COLORS.purple}, transparent 35%),radial-gradient(circle at 55% 65%, ${COLORS.lime}, transparent 38%),radial-gradient(circle at 95% 90%, ${COLORS.purple}, transparent 30%)`, filter: 'blur(55px)' }}/><div className="relative mx-auto flex min-h-screen max-w-[1300px] flex-col px-5 lg:px-10"><header className="flex h-24 items-center"><button onClick={() => setScreen('landing')}><Logo/></button></header><div className="grid flex-1 items-center gap-14 pb-16 lg:grid-cols-[.8fr_1.2fr]"><section><h1 className="text-5xl font-black leading-[1.05] tracking-tight sm:text-6xl" style={{ color: COLORS.lime }}>Создайте<br/>проверенный профиль</h1><p className="mt-6 max-w-sm text-sm leading-6 text-white/60">Профиль — отправная точка для практической проверки ваших навыков.</p></section><form onSubmit={submit} className="rounded-[28px] border border-white/50 bg-[#2d2d2d]/80 p-7 backdrop-blur-2xl sm:p-10"><h2 className="text-2xl font-bold">Регистрация кандидата</h2><p className="mt-2 text-sm text-white/50">Только информация, необходимая для Skill Passport.</p><div className="mt-7 grid gap-5 sm:grid-cols-2">{[['name','Имя и фамилия','Введите имя и фамилию'],['email','Email','name@example.com'],['github','Ссылка на GitHub','https://github.com/username']].map(([key,label,placeholder],index) => <label key={key} className={index === 2 ? 'sm:col-span-2' : ''}><span className="mb-2 block text-sm font-semibold">{label}</span><input value={form[key]} onChange={event => setForm({ ...form, [key]: event.target.value })} placeholder={placeholder} className="h-14 w-full rounded-xl border border-white/35 bg-white/10 px-4 outline-none focus:border-white"/>{errors[key] && <small className="mt-1 block text-red-300">{errors[key]}</small>}</label>)}<label className="sm:col-span-2"><span className="mb-2 block text-sm font-semibold">Специализация</span><div className="relative"><select value={form.specialization} onChange={event => setForm({ ...form, specialization: event.target.value })} className="h-14 w-full appearance-none rounded-xl border border-white/35 bg-[#3a3a3a] px-4 outline-none"><option>Backend</option><option>Frontend</option><option>Аналитика данных</option><option>QA</option></select><ChevronDown className="pointer-events-none absolute right-4 top-4 text-white/50"/></div></label></div><button className="mt-8 h-16 w-full rounded-full text-lg font-extrabold text-white" style={{ background: COLORS.purple }}>Создать профиль</button></form></div></div></main>;
}

function CandidateSidebar({ screen, setScreen, mobile, setMobile }) {
  const items = [{ id:'dashboard', label:'Главная', icon:Home },{ id:'cases', label:'Кейсы', icon:ListChecks },{ id:'passport', label:'Skill Passport', icon:BadgeCheck },{ id:'profile', label:'Профиль', icon:UserRound }];
  return <aside className={join('fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col border-r border-white/35 p-6 transition-transform lg:translate-x-0', mobile ? 'translate-x-0' : '-translate-x-full')} style={{ background: COLORS.background }}><div className="flex justify-between"><Logo/><button onClick={() => setMobile(false)} className="lg:hidden"><X/></button></div><nav className="mt-12 space-y-2">{items.map(({id,label,icon:Icon}) => <button key={id} onClick={() => { setScreen(id === 'profile' ? 'dashboard' : id); setMobile(false); }} className={join('flex h-12 w-full items-center gap-3 rounded-xl px-4 text-left text-sm transition', screen === id ? 'font-bold' : 'text-white/65 hover:bg-white/10')} style={screen === id ? { background: COLORS.lime, color: COLORS.background } : {}}><Icon size={18}/>{label}</button>)}</nav><div className="mt-auto border-t border-white/20 pt-5 text-xs text-white/45">Кабинет кандидата<br/><span className="text-white/80">Платформа проверки навыков</span></div></aside>;
}

function CandidateShell({ children, screen, setScreen, title }) {
  const [mobile, setMobile] = useState(false);
  return <main className="min-h-screen text-white" style={{ background: COLORS.background }}><CandidateSidebar screen={screen} setScreen={setScreen} mobile={mobile} setMobile={setMobile}/><div className="lg:pl-[270px]"><header className="flex h-24 items-center border-b border-white/35 px-5 lg:px-8"><button className="mr-4 lg:hidden" onClick={() => setMobile(true)}><Menu/></button><h1 className="text-2xl font-bold">{title}</h1></header>{children}</div></main>;
}

function Dashboard({ user, candidates, setScreen }) {
  const profile = candidates.find(candidate => candidate.name === user.name);
  const score = profile?.score || user.score || 0;
  const completed = profile?.casesCompleted || user.casesCompleted || 0;
  return <CandidateShell screen="dashboard" setScreen={setScreen} title="Главная"><div className="mx-auto max-w-[1200px] p-5 lg:p-10"><section className="rounded-xl border border-white/35 p-7" style={{ background: COLORS.panel }}><p className="text-sm text-white/55">КРАТКО О ПРОФИЛЕ</p><div className="mt-5 flex flex-col justify-between gap-6 md:flex-row md:items-center"><div><h2 className="text-3xl font-bold">{user.name}</h2><p className="mt-2 text-white/65">{user.role}</p></div><div className="flex gap-10"><div><small className="text-white/50">ОЦЕНКА НАВЫКОВ</small><b className="mt-2 block text-3xl" style={{ color: COLORS.lime }}>{score || '—'}</b></div><div><small className="text-white/50">ВЫПОЛНЕНО КЕЙСОВ</small><b className="mt-2 block text-3xl">{completed}</b></div></div></div></section><div className="mt-10 flex items-end justify-between"><div><p className="text-xs font-bold uppercase tracking-wider" style={{ color: COLORS.lime }}>Кейсы для проверки</p><h2 className="mt-3 text-3xl font-bold">Доступные кейсы</h2></div><button onClick={() => setScreen('cases')} className="flex items-center gap-2 text-sm font-bold" style={{ color: COLORS.lime }}>Смотреть все <ArrowRight size={16}/></button></div><div className="mt-5 grid gap-5 md:grid-cols-2">{CASES.slice(0,2).map(item => <CaseCard key={item.id} item={item} onStart={() => setScreen('case_details', item.id)}/>)}</div></div></CandidateShell>;
}

function CaseCard({ item, onStart }) {
  return <article className="rounded-xl border border-white/35 p-6" style={{ background: COLORS.panel }}><div className="flex items-center justify-between"><span className="rounded-full bg-white/10 px-3 py-1 text-xs">{item.type}</span><span className="text-xs text-white/50">{item.time}</span></div><h3 className="mt-6 text-2xl font-bold">{item.title}</h3><p className="mt-3 text-sm text-white/60">Сложность: <span className="text-white">{item.difficulty}</span></p><div className="mt-5 flex flex-wrap gap-2">{item.skills.map(skill => <span key={skill} className="rounded-lg border border-white/20 px-3 py-1 text-xs text-white/70">{skill}</span>)}</div><PrimaryButton onClick={onStart} className="mt-7 min-h-11 px-5 text-xs">Начать кейс <ArrowRight size={15}/></PrimaryButton></article>;
}

function CaseCatalog({ setScreen }) {
  return <CandidateShell screen="cases" setScreen={setScreen} title="Кейсы"><div className="mx-auto max-w-[1250px] p-5 lg:p-10"><p className="text-xs font-bold uppercase tracking-wider" style={{ color: COLORS.lime }}>Практические задания для проверки</p><h2 className="mt-3 text-4xl font-bold">Выберите кейс по своей специализации.</h2><p className="mt-4 max-w-xl text-sm leading-6 text-white/60">Каждый кейс имитирует реальную задачу junior-уровня и содержит прозрачные критерии оценки.</p><div className="mt-9 grid gap-5 md:grid-cols-2 xl:grid-cols-3">{CASES.map(item => <CaseCard key={item.id} item={item} onStart={() => setScreen('case_details', item.id)}/>)}</div></div></CandidateShell>;
}

function CaseDetails({ caseItem, setScreen }) {
  return <CandidateShell screen="cases" setScreen={setScreen} title="Описание кейса"><div className="mx-auto max-w-[1050px] p-5 lg:p-10"><button onClick={() => setScreen('cases')} className="flex items-center gap-2 text-sm text-white/60"><ArrowLeft size={16}/>Назад к кейсам</button><section className="mt-6 rounded-xl border border-white/35 p-7 lg:p-10" style={{ background: COLORS.panel }}><div className="flex flex-wrap items-center gap-3"><span className="rounded-full bg-white/10 px-3 py-1 text-xs">{caseItem.type}</span><span className="text-sm text-white/55">Сложность: {caseItem.difficulty}</span><span className="text-sm text-white/55">Оценочное время: {caseItem.time}</span></div><h1 className="mt-6 text-4xl font-bold">{caseItem.title}</h1><div className="mt-10 grid gap-10 md:grid-cols-[1.2fr_.8fr]"><div className="space-y-9"><DetailSection title="Описание проекта"><p>{caseItem.context}</p></DetailSection><DetailSection title="Бизнес-контекст"><p><b className="text-white">Клиент: {caseItem.client}.</b> Задание отражает реальную рабочую потребность и должно быть реализовано как production-решение.</p></DetailSection><DetailSection title="Требования"><BulletList items={caseItem.requirements}/></DetailSection><DetailSection title="Результаты для сдачи"><BulletList items={caseItem.deliverables}/></DetailSection></div><aside><div className="rounded-xl border border-white/25 bg-black/15 p-6"><h3 className="font-bold">Критерии оценки</h3><div className="mt-5 space-y-4">{caseItem.criteria.map((criterion,index) => <div key={criterion} className="flex items-center gap-3"><span className="grid h-7 w-7 place-items-center rounded-full text-xs font-bold" style={{ background: COLORS.lime, color: COLORS.background }}>{index+1}</span><span className="text-sm">{criterion}</span></div>)}</div></div></aside></div><PrimaryButton onClick={() => setScreen('submit')} className="mt-10">Сдать решение <ArrowRight size={16}/></PrimaryButton></section></div></CandidateShell>;
}

function DetailSection({ title, children }) { return <section><h2 className="text-xl font-bold">{title}</h2><div className="mt-3 text-sm leading-7 text-white/70">{children}</div></section>; }
function BulletList({ items }) { return <ul className="space-y-3">{items.map(item => <li key={item} className="flex gap-3"><Check size={16} className="mt-1 shrink-0" style={{ color: COLORS.lime }}/>{item}</li>)}</ul>; }

function SubmitSolution({ caseItem, setScreen, setSubmission }) {
  const [repo, setRepo] = useState(''); const [demo, setDemo] = useState(''); const [error, setError] = useState('');
  const submit = event => { event.preventDefault(); if (!repo.includes('github.com')) { setError('Введите корректную ссылку на GitHub-репозиторий'); return; } setSubmission({ repo, demo, caseId: caseItem.id }); setScreen('evaluation'); };
  return <CandidateShell screen="cases" setScreen={setScreen} title="Отправка решения"><div className="mx-auto max-w-[760px] p-5 lg:p-10"><button onClick={() => setScreen('case_details')} className="flex items-center gap-2 text-sm text-white/60"><ArrowLeft size={16}/>Назад к заданию</button><form onSubmit={submit} className="mt-6 rounded-xl border border-white/35 p-7 lg:p-10" style={{ background: COLORS.panel }}><div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10"><GitBranch/></div><h1 className="mt-5 text-3xl font-bold">Отправьте своё решение</h1><p className="mt-3 text-sm text-white/60">{caseItem.title} · решение принимается через GitHub</p><label className="mt-8 block"><span className="mb-2 block text-sm font-semibold">Ссылка на GitHub-репозиторий</span><input value={repo} onChange={event => { setRepo(event.target.value); setError(''); }} placeholder="https://github.com/username/repository" className="h-14 w-full rounded-xl border border-white/30 bg-black/15 px-4 outline-none focus:border-white"/>{error && <small className="mt-2 block text-red-300">{error}</small>}</label><label className="mt-5 block"><span className="mb-2 block text-sm font-semibold">Ссылка на демо <span className="font-normal text-white/45">(необязательно)</span></span><input value={demo} onChange={event => setDemo(event.target.value)} placeholder="https://your-demo.example.com" className="h-14 w-full rounded-xl border border-white/30 bg-black/15 px-4 outline-none focus:border-white"/></label><PrimaryButton disabled={!repo.trim()} className="mt-8 w-full">Запустить проверку <ArrowRight size={16}/></PrimaryButton></form></div></CandidateShell>;
}

function Evaluation({ setScreen, onComplete }) {
  const [completed, setCompleted] = useState(0);
  useEffect(() => { if (completed >= EVALUATION_STEPS.length) return; const timer = setTimeout(() => setCompleted(value => value + 1), 750); return () => clearTimeout(timer); }, [completed]);
  useEffect(() => { if (completed === EVALUATION_STEPS.length) onComplete(); }, [completed, onComplete]);
  return <CandidateShell screen="cases" setScreen={setScreen} title="Автоматическая проверка"><div className="mx-auto max-w-[820px] p-5 lg:p-10"><section className="rounded-xl border border-white/35 p-7 lg:p-10" style={{ background: COLORS.panel }}><div className="flex items-center justify-between"><div><p className="text-xs font-bold uppercase tracking-wider" style={{ color: COLORS.lime }}>Проверка выполняется</p><h1 className="mt-3 text-3xl font-bold">Оцениваем отправленную работу</h1></div><b className="text-3xl" style={{ color: COLORS.lime }}>{Math.round(completed/EVALUATION_STEPS.length*100)}%</b></div><div className="mt-8 h-2 overflow-hidden rounded-full bg-black/25"><div className="h-full rounded-full transition-all duration-500" style={{ width:`${completed/EVALUATION_STEPS.length*100}%`, background: COLORS.lime }}/></div><div className="mt-8 space-y-3">{EVALUATION_STEPS.map((step,index) => { const done=index<completed,active=index===completed; return <div key={step.label} className={join('flex items-center gap-4 rounded-xl border p-4 transition',done?'border-white/30 bg-white/10':active?'border-white/40':'border-white/10 opacity-45')}><div className="grid h-9 w-9 place-items-center rounded-full border border-white/25">{done?<CheckCircle2 size={19} style={{color:COLORS.lime}}/>:<Circle size={15}/>}</div><div><b className="text-sm">{step.label}</b><p className="mt-1 text-xs text-white/50">{step.detail}</p></div></div>; })}</div>{completed===EVALUATION_STEPS.length && <PrimaryButton onClick={() => setScreen('passport')} className="mt-8 w-full">Открыть Skill Passport <ArrowRight size={16}/></PrimaryButton>}</section></div></CandidateShell>;
}

function SkillPassport({ candidate, setScreen, employerView = false }) {
  if(!candidate) return null;
  const content = <div className="mx-auto max-w-[1120px] p-5 lg:p-10"><section className="rounded-xl border border-white/35 p-7" style={{ background: COLORS.panel }}><div className="flex flex-col justify-between gap-6 md:flex-row md:items-center"><div className="flex items-center gap-5"><img src={candidate.avatar} className="h-24 w-24 rounded-full border-2 object-cover" style={{ borderColor: COLORS.lime }}/><div><div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs"><BadgeCheck size={14} style={{ color: COLORS.lime }}/>ПРОВЕРЕНО TMB</div><h1 className="mt-3 text-3xl font-bold">{candidate.name}</h1><p className="mt-1 text-white/60">{candidate.role}</p></div></div><div className="text-left md:text-right"><small className="text-white/50">ОЦЕНКА ВЕРИФИКАЦИИ</small><div className="mt-1 text-5xl font-black" style={{ color: COLORS.lime }}>{candidate.score}</div><span className="text-xs text-white/45">из 100</span></div></div></section><section className="mt-5 rounded-xl border border-white/35 p-7" style={{ background: COLORS.panel }}><div className="flex items-center justify-between"><h2 className="text-2xl font-bold">Разбивка по навыкам</h2><span className="text-sm text-white/50">На основе проверенной работы</span></div><div className="mt-7 grid gap-x-10 gap-y-6 md:grid-cols-2">{candidate.skills.map(skill => <div key={skill.name}><div className="flex justify-between text-sm"><span>{skill.name}</span><b>{skill.score}</b></div><div className="mt-2 h-2 rounded-full bg-black/25"><div className="h-full rounded-full" style={{width:`${skill.score}%`,background:COLORS.lime}}/></div></div>)}</div></section><section className="mt-5 rounded-xl border border-white/35 p-7" style={{ background: COLORS.panel }}><div className="flex items-center justify-between"><h2 className="text-2xl font-bold">Выполненные кейсы</h2><span className="text-sm text-white/50">Выполнено: {candidate.casesCompleted}</span></div><div className="mt-6 space-y-3">{candidate.completedCases.map(item => <div key={item.name} className="grid gap-4 rounded-xl border border-white/20 bg-black/10 p-4 md:grid-cols-[1fr_auto_auto]"><div><b>{item.name}</b><a href={`https://${item.repo}`} target="_blank" rel="noreferrer" className="mt-2 flex items-center gap-2 text-xs text-white/50 hover:text-white"><GitBranch size={13}/>{item.repo}<ExternalLink size={11}/></a></div><div><small className="text-white/45">ОЦЕНКА</small><b className="block text-xl" style={{color:COLORS.lime}}>{item.score}</b></div><div><small className="text-white/45">ДАТА</small><span className="block text-sm">{item.date}</span></div></div>)}</div></section><section className="mt-5 flex flex-col justify-between gap-5 rounded-xl border border-white/35 p-6 sm:flex-row sm:items-center" style={{ background: COLORS.panel }}><div><small className="text-white/45">ВИДИМОСТЬ ДЛЯ РАБОТОДАТЕЛЕЙ</small><div className="mt-2 flex items-center gap-2"><span className="h-2 w-2 rounded-full" style={{background:COLORS.lime}}/><b>{candidate.visible?'Виден работодателям':'Скрытый профиль'}</b></div></div>{employerView?<a href={`mailto:${candidate.email}`} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 font-bold text-white" style={{background:COLORS.purple}}><Mail size={17}/>Связаться с кандидатом</a>:<button onClick={() => navigator.clipboard?.writeText(window.location.href)} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 font-bold text-white" style={{background:COLORS.purple}}><Link2 size={17}/>Поделиться профилем</button>}</section>{employerView&&<section className="mt-5 rounded-xl border border-white/35 p-7" style={{background:COLORS.panel}}><h2 className="text-2xl font-bold">История верификации</h2><div className="mt-6 space-y-4">{candidate.verificationHistory.map((item,index)=><div key={item} className="flex gap-3"><span className="grid h-7 w-7 place-items-center rounded-full text-xs font-bold" style={{background:COLORS.lime,color:COLORS.background}}>{index+1}</span><span className="pt-1 text-sm text-white/70">{item}</span></div>)}</div></section>}</div>;
  if(employerView) return <EmployerShell setScreen={setScreen} title="Профиль проверенного кандидата">{content}</EmployerShell>;
  return <CandidateShell screen="passport" setScreen={setScreen} title="Паспорт навыков">{content}</CandidateShell>;
}

function EmployerShell({ children, setScreen, title }) { return <main className="min-h-screen text-white" style={{background:COLORS.background}}><header className="flex h-24 items-center border-b border-white/30 px-5 lg:px-10"><button onClick={()=>setScreen('landing')}><Logo/></button><h1 className="ml-10 text-xl font-bold">{title}</h1><button onClick={()=>setScreen('directory')} className="ml-auto flex items-center gap-2 text-sm text-white/65"><UsersRound size={17}/>Поиск кандидатов</button></header>{children}</main>; }

function EmployerDirectory({ candidates, setScreen, setSelectedCandidateId }) {
  const [query,setQuery]=useState(''); const [role,setRole]=useState('Все'); const [minScore,setMinScore]=useState(0); const [minCases,setMinCases]=useState(0);
  const filtered=useMemo(()=>candidates.filter(candidate=>(role==='Все'||candidate.role.includes(role))&&candidate.score>=minScore&&candidate.casesCompleted>=minCases&&`${candidate.name} ${candidate.role}`.toLowerCase().includes(query.toLowerCase())),[candidates,query,role,minScore,minCases]);
  const view=id=>{setSelectedCandidateId(id);setScreen('employer_profile');};
  return <EmployerShell setScreen={setScreen} title="Проверенные специалисты"><div className="mx-auto max-w-[1250px] px-5 py-12 lg:px-10"><h2 className="text-4xl font-bold">Найдите проверенных junior-специалистов.</h2><p className="mt-4 text-sm text-white/60">Фильтруйте кандидатов по роли, оценке верификации и выполненным практическим кейсам.</p><div className="mt-8 grid gap-3 rounded-xl border border-white/30 p-4 lg:grid-cols-[1.5fr_1fr_1fr_1fr]" style={{background:COLORS.panel}}><label className="flex h-12 items-center rounded-xl border border-white/25 bg-black/15 px-4"><Search size={17} className="text-white/45"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Поиск по имени или роли" className="h-full flex-1 bg-transparent px-3 text-sm outline-none"/></label><select value={role} onChange={e=>setRole(e.target.value)} className="rounded-xl border border-white/25 bg-[#31433c] px-4 text-sm"><option>Все</option><option>Backend</option><option>Frontend</option><option value="данных">Данные</option></select><select value={minScore} onChange={e=>setMinScore(Number(e.target.value))} className="rounded-xl border border-white/25 bg-[#31433c] px-4 text-sm"><option value="0">Любая оценка</option><option value="80">Оценка 80+</option><option value="90">Оценка 90+</option></select><select value={minCases} onChange={e=>setMinCases(Number(e.target.value))} className="rounded-xl border border-white/25 bg-[#31433c] px-4 text-sm"><option value="0">Любое число кейсов</option><option value="1">Выполнен 1+</option><option value="2">Выполнено 2+</option></select></div><div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">{filtered.map(candidate=><article key={candidate.id} className="rounded-xl border border-white/35 p-6" style={{background:COLORS.panel}}><div className="flex items-center gap-4"><img src={candidate.avatar} className="h-16 w-16 rounded-full object-cover"/><div><h3 className="text-xl font-bold">{candidate.name}</h3><p className="mt-1 text-sm text-white/60">{candidate.role}</p></div></div><div className="mt-6 grid grid-cols-2 border-y border-white/20 py-4"><div><small className="text-white/45">ОЦЕНКА ВЕРИФИКАЦИИ</small><b className="mt-1 block text-2xl" style={{color:COLORS.lime}}>{candidate.score}</b></div><div><small className="text-white/45">ВЫПОЛНЕНО КЕЙСОВ</small><b className="mt-1 block text-2xl">{candidate.casesCompleted}</b></div></div><PrimaryButton onClick={()=>view(candidate.id)} className="mt-5 w-full min-h-11 text-xs">Открыть профиль <ArrowRight size={15}/></PrimaryButton></article>)}{filtered.length===0&&<div className="col-span-full rounded-xl border border-dashed border-white/30 p-16 text-center text-white/50">По заданным фильтрам кандидаты не найдены.</div>}</div></div></EmployerShell>;
}

export default function App() {
  const [screen,setScreenState]=useState('landing');
  const [currentUser,setCurrentUser]=useState({name:'Текущий пользователь',email:'candidate@example.com',github:'github.com/candidate',specialization:'Backend',role:'Junior Backend-специалист',score:0,casesCompleted:0});
  const [candidates,setCandidates]=useState(INITIAL_CANDIDATES);
  const [selectedCaseId,setSelectedCaseId]=useState(CASES[0].id);
  const [submission,setSubmission]=useState(null);
  const [selectedCandidateId,setSelectedCandidateId]=useState(INITIAL_CANDIDATES[0].id);
  const [evaluationSaved,setEvaluationSaved]=useState(false);
  const selectedCase=CASES.find(item=>item.id===selectedCaseId)||CASES[0];
  const selectedCandidate=candidates.find(item=>item.id===selectedCandidateId)||candidates[0];
  const setScreen=(next,id)=>{if(id)setSelectedCaseId(id);if(next==='evaluation')setEvaluationSaved(false);setScreenState(next);};
  const saveEvaluation=()=>{if(evaluationSaved)return;setEvaluationSaved(true);const profile={id:`session-${Date.now()}`,name:currentUser.name,role:currentUser.role,email:currentUser.email,github:currentUser.github,score:88,casesCompleted:1,visible:true,avatar:'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=240&q=85',skills:[{name:selectedCase.skills[0],score:89},{name:selectedCase.skills[1],score:86},{name:selectedCase.skills[2],score:82},{name:'Git',score:90},{name:'Тестирование',score:84}],completedCases:[{name:selectedCase.title,score:88,date:'22 июня 2026',repo:submission.repo.replace(/^https?:\/\//,'')}],verificationHistory:['Владение GitHub-репозиторием подтверждено',`Выполнено автоматических проверок: ${selectedCase.tests||14}`,'Архитектура кода проверена','Оценка навыков сформирована']};setCandidates(previous=>[profile,...previous]);setSelectedCandidateId(profile.id);setCurrentUser(previous=>({...previous,score:88,casesCompleted:1}));};
  useEffect(()=>window.scrollTo(0,0),[screen]);
  if(screen==='landing')return <Landing setScreen={setScreen}/>;
  if(screen==='registration')return <Registration setScreen={setScreen} setCurrentUser={setCurrentUser}/>;
  if(screen==='dashboard')return <Dashboard user={currentUser} candidates={candidates} setScreen={setScreen}/>;
  if(screen==='cases')return <CaseCatalog setScreen={setScreen}/>;
  if(screen==='case_details')return <CaseDetails caseItem={selectedCase} setScreen={setScreen}/>;
  if(screen==='submit')return <SubmitSolution caseItem={selectedCase} setScreen={setScreen} setSubmission={setSubmission}/>;
  if(screen==='evaluation')return <Evaluation setScreen={setScreen} onComplete={saveEvaluation}/>;
  if(screen==='passport')return <SkillPassport candidate={selectedCandidate} setScreen={setScreen}/>;
  if(screen==='directory')return <EmployerDirectory candidates={candidates} setScreen={setScreen} setSelectedCandidateId={setSelectedCandidateId}/>;
  if(screen==='employer_profile')return <SkillPassport employerView candidate={selectedCandidate} setScreen={setScreen}/>;
  return <Landing setScreen={setScreen}/>;
}
