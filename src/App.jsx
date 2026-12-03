import React, { useEffect, useMemo, useState } from 'react';
import { Award, BookOpen, ChevronRight, Flame, GraduationCap, Home, Layers3, Lock, LogOut, Plus, Settings, Target, Trash2, Trophy, X } from 'lucide-react';

const SUBJECTS = {
  10: [
    ['English', '✍️', '#8b5cf6'], ['Mathematics', '➗', '#22c55e'], ['Biology', '🧬', '#10b981'],
    ['Chemistry', '🧪', '#06b6d4'], ['Physics', '⚡', '#3b82f6'], ['History', '🏛️', '#f97316'],
    ['Geography', '🌍', '#84cc16'], ['Computer Science', '💻', '#6366f1'], ['Spanish', '🇪🇸', '#ec4899'],
  ],
  11: [
    ['English', '✍️', '#8b5cf6'], ['Mathematics', '➗', '#22c55e'], ['Biology', '🧬', '#10b981'],
    ['Chemistry', '🧪', '#06b6d4'], ['Physics', '⚡', '#3b82f6'], ['History', '🏛️', '#f97316'],
    ['Geography', '🌍', '#84cc16'], ['Computer Science', '💻', '#6366f1'], ['Spanish', '🇪🇸', '#ec4899'],
  ]
};

const LESSONS = {
  Mathematics: [
    { title: 'Index Laws', text: 'When multiplying powers with the same base, add the indices: aᵐ × aⁿ = aᵐ⁺ⁿ. When dividing, subtract them: aᵐ ÷ aⁿ = aᵐ⁻ⁿ.', example: 'Example: x³ × x² = x⁵', quiz: ['What is x³ × x²?', ['x⁵', 'x⁶', '2x⁵'], 0] },
    { title: 'Linear Equations', text: 'Keep the equation balanced. Perform the same operation to both sides until the unknown is isolated.', example: '3x + 2 = 11 → 3x = 9 → x = 3', quiz: ['Solve 2x + 4 = 14', ['x = 5', 'x = 9', 'x = 10'], 0] },
    { title: 'Ratios', text: 'A ratio compares quantities. Divide by the highest common factor to simplify.', example: '12:18 simplifies to 2:3', quiz: ['Simplify 10:15', ['2:3', '5:10', '1:5'], 0] }
  ],
  English: [
    { title: 'Language Methods', text: 'Use a writer’s techniques—such as imagery, metaphor and sentence length—to explain meaning and create a precise analysis.', example: '“The storm clawed at the windows” uses personification.', quiz: ['Personification gives human qualities to…', ['non-human things', 'only people', 'numbers'], 0] },
    { title: 'Form and Structure', text: 'Structure is the way a text is organised. Look for openings, shifts, repeated motifs and endings.', example: 'A sudden short sentence can create tension.', quiz: ['Which choice may create tension?', ['A sudden short sentence', 'A long list of adjectives', 'A repeated title'], 0] },
  ],
  Biology: [
    { title: 'Cells', text: 'Animal and plant cells contain a nucleus, cytoplasm and cell membrane. Plant cells also contain a vacuole, chloroplasts and a cell wall.', example: 'The nucleus contains genetic information.', quiz: ['Which structure controls cell activities?', ['Nucleus', 'Cytoplasm', 'Cell wall'], 0] },
    { title: 'Photosynthesis', text: 'Plants use light energy to make glucose from carbon dioxide and water. Oxygen is a by-product.', example: 'carbon dioxide + water → glucose + oxygen', quiz: ['Which gas is used in photosynthesis?', ['Carbon dioxide', 'Nitrogen', 'Hydrogen'], 0] }
  ],
  Chemistry: [{ title: 'Atoms and Elements', text: 'An element contains only one type of atom. Compounds contain atoms of different elements chemically bonded together.', example: 'O₂ is an element; H₂O is a compound.', quiz: ['Water is a…', ['Compound', 'Mixture', 'Element'], 0] }],
  Physics: [{ title: 'Speed', text: 'Speed is the distance travelled per unit time. Average speed = total distance ÷ total time.', example: '100 m in 20 s = 5 m/s', quiz: ['What is 150 m in 30 s?', ['5 m/s', '50 m/s', '150 m/s'], 0] }],
  History: [{ title: 'Source Analysis', text: 'When studying a source, consider provenance, purpose and context. Distinguish value from limitation.', example: 'A diary can reveal personal experience but may be biased.', quiz: ['Provenance means…', ['Origin and circumstances', 'The colour of a source', 'The number of pages'], 0] }],
  Geography: [{ title: 'Plate Boundaries', text: 'At destructive boundaries plates collide. At constructive boundaries they move apart. Conservative boundaries slide past each other.', example: 'Earthquakes commonly occur at plate boundaries.', quiz: ['At which boundary do plates move apart?', ['Constructive', 'Destructive', 'Conservative'], 0] }],
  'Computer Science': [{ title: 'Algorithms', text: 'An algorithm is a precise sequence of instructions used to solve a problem or complete a task.', example: 'A linear search checks items one at a time.', quiz: ['A linear search checks items…', ['one at a time', 'only in the middle', 'after sorting twice'], 0] }],
  Spanish: [{ title: 'Present Tense', text: 'Regular -ar verbs use endings: o, as, a, amos, áis, an. Hablar means “to speak”.', example: 'Yo hablo = I speak', quiz: ['“I speak” in Spanish?', ['Hablo', 'Habloes', 'Hablamos'], 0] }]
};

function load(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } }

export default function App() {
  const [user, setUser] = useState(() => load('markwise-user', null));
  const [page, setPage] = useState('learn');
  const [year, setYear] = useState(() => load('markwise-year', null));
  const [selected, setSelected] = useState(null);
  const [lessonIndex, setLessonIndex] = useState(0);
  const [answer, setAnswer] = useState(null);
  const [sets, setSets] = useState(() => load('markwise-sets', []));
  const [xp, setXp] = useState(() => load('markwise-xp', 0));

  useEffect(() => { localStorage.setItem('markwise-user', JSON.stringify(user)); }, [user]);
  useEffect(() => { localStorage.setItem('markwise-year', JSON.stringify(year)); }, [year]);
  useEffect(() => { localStorage.setItem('markwise-sets', JSON.stringify(sets)); }, [sets]);
  useEffect(() => { localStorage.setItem('markwise-xp', JSON.stringify(xp)); }, [xp]);

  if (!user) return <Login onLogin={setUser} />;
  if (!year) return <YearSelect name={user.name} onSelect={setYear} />;

  const lessonList = selected ? (LESSONS[selected] || []) : [];
  const lesson = lessonList[lessonIndex];

  function openSubject(name) { setSelected(name); setLessonIndex(0); setAnswer(null); setPage('lesson'); }

  function completeLesson() {
    setXp(x => x + 20);
    setAnswer(null);
    if (lessonIndex < lessonList.length - 1) setLessonIndex(i => i + 1);
    else { setSelected(null); setPage('learn'); }
  }

  return <div className="app-shell">
    <aside className="sidebar">
      <button className="brand" onClick={() => { setPage('learn'); setSelected(null); }}><span>m</span><b>markwise</b></button>
      <nav>
        <button className={page === 'learn' ? 'active' : ''} onClick={() => setPage('learn')}><Home /> Learn</button>
        <button className={page === 'sets' ? 'active' : ''} onClick={() => setPage('sets')}><Layers3 /> Study sets</button>
        <button className={page === 'progress' ? 'active' : ''} onClick={() => setPage('progress')}><Trophy /> Progress</button>
      </nav>
      <div className="profile">
        <div className="avatar">{user.name[0]?.toUpperCase()}</div>
        <div><b>{user.name}</b><small>Year {year}</small></div>
        <button title="Log out" onClick={() => setUser(null)}><LogOut /></button>
      </div>
    </aside>

    <main>
      <header className="topbar">
        <div><small>YEAR {year}</small><h1>{page === 'lesson' ? selected : page === 'sets' ? 'My study sets' : page === 'progress' ? 'My progress' : 'Good evening, ' + user.name.split(' ')[0]}</h1></div>
        <div className="stats"><div className="flame"><Flame /> 7</div><div className="xp"><Zap /> {xp} XP</div></div>
      </header>

      {page === 'learn' && <Learn year={year} onOpen={openSubject} />}
      {page === 'lesson' && lesson && <Lesson lesson={lesson} index={lessonIndex} total={lessonList.length} answer={answer} setAnswer={setAnswer} onComplete={completeLesson} />}
      {page === 'sets' && <Sets sets={sets} setSets={setSets} />}
      {page === 'progress' && <Progress xp={xp} year={year} />}
    </main>
  </div>;
}

function Login({ onLogin }) {
  const [name, setName] = useState(''); const [email, setEmail] = useState('');
  function submit(e) { e.prevent.preventDefault(); if (name.trim() && email.includes('@')) onLogin({ name: name.trim(), email }); }
  return <div className="login-page">
    <div className="login-brand"><span>m</span><b>markwise</b></div>
    <div className="login-card">
      <div className="login-art"><div className="orb orb-one"/><div className="orb orb-two"/><div className="book">✦<b>M</b></div></div>
      <form onSubmit={submit}><small>WELCOME TO MARKWISE</small><h1>Start learning today</h1><p>Pick your year and build your confidence one lesson at a time.</p>
        <label>Student name<input value={name} onChange={e => setName(e.target.value)} placeholder="What should we call you?" required /></label>
        <label>Email address<input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" required /></label>
        <button className="primary" type="submit">Continue <ChevronRight /></button>
        <p className="safe"><Lock /> Your details stay private on this device.</p>
      </form>
    </div>
  </div>;
}

function YearSelect({ name, onSelect }) {
  return <div className="year-page"><div className="login-brand"><span>m</span><b>markwise</b></div><div className="year-card"><small>QUICK SETUP</small><h1>Which year are you in, {name}?</h1><p>We’ll tailor your subjects and lessons to your year.</p><div className="year-options">
    {[10,11].map(y => <button key={y} onClick={() => onSelect(y)}><div><GraduationCap /></div><strong>Year {y}</strong><span>{y === 10 ? 'Build strong foundations' : 'Revise and get exam ready'}</span><ChevronRight /></button>)}
  </div></div></div>;
}

function Learn({ year, onOpen }) {
  return <section className="learn"><div className="continue-card"><div><span>DAILY GOAL</span><h2>Keep your streak alive</h2><p>Complete one lesson today to reach your goal.</p></div><div className="progress-ring"><svg viewBox="0 0 90 90"><circle cx="45" cy="45" r="38"/><circle className="fill" cx="45" cy="45" r="38"/></svg><div><b>2</b><small>of 3</small></div></div></div>
    <div className="section-title"><div><small>YOUR PATH</small><h2>Year {year} subjects</h2></div><button>All subjects <ChevronRight /></button></div>
    <div className="subject-grid">{SUBJECTS[year].map(([name, icon, color]) => <button className="subject-card" key={name} onClick={() => onOpen(name)}><div className="subject-icon" style={{ background: color }}>{icon}</div><div><h3>{name}</h3><p>{LESSONS[name]?.length || 1} detailed lessons</p></div><div className="mini-progress"><span style={{ width: '38%', background: color }}/></div></button>)}</div>
  </section>;
}

function Lesson({ lesson, index, total, answer, setAnswer, onComplete }) {
  const [q, options, correct] = lesson.quiz;
  return <section className="lesson-page"><div className="lesson-progress"><span style={{ width: `${((index + 1) / total) * 100}%` }}/></div><div className="lesson-card"><div className="lesson-number">LESSON {index + 1} OF {total}</div><h1>{lesson.title}</h1><p className="explanation">{lesson.text}</p><div className="example"><BookOpen /><div><small>TRY THIS</small><b>{lesson.example}</b></div></div><div className="quick-check"><small>QUICK CHECK</small><h3>{q}</h3><div className="answers">{options.map((option, i) => <button key={option} className={answer === i ? (i === correct ? 'correct' : 'wrong') : ''} onClick={() => setAnswer(i)}>{option}</button>)}</div></div><button className="primary lesson-next" disabled={answer === null} onClick={onComplete}>{index === total - 1 ? 'Finish lesson' : 'Continue'} <ChevronRight /></button></div></section>;
}

function Sets({ sets, setSets }) {
  const [open, setOpen] = useState(false); const [title, setTitle] = useState('');
  function add(e) { e.preventDefault(); if (!title.trim()) return; setSets(s => [...s, { id: Date.now(), title: title.trim(), cards: 0 }]); setTitle(''); setOpen(false); }
  return <section className="sets-page"><div className="sets-head"><div><small>STUDY YOUR WAY</small><h2>Create a flashcard set</h2></div><button className="primary" onClick={() => setOpen(true)}><Plus /> New set</button></div>{open && <form className="set-modal" onSubmit={add}><button type="button" onClick={() => setOpen(false)}><X /></button><h3>Name your set</h3><input autoFocus value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Biology key terms"/><button className="primary" type="submit">Create set</button></form>}<div className="set-grid">{sets.map(set => <article key={set.id}><div className="set-icon"><Layers3 /></div><div><h3>{set.title}</h3><p>{set.cards} cards</p></div><button title="Delete set" onClick={() => setSets(s => s.filter(x => x.id !== set.id))}><Trash2 /></button></article>)}</div>{sets.length === 0 && <div className="empty"><div><Layers3 /></div><h3>No study sets yet</h3><p>Create a set for vocabulary, formulas or key facts.</p></div>}</section>;
}

function Progress({ xp, year }) {
  return <section className="progress-page"><div className="progress-hero"><div><small>YOUR JOURNEY</small><h2>Year {year} progress</h2><p>You’re building consistent study habits.</p></div><div className="big-xp"><Award /><strong>{xp}</strong><span>total XP</span></div></div><div className="progress-stats"><article><Flame /><strong>7 days</strong><span>Current streak</span></article><article><Target /><strong>14</strong><span>Lessons started</span></article><article><Trophy /><strong>4</strong><span>Milestones earned</span></article></div></section>;
}

function Zap() { return <span className="zap">◆</span>; }
