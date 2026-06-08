import { useEffect, useState } from 'react'
import './App.css'

const grades = ['כיתות א׳-ג׳', 'כיתות ד׳-ו׳', 'כיתות ז׳-ט׳', 'כיתות י׳-י״ב']

const populations = [
  'חינוך כללי',
  'ADHD',
  'SLD',
  'ASD',
  'קשיים רגשיים-התנהגותיים',
  'מחוננים',
  'כיתה מכילה',
  'לומדי עברית / רב-לשוניים',
  'כיתה הטרוגנית בתפקוד',
]

const subjects = [
  'מדעים',
  'מתמטיקה',
  'שפה',
  'היסטוריה',
  'גאוגרפיה',
  'ספרות',
  'ביולוגיה',
  'פיזיקה',
  'כימיה',
  'לימודי חברה',
  'SEL',
]

const durations = ['30 דקות', '45 דקות', '60 דקות', '90 דקות', 'שיעור כפול']

const teachingStrategies = [
  'למידה חווייתית לפי קולב',
  'למידת חקר',
  'PBL',
  'הוראה ישירה',
  'גיימיפיקציה',
  'UDL',
  'למידה שיתופית',
  'חניכה קוגניטיבית',
  'למידה מבוססת דיון',
  'כיתה הפוכה',
]

const energyOptions = [
  {
    key: 'calm',
    title: 'שיעור רגוע',
    description: 'קצב יציב, שיח מדוד, מעט גירויים.',
  },
  {
    key: 'movement',
    title: 'מבוסס תנועה',
    description: 'הפעלות קצרות, מעברים, מעורבות גופנית.',
  },
  {
    key: 'discussion',
    title: 'עשיר בדיון',
    description: 'שיח כיתתי, שאלות פתוחות והקשבה הדדית.',
  },
  {
    key: 'handsOn',
    title: 'מעשי והתנסותי',
    description: 'למידה דרך עשייה, חקר ותוצרים מוחשיים.',
  },
  {
    key: 'reflective',
    title: 'רפלקטיבי',
    description: 'חשיבה שקטה, עיבוד אישי והסקת מסקנות.',
  },
]

const assessmentOptions = [
  'כרטיס יציאה',
  'תצפית',
  'דף עבודה',
  'דיון',
  'תוצר אותנטי',
  'הערכת עמיתים',
  'הערכה עצמית',
  'בוחן',
  'מצגת',
]

const outputLanguages = ['עברית מקצועית', 'English']

const initialForm = {
  objective: '',
  notes: '',
  grade: '',
  populations: [],
  additionalPopulation: '',
  subject: '',
  otherSubject: '',
  duration: '',
  otherDuration: '',
  strategy: '',
  otherStrategy: '',
  energy: '',
  assessment: '',
  otherAssessment: '',
  constraints: '',
  outputLanguage: 'עברית מקצועית',
}

const steps = [
  { id: 0, title: 'פתיחה', subtitle: 'כניסה קצרה לאשף התכנון' },
  { id: 1, title: 'מטרות', subtitle: 'מה התלמידים אמורים להבין או לבצע' },
  { id: 2, title: 'הקשר כיתתי', subtitle: 'שכבה, אוכלוסייה ומשך שיעור' },
  { id: 3, title: 'תחום הדעת', subtitle: 'מקצוע הלימוד והמסגרת הפדגוגית' },
  { id: 4, title: 'אופי ההוראה', subtitle: 'אסטרטגיית הוראה ואנרגיית הכיתה' },
  { id: 5, title: 'הערכה', subtitle: 'איך תדעו שהלמידה קרתה' },
  { id: 6, title: 'שיקולים מיוחדים', subtitle: 'מגבלות, שונות וניואנסים חשובים' },
  { id: 7, title: 'שפה ותוצר', subtitle: 'שפת הפלט והפקת התוצרים' },
]

function toggleValue(list, value) {
  return list.includes(value)
    ? list.filter((item) => item !== value)
    : [...list, value]
}

function formatList(values, fallback = 'לא צוין') {
  return values.length ? values.join(', ') : fallback
}

function buildPrompt(form) {
  const subjectLabel = form.subject === 'אחר' ? form.otherSubject : form.subject
  const durationLabel = form.duration === 'אחר' ? form.otherDuration : form.duration
  const strategyLabel = form.strategy === 'אחר' ? form.otherStrategy : form.strategy
  const assessmentLabel =
    form.assessment === 'אחר' ? form.otherAssessment : form.assessment

  const languageInstruction =
    form.outputLanguage === 'English'
      ? 'Write the full response in polished professional English.'
      : 'כתוב את כל המענה בעברית מקצועית, מדויקת וברורה למורה.'

  return `פעל כמומחה לפדגוגיה, תכנון הוראה ודיפרנציאציה.

הקשר השיעור:
- שכבת גיל: ${form.grade || 'לא צוין'}
- מקצוע: ${subjectLabel || 'לא צוין'}
- אוכלוסיית יעד: ${formatList(form.populations)}
- אוכלוסיות נוספות: ${form.additionalPopulation || 'אין'}
- משך השיעור: ${durationLabel || 'לא צוין'}
- מסגרת פדגוגית: ${strategyLabel || 'לא צוין'}
- אופי אנרגטי של השיעור: ${form.energy || 'לא צוין'}
- סוג הערכה: ${assessmentLabel || 'לא צוין'}

מטרת השיעור:
${form.objective || 'לא הוזנה מטרה'}

הערות ותוספות:
${form.notes || 'אין הערות נוספות'}

מגבלות ושיקולים:
${form.constraints || 'לא צוינו מגבלות'}

הנחיות לפלט:
1. בנה הצעה פדגוגית קוהרנטית ומדורגת.
2. התאם את ההוראה לאוכלוסייה שנבחרה והפחת עומס קוגניטיבי היכן שנדרש.
3. שלב דיפרנציאציה, אסטרטגיות מעורבות וניהול מעברים.
4. ציין תפיסות שגויות צפויות, קשיי למידה אפשריים וסיכוני יישום.
5. שמור על שפה מותאמת גיל ועל יישומיות כיתתית גבוהה.
6. כלול מבנה ברור של פתיחה, גוף, סיכום והערכה.
7. הוסף רעיונות לחיזוק מעורבות ולתוכנית גיבוי קצרה.
8. נסח את המענה כך שיהיה מוכן ליישום בכיתה.

${languageInstruction}`
}

function buildSuggestions(form) {
  const suggestions = [
    'פתחו את השיעור במשימת התנעה קצרה כדי לייצר מיקוד וביטחון כבר בדקות הראשונות.',
    'שלבו עצירת ביניים אחת לפחות לבדיקת הבנה לפני המעבר למשימה המרכזית.',
  ]

  if (form.populations.includes('ADHD')) {
    suggestions.push('חלקו את המשימות ליחידות קצרות עם הוראות תמציתיות ועוגנים חזותיים.')
  }

  if (form.populations.includes('ASD')) {
    suggestions.push('הבהירו מראש את רצף השיעור והמעברים כדי להפחית חוסר ודאות.')
  }

  if (form.populations.includes('לומדי עברית / רב-לשוניים')) {
    suggestions.push('הוסיפו תמיכות שפה כמו אוצר מילים מקדים, מודלים קצרים ודוגמאות מוחשיות.')
  }

  if (form.energy === 'מבוסס תנועה') {
    suggestions.push('הכינו תחנות קצרות או מעבר פיזי מובנה כדי לשמור על אנרגיה בלי לפגוע בשליטה הכיתתית.')
  }

  if (form.energy === 'רפלקטיבי') {
    suggestions.push('שלבו כתיבה אישית קצרה או שאלת רפלקציה כדי להעמיק עיבוד והעברה.')
  }

  if (form.strategy === 'UDL') {
    suggestions.push('הציעו יותר מדרך אחת לייצוג התוכן ויותר מדרך אחת להבעת ההבנה.')
  }

  if (form.strategy === 'למידת חקר') {
    suggestions.push('נסחו שאלת חקר ממוקדת אחת כדי למנוע פיזור ולשמור על מטרה ברורה.')
  }

  return suggestions
}

function buildRisks(form) {
  const risks = []

  if (form.objective.trim().length < 25) {
    risks.push('מטרת השיעור עדיין כללית יחסית ועלולה להוביל לפעילויות שאינן ממוקדות דיין.')
  }

  if (form.populations.length > 3) {
    risks.push('ריבוי מאפייני אוכלוסייה עשוי לדרוש פישוט נוסף כדי לא להעמיס על מהלך השיעור.')
  }

  if (form.constraints.toLowerCase().includes('ללא מקרן') || form.constraints.includes('בלי מקרן')) {
    risks.push('אם אין מקרן, כדאי לוודא שכל רכיב חזותי מקבל חלופה מודפסת או לוחית.')
  }

  if (form.duration === '30 דקות' && form.energy === 'עשיר בדיון') {
    risks.push('דיון עשיר בזמן קצר עלול לפגוע בסגירה ובהערכה אם לא מגדירים מסגרת זמן הדוקה.')
  }

  if (form.duration === '30 דקות' && form.strategy === 'PBL') {
    risks.push('למידת PBL ב-30 דקות עלולה להיות שאפתנית מדי ללא צמצום משמעותי של היקף המשימה.')
  }

  if (!form.constraints.trim()) {
    risks.push('לא הוזנו מגבלות כיתה, ולכן ייתכן שהפלט לא יתייחס לחסמים תפעוליים חשובים.')
  }

  if (!risks.length) {
    risks.push('לא זוהו סיכונים בולטים, אך עדיין כדאי לבדוק התאמת זמנים, מעברים והטרוגניות לפני השיעור.')
  }

  return risks
}

function buildChecklist(form) {
  const checklist = [
    'לוודא שמטרת השיעור מנוסחת במשפט אחד ברור וניתן לצפייה.',
    'להכין שאלת פתיחה או משימת חימום התואמת את רמת הכיתה.',
    'להחליט מראש איך תיבדק ההבנה באמצע השיעור ובסיומו.',
  ]

  if (form.assessment) {
    checklist.push(`להכין מראש את אמצעי ההערכה: ${form.assessment === 'אחר' ? form.otherAssessment : form.assessment}.`)
  }

  if (form.populations.length) {
    checklist.push('להכין התאמות נקודתיות עבור תלמידים שזקוקים להנגשה, קצב שונה או תמיכה נוספת.')
  }

  if (form.constraints.trim()) {
    checklist.push('לוודא שהחומרים והמבנה הלוגיסטי אכן תואמים את המגבלות שצוינו.')
  }

  checklist.push('להחזיק פעילות גיבוי קצרה למקרה של סיום מוקדם או שינוי בקצב הכיתה.')
  return checklist
}

function App() {
  const [step, setStep] = useState(0)
  const [form, setForm] = useState(initialForm)
  const [generated, setGenerated] = useState(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    document.documentElement.lang = 'he'
    document.documentElement.dir = 'rtl'
  }, [])

  useEffect(() => {
    if (!copied) {
      return undefined
    }

    const timeout = window.setTimeout(() => setCopied(false), 2200)
    return () => window.clearTimeout(timeout)
  }, [copied])

  const isLastStep = step === steps.length - 1
  const canGoNext =
    step === 0 ||
    (step === 1 && form.objective.trim()) ||
    (step === 2 && form.grade && form.duration) ||
    (step === 3 && form.subject && form.strategy) ||
    (step === 4 && form.energy) ||
    (step === 5 && form.assessment) ||
    (step === 6 && true) ||
    (step === 7 && form.outputLanguage)

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  function handleGenerate() {
    setGenerated({
      prompt: buildPrompt(form),
      suggestions: buildSuggestions(form),
      risks: buildRisks(form),
      checklist: buildChecklist(form),
    })
  }

  async function handleCopy() {
    if (!generated) {
      return
    }

    const content = [
      'פרומפט מותאם',
      generated.prompt,
      '',
      'המלצות פדגוגיות',
      ...generated.suggestions.map((item) => `- ${item}`),
      '',
      'סיכונים פדגוגיים',
      ...generated.risks.map((item) => `- ${item}`),
      '',
      'צ׳ק ליסט לפני השיעור',
      ...generated.checklist.map((item) => `- ${item}`),
    ].join('\n')

    await navigator.clipboard.writeText(content)
    setCopied(true)
  }

  function goNext() {
    if (!canGoNext || isLastStep) {
      return
    }

    setStep((current) => current + 1)
  }

  function goBack() {
    setStep((current) => Math.max(0, current - 1))
  }

  return (
    <main className="app-shell">
      <section className="hero-panel">
        <div className="hero-copy">
          <span className="eyebrow">סוקרטס | אורקסטרטור פדגוגי</span>
          <h1>מתכננים שיעור חכם, צעד אחר צעד.</h1>
          <p>
            אשף תכנון פשוט בעברית שמתרגם החלטות פדגוגיות לפרומפט איכותי,
            המלצות הוראה, זיהוי סיכונים וצ׳ק ליסט מוכן לעבודה.
          </p>
        </div>
        <div className="hero-stats">
          <div className="stat-card">
            <strong>100%</strong>
            <span>RTL מלא</span>
          </div>
          <div className="stat-card">
            <strong>ללא API</strong>
            <span>Frontend סטטי בלבד</span>
          </div>
          <div className="stat-card">
            <strong>אשף חזותי</strong>
            <span>כרטיסים גדולים וזרימה פשוטה</span>
          </div>
        </div>
      </section>

      <section className="wizard-layout">
        <aside className="progress-panel">
          <div className="progress-header">
            <p>התקדמות</p>
            <strong>
              שלב {step + 1} מתוך {steps.length}
            </strong>
          </div>
          <div className="progress-bar" aria-hidden="true">
            <span style={{ width: `${((step + 1) / steps.length) * 100}%` }} />
          </div>
          <ol className="step-list">
            {steps.map((item, index) => (
              <li
                key={item.id}
                className={[
                  'step-chip',
                  index === step ? 'is-active' : '',
                  index < step ? 'is-complete' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                <span>{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <strong>{item.title}</strong>
                  <small>{item.subtitle}</small>
                </div>
              </li>
            ))}
          </ol>
        </aside>

        <section className="wizard-panel">
          <header className="panel-header">
            <div>
              <p className="panel-kicker">{steps[step].title}</p>
              <h2>{steps[step].subtitle}</h2>
            </div>
            {step > 0 && (
              <button type="button" className="ghost-button" onClick={goBack}>
                חזרה
              </button>
            )}
          </header>

          {step === 0 && (
            <div className="welcome-card">
              <div>
                <h3>ברוכים הבאים לסוקרטס</h3>
                <p>
                  נתקדם יחד דרך כמה בחירות קצרות. בסיום תקבלו פרומפט מוכן
                  להדבקה ב-ChatGPT, Claude או Gemini, יחד עם המלצות פדגוגיות
                  פרקטיות.
                </p>
              </div>
              <button type="button" className="primary-button" onClick={goNext}>
                בואו נתחיל
              </button>
            </div>
          )}

          {step === 1 && (
            <div className="stack">
              <label className="input-block">
                <span>מה חשוב שהתלמידים יבינו או יצליחו לבצע בסוף השיעור?</span>
                <textarea
                  value={form.objective}
                  onChange={(event) => updateField('objective', event.target.value)}
                  placeholder="לדוגמה: התלמידים יסבירו את מחזור המים ויזהו את שלביו בדוגמה מחיי היומיום."
                />
              </label>
              <label className="input-block">
                <span>הערות נוספות למטרה</span>
                <textarea
                  value={form.notes}
                  onChange={(event) => updateField('notes', event.target.value)}
                  placeholder="תוכן רגיש, חיבור לנושא שנלמד בעבר, יעד חברתי-רגשי, ועוד."
                />
              </label>
            </div>
          )}

          {step === 2 && (
            <div className="stack">
              <div className="field-group">
                <h3>שכבת גיל</h3>
                <div className="card-grid two-columns">
                  {grades.map((item) => (
                    <button
                      key={item}
                      type="button"
                      className={`choice-card ${form.grade === item ? 'selected' : ''}`}
                      onClick={() => updateField('grade', item)}
                    >
                      <strong>{item}</strong>
                    </button>
                  ))}
                </div>
              </div>

              <div className="field-group">
                <h3>אוכלוסיית תלמידים</h3>
                <div className="card-grid">
                  {populations.map((item) => (
                    <button
                      key={item}
                      type="button"
                      className={`choice-card ${form.populations.includes(item) ? 'selected' : ''}`}
                      onClick={() =>
                        updateField('populations', toggleValue(form.populations, item))
                      }
                    >
                      <strong>{item}</strong>
                    </button>
                  ))}
                </div>
                <label className="input-block compact">
                  <span>אוכלוסייה נוספת</span>
                  <input
                    value={form.additionalPopulation}
                    onChange={(event) =>
                      updateField('additionalPopulation', event.target.value)
                    }
                    placeholder="אם צריך, הוסיפו מאפיין נוסף."
                  />
                </label>
              </div>

              <div className="field-group">
                <h3>משך שיעור</h3>
                <div className="card-grid two-columns">
                  {[...durations, 'אחר'].map((item) => (
                    <button
                      key={item}
                      type="button"
                      className={`choice-card ${form.duration === item ? 'selected' : ''}`}
                      onClick={() => updateField('duration', item)}
                    >
                      <strong>{item}</strong>
                    </button>
                  ))}
                </div>
                {form.duration === 'אחר' && (
                  <label className="input-block compact">
                    <span>משך מותאם אישית</span>
                    <input
                      value={form.otherDuration}
                      onChange={(event) => updateField('otherDuration', event.target.value)}
                      placeholder="לדוגמה: 75 דקות"
                    />
                  </label>
                )}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="stack">
              <div className="field-group">
                <h3>תחום דעת</h3>
                <div className="card-grid three-columns">
                  {[...subjects, 'אחר'].map((item) => (
                    <button
                      key={item}
                      type="button"
                      className={`choice-card ${form.subject === item ? 'selected' : ''}`}
                      onClick={() => updateField('subject', item)}
                    >
                      <strong>{item}</strong>
                    </button>
                  ))}
                </div>
                {form.subject === 'אחר' && (
                  <label className="input-block compact">
                    <span>מקצוע אחר</span>
                    <input
                      value={form.otherSubject}
                      onChange={(event) => updateField('otherSubject', event.target.value)}
                      placeholder="כתבו את תחום הדעת"
                    />
                  </label>
                )}
              </div>

              <div className="field-group">
                <h3>אסטרטגיית הוראה</h3>
                <div className="card-grid">
                  {[...teachingStrategies, 'אחר'].map((item) => (
                    <button
                      key={item}
                      type="button"
                      className={`choice-card ${form.strategy === item ? 'selected' : ''}`}
                      onClick={() => updateField('strategy', item)}
                    >
                      <strong>{item}</strong>
                    </button>
                  ))}
                </div>
                {form.strategy === 'אחר' && (
                  <label className="input-block compact">
                    <span>אסטרטגיה אחרת</span>
                    <input
                      value={form.otherStrategy}
                      onChange={(event) => updateField('otherStrategy', event.target.value)}
                      placeholder="לדוגמה: הוראה מבוססת תחנות"
                    />
                  </label>
                )}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="field-group">
              <h3>מה האנרגיה המתאימה לשיעור?</h3>
              <div className="card-grid two-columns">
                {energyOptions.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    className={`choice-card visual-card ${form.energy === item.title ? 'selected' : ''}`}
                    onClick={() => updateField('energy', item.title)}
                  >
                    <strong>{item.title}</strong>
                    <p>{item.description}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="field-group">
              <h3>איך תרצו להעריך את הלמידה?</h3>
              <div className="card-grid two-columns">
                {[...assessmentOptions, 'אחר'].map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={`choice-card ${form.assessment === item ? 'selected' : ''}`}
                    onClick={() => updateField('assessment', item)}
                  >
                    <strong>{item}</strong>
                  </button>
                ))}
              </div>
              {form.assessment === 'אחר' && (
                <label className="input-block compact">
                  <span>סוג הערכה אחר</span>
                  <input
                    value={form.otherAssessment}
                    onChange={(event) => updateField('otherAssessment', event.target.value)}
                    placeholder="כתבו את סוג ההערכה"
                  />
                </label>
              )}
            </div>
          )}

          {step === 6 && (
            <div className="stack">
              <label className="input-block">
                <span>שיקולים מיוחדים ומגבלות כיתה</span>
                <textarea
                  value={form.constraints}
                  onChange={(event) => updateField('constraints', event.target.value)}
                  placeholder="לדוגמה: ללא מקרן, מרחב תנועה מוגבל, פערי קריאה, טווח קשב קצר, כיתה הטרוגנית."
                />
              </label>
            </div>
          )}

          {step === 7 && (
            <div className="stack">
              <div className="field-group">
                <h3>שפת הפלט</h3>
                <div className="card-grid two-columns">
                  {outputLanguages.map((item) => (
                    <button
                      key={item}
                      type="button"
                      className={`choice-card ${form.outputLanguage === item ? 'selected' : ''}`}
                      onClick={() => updateField('outputLanguage', item)}
                    >
                      <strong>{item}</strong>
                    </button>
                  ))}
                </div>
              </div>

              <div className="summary-card">
                <h3>סיכום קצר לפני יצירה</h3>
                <ul>
                  <li>שכבה: {form.grade || 'לא נבחרה'}</li>
                  <li>
                    אוכלוסייה: {form.populations.length ? form.populations.join(', ') : 'לא נבחרה'}
                  </li>
                  <li>
                    מקצוע:{' '}
                    {(form.subject === 'אחר' ? form.otherSubject : form.subject) || 'לא נבחר'}
                  </li>
                  <li>
                    אסטרטגיה:{' '}
                    {(form.strategy === 'אחר' ? form.otherStrategy : form.strategy) || 'לא נבחרה'}
                  </li>
                </ul>
              </div>

              <div className="actions-row">
                <button type="button" className="primary-button" onClick={handleGenerate}>
                  Generate
                </button>
                {!generated && (
                  <span className="helper-text">
                    ניצור פרומפט, המלצות, סיכונים וצ׳ק ליסט בלי לשלוח מידע החוצה.
                  </span>
                )}
              </div>
            </div>
          )}

          {step > 0 && step < 7 && (
            <div className="actions-row">
              <button
                type="button"
                className="primary-button"
                onClick={goNext}
                disabled={!canGoNext}
              >
                לשלב הבא
              </button>
              {!canGoNext && (
                <span className="helper-text">יש להשלים את הבחירה הנדרשת כדי להתקדם.</span>
              )}
            </div>
          )}
        </section>
      </section>

      {generated && (
        <section className="results-panel">
          <div className="results-header">
            <div>
              <p className="panel-kicker">פלט ה-MVP</p>
              <h2>תוצרי התכנון מוכנים</h2>
            </div>
            <button type="button" className="secondary-button" onClick={handleCopy}>
              {copied ? 'הועתק ללוח' : 'העתקת כל התוצרים'}
            </button>
          </div>

          <div className="result-card full-span">
            <div className="card-heading">
              <h3>פרומפט מותאם</h3>
              <span>מוכן להדבקה בכל LLM</span>
            </div>
            <pre>{generated.prompt}</pre>
          </div>

          <div className="results-grid">
            <article className="result-card">
              <div className="card-heading">
                <h3>המלצות פדגוגיות</h3>
                <span>שיפורי הוראה והנגשה</span>
              </div>
              <ul>
                {generated.suggestions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>

            <article className="result-card">
              <div className="card-heading">
                <h3>מזהה סיכונים</h3>
                <span>אזהרות לפני השיעור</span>
              </div>
              <ul>
                {generated.risks.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>

            <article className="result-card">
              <div className="card-heading">
                <h3>צ׳ק ליסט לפני שיעור</h3>
                <span>מוכנות פדגוגית ותפעולית</span>
              </div>
              <ul>
                {generated.checklist.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </div>
        </section>
      )}
    </main>
  )
}

export default App
