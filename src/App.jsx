import { useEffect, useRef, useState } from 'react'
import './App.css'

const grades = [
  'גן חובה',
  'כיתה א׳',
  'כיתה ב׳',
  'כיתה ג׳',
  'כיתה ד׳',
  'כיתה ה׳',
  'כיתה ו׳',
  'כיתה ז׳',
  'כיתה ח׳',
  'כיתה ט׳',
  'כיתה י׳',
  'כיתה י״א',
  'כיתה י״ב',
]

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

const functionalNeedsOptions = [
  'קושי בקריאה',
  'קושי בהבנת הנקרא',
  'קושי בכתיבה',
  'זיכרון עבודה חלש',
  'קצב עיבוד איטי',
  'קושי בהתארגנות',
  'קושי במעברים',
  'טווח קשב קצר',
  'צורך בתיווך חזותי',
  'צורך בתנועה',
  'קושי בוויסות רגשי',
  'הימנעות ממשימות פתוחות',
  'צורך בהדגמה ובמודלינג',
  'צורך בקרבת מבוגר',
  'פערים משמעותיים בידע קודם',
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
  'עבודה פרטנית',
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

const secondaryFocusOptions = [
  'שיעור מכוון בחינה',
  'שיעור העמקה והעשרה',
  'הכנה למשימת כתיבה',
  'דיון כיתתי מונחה',
  'למידה סביב טקסט',
  'עבודה עצמאית',
  'עבודה בזוגות',
  'עבודה בקבוצות',
  'חשיבה מסדר גבוה',
  'שימוש במושגים דיסציפלינריים',
  'חיבור לבגרות או להערכה מסכמת',
  'בניית טיעון',
  'ניתוח מקור / טקסט / נתונים',
  'תרגול מיומנות אקדמית',
]

const outputLanguages = ['עברית מקצועית', 'English']

const initialForm = {
  objective: '',
  notes: '',
  grade: '',
  populations: [],
  functionalNeeds: [],
  additionalPopulation: '',
  subject: '',
  otherSubject: '',
  duration: '',
  otherDuration: '',
  strategy: '',
  otherStrategy: '',
  secondaryFocus: [],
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

function addUnique(list, item) {
  if (item && !list.includes(item)) {
    list.push(item)
  }
}

function hasAny(values, options) {
  return options.some((option) => values.includes(option))
}

function getSubjectLabel(form) {
  return form.subject === 'אחר' ? form.otherSubject : form.subject
}

function getDurationLabel(form) {
  return form.duration === 'אחר' ? form.otherDuration : form.duration
}

function getStrategyLabel(form) {
  return form.strategy === 'אחר' ? form.otherStrategy : form.strategy
}

function getAssessmentLabel(form) {
  return form.assessment === 'אחר' ? form.otherAssessment : form.assessment
}

function isSecondaryGrade(grade) {
  return ['כיתה ז׳', 'כיתה ח׳', 'כיתה ט׳', 'כיתה י׳', 'כיתה י״א', 'כיתה י״ב'].includes(grade)
}

function isHighSchoolGrade(grade) {
  return ['כיתה י׳', 'כיתה י״א', 'כיתה י״ב'].includes(grade)
}

function isShortLesson(form) {
  const durationLabel = getDurationLabel(form)
  const durationNumber = durationLabel.match(/\d+/)
  return durationNumber ? Number(durationNumber[0]) <= 45 : false
}

function buildPrompt(form) {
  const subjectLabel = getSubjectLabel(form)
  const durationLabel = getDurationLabel(form)
  const strategyLabel = getStrategyLabel(form)
  const assessmentLabel = getAssessmentLabel(form)

  const languageInstruction =
    form.outputLanguage === 'English'
      ? 'Write the full response in polished professional English.'
      : 'כתוב את כל המענה בעברית מקצועית, מדויקת וברורה למורה.'

  return `תפקיד המודל:
פעל כמומחה לפדגוגיה, תכנון הוראה, הוראה מותאמת, דיפרנציאציה, ניהול כיתה והערכת למידה.

הקשר ההוראה:
* שכבת גיל: ${form.grade || 'לא צוין'}
* תחום דעת: ${subjectLabel || 'לא צוין'}
* משך שיעור: ${durationLabel || 'לא צוין'}
* אוכלוסיית יעד: ${formatList(form.populations)}
* מאפייני תפקוד ולמידה: ${formatList(form.functionalNeeds)}
* מאפייני הוראה על-יסודית: ${formatList(form.secondaryFocus)}
* אסטרטגיית הוראה: ${strategyLabel || 'לא צוין'}
* מטרת השיעור: ${form.objective || 'לא הוזנה מטרה'}
* רמת האנרגיה של השיעור: ${form.energy || 'לא צוין'}
* מגבלות ושיקולים: ${form.constraints || 'לא צוינו מגבלות'}
* סוג הערכה: ${assessmentLabel || 'לא צוין'}
* שפת הפלט הרצויה: ${form.outputLanguage || 'עברית מקצועית'}

מידע נוסף מהמורה:
* אוכלוסייה נוספת: ${form.additionalPopulation || 'אין'}
* הערות נוספות: ${form.notes || 'אין הערות נוספות'}

משימה:
בנה תוצר הוראה מעשי, מדורג ומותאם להקשר לעיל.

דרישות:
1. התאם את ההוראה לאוכלוסיית היעד ולמאפייני התפקוד שנבחרו.
2. שמור על ריאליות ביחס לזמן השיעור.
3. הפחת עומס קוגניטיבי כאשר הדבר נדרש.
4. שלב דיפרנציאציה לתלמידים מתקשים, תלמידים ברמת הביניים ותלמידים מתקדמים.
5. שמור על התאמה לגיל, לשפה ולתחום הדעת.
6. התאם את רמת ההעמקה אם מדובר בכיתה על-יסודית.
7. ציין קשיים צפויים, תפיסות שגויות או נקודות כשל אפשריות.
8. הצע דרכי הערכה התואמות למטרת השיעור.
9. הוסף שיקולי ניהול כיתה ויישום מעשי.
10. הימנע מהצעות שאינן מתאימות למגבלות שהוזנו.

מבנה הפלט המבוקש:
1. רציונל פדגוגי קצר
2. מטרות השיעור
3. מהלך שיעור לפי שלבים וזמנים
4. הוראות מורה מפורשות
5. פעילות תלמידים
6. התאמות ודיפרנציאציה
7. קשיים צפויים ודרכי התמודדות
8. הערכה
9. ציוד וחומרים
10. אפשרות הרחבה או העמקה

אל תעשה:
* אל תיצור שיעור עמוס מדי.
* אל תבסס את השיעור על קריאה או כתיבה מרובה אם נבחרו קשיי קריאה או כתיבה.
* אל תציע פעילות הדורשת ציוד שלא צוין או שאינו זמין.
* אל תתעלם ממגבלות הזמן.
* אל תשתמש במונחים תאורטיים ללא תרגום לפעולה הוראתית מעשית.

${languageInstruction}`
}

function generateConditionalSuggestions(form) {
  const suggestions = []

  if (hasAny(form.functionalNeeds, ['קושי בקריאה', 'קושי בהבנת הנקרא'])) {
    addUnique(
      suggestions,
      'שלב הקראה, טקסט מקוצר, הדגשה חזותית או עבודה בזוגות כדי להפחית עומס קריאה.',
    )
  }

  if (form.functionalNeeds.includes('קושי בכתיבה')) {
    addUnique(
      suggestions,
      'אפשר תשובה בעל פה, בחירה מתוך אפשרויות, שימוש בטבלה או תוצר חזותי במקום כתיבה ממושכת.',
    )
  }

  if (form.functionalNeeds.includes('זיכרון עבודה חלש')) {
    addUnique(suggestions, 'פרק את ההוראות לשלבים קצרים והצג אותן חזותית לאורך הפעילות.')
  }

  if (form.functionalNeeds.includes('קושי במעברים')) {
    addUnique(suggestions, 'השתמש ברמז מקדים, טיימר חזותי ותסריט מעבר קצר.')
  }

  if (form.functionalNeeds.includes('קושי בוויסות רגשי')) {
    addUnique(suggestions, 'הוסף אפשרות להפסקה קצרה, בחירה מוגבלת ותפקיד ברור לתלמיד.')
  }

  if (form.functionalNeeds.includes('צורך בתיווך חזותי')) {
    addUnique(suggestions, 'שלב תרשים, דוגמה פתורה, תמונה, כרטיס ניווט או מודל חזותי.')
  }

  if (form.functionalNeeds.includes('קצב עיבוד איטי')) {
    addUnique(
      suggestions,
      'השאר זמן חשיבה לאחר שאלות, צמצם עומס מילולי והעדף משימה אחת ברורה בכל פעם.',
    )
  }

  if (form.functionalNeeds.includes('צורך בהדגמה ובמודלינג')) {
    addUnique(suggestions, 'פתח בדוגמה מדורגת או חשיבה בקול לפני שהתלמידים עוברים לביצוע עצמאי.')
  }

  if (form.functionalNeeds.includes('פערים משמעותיים בידע קודם')) {
    addUnique(suggestions, 'הוסף בדיקת ידע קודם קצרה ומדרגת כניסה לפני המשימה המרכזית.')
  }

  if (form.populations.includes('ADHD')) {
    addUnique(suggestions, 'חלקו את המשימות ליחידות קצרות עם הוראות תמציתיות ועוגנים חזותיים.')
  }

  if (form.populations.includes('ASD')) {
    addUnique(suggestions, 'הבהירו מראש את רצף השיעור והמעברים כדי להפחית חוסר ודאות.')
  }

  if (form.populations.includes('לומדי עברית / רב-לשוניים')) {
    addUnique(suggestions, 'הוסיפו תמיכות שפה כמו אוצר מילים מקדים, מודלים קצרים ודוגמאות מוחשיות.')
  }

  if (form.energy === 'מבוסס תנועה') {
    addUnique(
      suggestions,
      'הכינו תחנות קצרות או מעבר פיזי מובנה כדי לשמור על אנרגיה בלי לפגוע בשליטה הכיתתית.',
    )
  }

  if (form.energy === 'רפלקטיבי') {
    addUnique(suggestions, 'שלבו כתיבה אישית קצרה או שאלת רפלקציה כדי להעמיק עיבוד והעברה.')
  }

  if (form.strategy === 'UDL') {
    addUnique(suggestions, 'הציעו יותר מדרך אחת לייצוג התוכן ויותר מדרך אחת להבעת ההבנה.')
  }

  if (form.strategy === 'למידת חקר' && isShortLesson(form)) {
    addUnique(suggestions, 'צמצם את החקר לשאלה אחת, נתון אחד או התנסות קצרה אחת.')
  } else if (form.strategy === 'למידת חקר') {
    addUnique(suggestions, 'נסחו שאלת חקר ממוקדת אחת כדי למנוע פיזור ולשמור על מטרה ברורה.')
  }

  if (form.strategy === 'PBL' && isShortLesson(form)) {
    addUnique(suggestions, 'הגדר מיני-תוצר ריאלי לשיעור אחד בלבד.')
  }

  if (form.strategy === 'עבודה פרטנית') {
    addUnique(
      suggestions,
      'נצל את המסגרת הפרטנית לאבחון נקודת הקושי המדויקת, למתן משוב מיידי ולהתאמת קצב ההתקדמות לתלמיד.',
    )
  }

  if (
    form.populations.includes('קשיים רגשיים-התנהגותיים') &&
    (hasAny(form.secondaryFocus, ['עבודה בזוגות', 'עבודה בקבוצות']) ||
      form.strategy === 'למידה שיתופית' ||
      hasAny([form.energy], ['מבוסס תנועה', 'עשיר בדיון', 'מעשי והתנסותי']))
  ) {
    addUnique(suggestions, 'הגדר תפקידים ברורים, כללי שיח קצרים ונקודת ויסות מוסכמת.')
  }

  if (form.secondaryFocus.includes('שיעור מכוון בחינה')) {
    addUnique(suggestions, 'חבר בין הפעילות לבין סוג השאלה, מחוון ההערכה או דרישת הביצוע.')
  }

  if (form.secondaryFocus.includes('חשיבה מסדר גבוה')) {
    addUnique(suggestions, 'הוסף שאלות של נימוק, השוואה, הכללה, ביקורת או יישום בהקשר חדש.')
  }

  if (form.secondaryFocus.includes('למידה סביב טקסט')) {
    addUnique(suggestions, 'חלק את הקריאה לשלבים, הוסף שאלות מיקוד וסמן מושגים מרכזיים.')
  }

  if (isHighSchoolGrade(form.grade)) {
    addUnique(
      suggestions,
      'שלב מושגים דיסציפלינריים מדויקים, דרישת טיעון או ניתוח, וחיבור להערכה מסכמת כאשר רלוונטי.',
    )
  }

  return suggestions
}

function generateConditionalRisks(form) {
  const risks = []

  if (hasAny(form.functionalNeeds, ['קושי בקריאה', 'קושי בהבנת הנקרא'])) {
    addUnique(risks, 'ייתכן שעומס הקריאה יפגע בהשתתפות תלמידים מתקשים.')
  }

  if (form.functionalNeeds.includes('קושי בכתיבה')) {
    addUnique(risks, 'משימת כתיבה פתוחה עלולה להפוך למחסום שאינו משקף את ההבנה.')
  }

  if (form.functionalNeeds.includes('זיכרון עבודה חלש')) {
    addUnique(risks, 'הוראות ארוכות או רב-שלביות עלולות להישכח לפני תחילת הביצוע.')
  }

  if (form.functionalNeeds.includes('קושי במעברים')) {
    addUnique(risks, 'ריבוי מעברים עלול לגרום לאובדן קשב או קושי בוויסות.')
  }

  if (form.functionalNeeds.includes('קושי בוויסות רגשי')) {
    addUnique(risks, 'משימה עמומה או תחרותית מדי עלולה להגביר תסכול.')
  }

  if (form.strategy === 'למידת חקר' && isShortLesson(form)) {
    addUnique(risks, 'למידת חקר מלאה עלולה להיות רחבה מדי לזמן השיעור.')
  }

  if (form.strategy === 'PBL' && isShortLesson(form)) {
    addUnique(
      risks,
      'למידה מבוססת פרויקט אינה מתאימה במלואה לשיעור קצר אם אין תוצר מצומצם וברור.',
    )
  }

  if (
    form.populations.includes('קשיים רגשיים-התנהגותיים') &&
    (hasAny(form.secondaryFocus, ['עבודה בזוגות', 'עבודה בקבוצות']) ||
      form.strategy === 'למידה שיתופית' ||
      hasAny([form.energy], ['מבוסס תנועה', 'עשיר בדיון', 'מעשי והתנסותי']))
  ) {
    addUnique(risks, 'עבודה קבוצתית ללא תפקידים ברורים עלולה להוביל לעימותים או הימנעות.')
  }

  if (form.secondaryFocus.includes('חשיבה מסדר גבוה')) {
    addUnique(risks, 'חשיבה מסדר גבוה תיכשל אם הידע הבסיסי לא נבנה תחילה.')
  }

  if (form.secondaryFocus.includes('למידה סביב טקסט')) {
    addUnique(
      risks,
      'טקסט ארוך מדי עלול להפוך את השיעור לשיעור קריאה במקום לשיעור בתחום הדעת.',
    )
  }

  if (form.objective.trim().length < 25) {
    addUnique(risks, 'מטרת השיעור עדיין כללית יחסית ועלולה להוביל לפעילויות שאינן ממוקדות דיין.')
  }

  if (form.populations.length > 3) {
    addUnique(risks, 'ריבוי מאפייני אוכלוסייה עשוי לדרוש פישוט נוסף כדי לא להעמיס על מהלך השיעור.')
  }

  if (form.constraints.toLowerCase().includes('ללא מקרן') || form.constraints.includes('בלי מקרן')) {
    addUnique(risks, 'אם אין מקרן, כדאי לוודא שכל רכיב חזותי מקבל חלופה מודפסת או לוחית.')
  }

  if (form.duration === '30 דקות' && form.energy === 'עשיר בדיון') {
    addUnique(risks, 'דיון עשיר בזמן קצר עלול לפגוע בסגירה ובהערכה אם לא מגדירים מסגרת זמן הדוקה.')
  }

  if (form.duration === '30 דקות' && form.strategy === 'PBL') {
    addUnique(risks, 'למידת PBL ב-30 דקות עלולה להיות שאפתנית מדי ללא צמצום משמעותי של היקף המשימה.')
  }

  if (!form.constraints.trim()) {
    addUnique(risks, 'לא הוזנו מגבלות כיתה, ולכן ייתכן שהפלט לא יתייחס לחסמים תפעוליים חשובים.')
  }

  if (!risks.length) {
    addUnique(risks, 'לא זוהו סיכונים בולטים, אך עדיין כדאי לבדוק התאמת זמנים, מעברים והטרוגניות לפני השיעור.')
  }

  return risks
}

function generateConditionalChecklist(form) {
  const checklist = []

  if (hasAny(form.functionalNeeds, ['קושי בקריאה', 'קושי בהבנת הנקרא'])) {
    addUnique(checklist, 'בדוק מראש אם הטקסטים קצרים, מנוקדים או מלווים בייצוג חזותי.')
  }

  if (form.functionalNeeds.includes('קושי בכתיבה')) {
    addUnique(checklist, 'הכן חלופת מענה שאינה דורשת כתיבה ממושכת.')
  }

  if (form.functionalNeeds.includes('זיכרון עבודה חלש')) {
    addUnique(checklist, 'ודא שההוראות מופיעות גם בכתב או בכרטיס ניווט קצר.')
  }

  if (form.functionalNeeds.includes('קושי במעברים')) {
    addUnique(checklist, 'סמן מראש את נקודות המעבר והכן רמז מילולי או חזותי קבוע.')
  }

  if (form.strategy === 'למידת חקר' && isShortLesson(form)) {
    addUnique(checklist, 'ודא שהחומרים לחקר מוכנים מראש ושהשאלה ממוקדת.')
  }

  if (form.secondaryFocus.includes('שיעור מכוון בחינה')) {
    addUnique(checklist, 'בדוק שהתרגול משקף את רמת הדרישה של ההערכה.')
  }

  if (form.strategy === 'עבודה פרטנית') {
    addUnique(
      checklist,
      'בדוק מראש מהו היעד המדויק לעבודה הפרטנית ומה ייחשב כהצלחה בסוף המפגש.',
    )
  }

  if (form.assessment) {
    addUnique(checklist, `להכין מראש את אמצעי ההערכה: ${getAssessmentLabel(form)}.`)
  }

  if (form.populations.length) {
    addUnique(checklist, 'להכין התאמות נקודתיות עבור תלמידים שזקוקים להנגשה, קצב שונה או תמיכה נוספת.')
  }

  if (form.constraints.trim()) {
    addUnique(checklist, 'לוודא שהחומרים והמבנה הלוגיסטי אכן תואמים את המגבלות שצוינו.')
  }

  addUnique(checklist, 'לוודא שמטרת השיעור מנוסחת במשפט אחד ברור וניתן לצפייה.')
  addUnique(checklist, 'להכין שאלת פתיחה או משימת חימום התואמת את רמת הכיתה.')
  addUnique(checklist, 'להחליט מראש איך תיבדק ההבנה באמצע השיעור ובסיומו.')
  addUnique(checklist, 'להחזיק פעילות גיבוי קצרה למקרה של סיום מוקדם או שינוי בקצב הכיתה.')
  return checklist
}

function buildSuggestions(form) {
  const suggestions = generateConditionalSuggestions(form)
  addUnique(
    suggestions,
    'פתחו את השיעור במשימת התנעה קצרה כדי לייצר מיקוד וביטחון כבר בדקות הראשונות.',
  )
  addUnique(
    suggestions,
    'שלבו עצירת ביניים אחת לפחות לבדיקת הבנה לפני המעבר למשימה המרכזית.',
  )
  return suggestions
}

function buildRisks(form) {
  return generateConditionalRisks(form)
}

function buildChecklist(form) {
  return generateConditionalChecklist(form)
}

function App() {
  const [step, setStep] = useState(0)
  const [form, setForm] = useState(initialForm)
  const [generated, setGenerated] = useState(null)
  const [copied, setCopied] = useState(false)
  const wizardPanelRef = useRef(null)
  const resultsRef = useRef(null)
  const hasMountedWizardScroll = useRef(false)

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

  useEffect(() => {
    if (!generated) {
      return
    }

    resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [generated])

  useEffect(() => {
    if (!hasMountedWizardScroll.current) {
      hasMountedWizardScroll.current = true
      return
    }

    wizardPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [step])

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

    await navigator.clipboard.writeText(generated.prompt)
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
          <span className="eyebrow">סוקרטס | מדייק ההוראה שלך</span>
          <h1>סוקרטס הופך תכנון שיעור לפרומפט ברור.</h1>
          <p>
            סוקרטס עוזר לך להפוך תכנון שיעור לפרומפט איכותי, ברור ומותאם להקשר
            ההוראתי שלך. הכלי יוצר פרומפט מובנה ושיקולים פדגוגיים, בלי לשלוח
            מידע למודל AI חיצוני.
          </p>
        </div>
        <div className="hero-stats">
          <div className="stat-card">
            <strong>המידע נשאר אצלך</strong>
            <span>הבחירות מעובדות בדפדפן ולא נשלחות לשירות חיצוני.</span>
          </div>
          <div className="stat-card">
            <strong>פרומפט מובנה</strong>
            <span>מקבלים תוצר מסודר יחד עם המלצות, סיכונים וצ׳ק ליסט.</span>
          </div>
          <div className="stat-card">
            <strong>להדבקה בכל כלי AI</strong>
            <span>אפשר להשתמש בתוצר ב-ChatGPT, Gemini, Claude או כל מודל אחר.</span>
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

        <section className="wizard-panel" ref={wizardPanelRef}>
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
                  להדבקה ב-ChatGPT, Claude, Gemini או כל מודל שפה אחר, יחד עם
                  המלצות פדגוגיות, סיכונים וצ׳ק ליסט מעשי.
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
                <h3>מאפייני תפקוד ולמידה</h3>
                <div className="card-grid compact-grid">
                  {functionalNeedsOptions.map((item) => (
                    <button
                      key={item}
                      type="button"
                      className={`choice-card compact-card ${form.functionalNeeds.includes(item) ? 'selected' : ''}`}
                      onClick={() =>
                        updateField('functionalNeeds', toggleValue(form.functionalNeeds, item))
                      }
                    >
                      <strong>{item}</strong>
                    </button>
                  ))}
                </div>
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

              {isSecondaryGrade(form.grade) && (
                <div className="field-group">
                  <h3>מאפייני הוראה על-יסודית</h3>
                  <div className="card-grid compact-grid">
                    {secondaryFocusOptions.map((item) => (
                      <button
                        key={item}
                        type="button"
                        className={`choice-card compact-card ${form.secondaryFocus.includes(item) ? 'selected' : ''}`}
                        onClick={() =>
                          updateField('secondaryFocus', toggleValue(form.secondaryFocus, item))
                        }
                      >
                        <strong>{item}</strong>
                      </button>
                    ))}
                  </div>
                </div>
              )}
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
                    מאפייני תפקוד ולמידה:{' '}
                    {form.functionalNeeds.length ? form.functionalNeeds.join(', ') : 'לא נבחרו'}
                  </li>
                  <li>
                    מאפייני הוראה על-יסודית:{' '}
                    {form.secondaryFocus.length ? form.secondaryFocus.join(', ') : 'לא נבחרו'}
                  </li>
                  <li>
                    מקצוע:{' '}
                    {getSubjectLabel(form) || 'לא נבחר'}
                  </li>
                  <li>
                    אסטרטגיה:{' '}
                    {getStrategyLabel(form) || 'לא נבחרה'}
                  </li>
                </ul>
              </div>

              <div className="actions-row">
                <button type="button" className="primary-button" onClick={handleGenerate}>
                  יצירת פרומפט
                </button>
                {!generated && (
                  <span className="helper-text">
                    ניצור פרומפט, המלצות, סיכונים וצ׳ק ליסט בלי לשלוח מידע החוצה.
                  </span>
                )}
                {generated && <span className="helper-text">התוצרים נוצרו בהצלחה</span>}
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
        <section className="results-panel" ref={resultsRef}>
          <div className="results-header">
            <div>
              <p className="panel-kicker">פלט ה-MVP</p>
              <h2>תוצרי התכנון מוכנים</h2>
            </div>
            <button type="button" className="secondary-button" onClick={handleCopy}>
              {copied ? 'הפרומפט הועתק' : 'העתקת הפרומפט'}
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
