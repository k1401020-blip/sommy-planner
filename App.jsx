import React, { useState, useEffect, useRef } from 'react';
import { 
  Sun, BookOpen, Heart, Stethoscope, Moon, 
  ListTodo, Calendar, Play, CheckCircle, 
  Coffee, Church, Square, CheckSquare, 
  BarChart3, Clock, X, Pause, RefreshCw,
  Sparkles, Mail, BookHeart, Loader2, Send, 
  Zap, Target, Lightbulb, AlertTriangle,
  HelpCircle, Activity
} from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, 
  Tooltip, Legend, ResponsiveContainer 
} from 'recharts';

// --- DATA ---
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const scheduleData = {
  Monday: [
    { id: 'mon-1', category: 'spiritual', time: '9:00 AM - 9:45 AM', title: 'Morning Devotion', desc: 'Start the day grounded in faith.', hasPomodoro: false, tasks: ['Read daily devotional', 'Prayer and journaling', 'Review weekly goals'] },
    { id: 'mon-2', category: 'break', time: '9:45 AM - 10:30 AM', title: 'Breakfast & Prep', desc: 'Fuel up for the day.', hasPomodoro: false, tasks: ['Eat a healthy breakfast', 'Shower and get dressed', 'Set up study workspace'] },
    { id: 'mon-3', category: 'sat', time: '10:30 AM - 1:00 PM', title: 'SAT Speed Drill: Reading & Writing', desc: 'CB Question Bank hard problems.', hasPomodoro: true, tasks: ['Drill 30 Hard R&W Questions from CB Bank', 'Strict timing: max 45s per question', 'Log speed and accuracy issues in Error Log', 'Review all missed questions blindly'] },
    { id: 'mon-4', category: 'break', time: '1:00 PM - 2:00 PM', title: 'Screen-Free Lunch', desc: 'Rest your eyes.', hasPomodoro: false, tasks: ['Eat lunch away from desk', 'Walk outside or stretch'] },
    { id: 'mon-5', category: 'medical', time: '2:00 PM - 4:30 PM', title: 'Medical Tests & Homework', desc: 'Keep the GPA strong.', hasPomodoro: true, tasks: ['Active recall for Med Test 1 (Flashcards)', 'Complete upcoming school math homework', 'Review biology/anatomy notes'] },
    { id: 'mon-6', category: 'break', time: '4:30 PM - 6:00 PM', title: 'Dinner & Family Time', desc: 'Relax and reset.', hasPomodoro: false, tasks: ['Eat dinner', 'Spend time with family'] },
    { id: 'mon-7', category: 'apps', time: '6:00 PM - 7:30 PM', title: 'The Pre-Med Hustle', desc: 'MA applications & shadowing.', hasPomodoro: true, tasks: ['Draft cold email template for shadowing', 'Research 3 local pediatric/family clinics', 'Fill out 1 Medical Assistant online application'] },
    { id: 'mon-8', category: 'sat', time: '7:30 PM - 9:45 PM', title: 'SAT Speed Drill: Math', desc: 'CB Question Bank hard problems.', hasPomodoro: true, tasks: ['Drill 30 Hard Math Questions from CB Bank', 'Practice skipping time-sink algebra problems', 'Log speed score for the day'] },
    { id: 'mon-9', category: 'spiritual', time: '9:45 PM - 10:30 PM', title: 'Nightly Reflection', desc: 'Wind down.', hasPomodoro: false, tasks: ['Evening prayer', 'Lights out by 10:30 PM'] }
  ],
  Tuesday: [
    { id: 'tue-1', category: 'spiritual', time: '9:00 AM - 9:45 AM', title: 'Morning Devotion', desc: 'Quiet time with God.', hasPomodoro: false, tasks: ['Read Scripture', 'Prayer time'] },
    { id: 'tue-2', category: 'break', time: '9:45 AM - 10:30 AM', title: 'Breakfast & Prep', desc: 'Get ready.', hasPomodoro: false, tasks: ['Breakfast & coffee/tea', 'Clear desk'] },
    { id: 'tue-3', category: 'sat', time: '10:30 AM - 1:00 PM', title: 'SAT Speed Drill: Math', desc: 'Advanced geometry and algebra speed.', hasPomodoro: true, tasks: ['Drill 30 Hard Math Questions (CB Bank)', 'Focus on Desmos shortcuts', 'Review Error Log from Monday'] },
    { id: 'tue-4', category: 'break', time: '1:00 PM - 2:00 PM', title: 'Lunch Break', desc: 'Recharge.', hasPomodoro: false, tasks: ['Lunch', 'Listen to worship music'] },
    { id: 'tue-5', category: 'school', time: '2:00 PM - 4:30 PM', title: 'School Priorities', desc: 'Essays and assignments.', hasPomodoro: true, tasks: ['Draft English/History essay', 'Complete chemistry/physics worksheet'] },
    { id: 'tue-6', category: 'break', time: '4:30 PM - 6:00 PM', title: 'Dinner', desc: 'Brain break.', hasPomodoro: false, tasks: ['Dinner', 'Chores'] },
    { id: 'tue-7', category: 'apps', time: '6:00 PM - 7:30 PM', title: 'Internship Outreach', desc: 'Send those emails.', hasPomodoro: true, tasks: ['Send 3 customized shadowing emails', 'Update high school resume', 'Follow up on previous MA apps'] },
    { id: 'tue-8', category: 'sat', time: '7:30 PM - 9:45 PM', title: 'SAT Speed Drill: R&W', desc: 'Grammar & Transitions.', hasPomodoro: true, tasks: ['Drill 30 Hard R&W Questions (CB Bank)', 'Focus on transition word speed', 'Log speed score'] },
    { id: 'tue-9', category: 'spiritual', time: '9:45 PM - 10:30 PM', title: 'Pray & Sleep', desc: 'Rest.', hasPomodoro: false, tasks: ['Cast anxieties on God', 'Lights out by 10:30 PM'] }
  ],
  Wednesday: [
    { id: 'wed-1', category: 'spiritual', time: '9:00 AM - 9:45 AM', title: 'Morning Devotion', desc: 'Start the day right.', hasPomodoro: false, tasks: ['Devotional reading', 'Journaling'] },
    { id: 'wed-2', category: 'break', time: '9:45 AM - 10:30 AM', title: 'Breakfast & Prep', desc: 'Morning routine.', hasPomodoro: false, tasks: ['Breakfast', 'Quick walk'] },
    { id: 'wed-3', category: 'sat', time: '10:30 AM - 1:00 PM', title: 'SAT Speed Drill: Mixed', desc: 'Alternating sections.', hasPomodoro: true, tasks: ['15 Hard Math Qs (CB Bank)', '15 Hard R&W Qs (CB Bank)', 'Deep dive into explanation for every mistake'] },
    { id: 'wed-4', category: 'break', time: '1:00 PM - 2:00 PM', title: 'Lunch Break', desc: 'Step away.', hasPomodoro: false, tasks: ['Eat lunch', 'Screen-free rest'] },
    { id: 'wed-5', category: 'medical', time: '2:00 PM - 4:30 PM', title: 'Medical Tests Prep', desc: 'Focus on Test 2.', hasPomodoro: true, tasks: ['Blurting method for Med Test 2', 'Review diagrams and vocabulary'] },
    { id: 'wed-6', category: 'break', time: '4:30 PM - 6:00 PM', title: 'Dinner', desc: 'Family time.', hasPomodoro: false, tasks: ['Dinner', 'Relax'] },
    { id: 'wed-7', category: 'school', time: '6:00 PM - 7:30 PM', title: 'Homework Catchup', desc: 'Clear the backlog.', hasPomodoro: true, tasks: ['Finish any remaining school reading', 'Prep backpack for next week'] },
    { id: 'wed-8', category: 'sat', time: '7:30 PM - 9:45 PM', title: 'SAT Speed: Weakest Topic', desc: 'Targeted attack.', hasPomodoro: true, tasks: ['Filter CB Bank for your worst topic', 'Drill 25 questions prioritizing speed', 'Log speed score'] },
    { id: 'wed-9', category: 'spiritual', time: '9:45 PM - 10:30 PM', title: 'Pray & Sleep', desc: 'End the day.', hasPomodoro: false, tasks: ['Evening prayer', 'Lights out by 10:30 PM'] }
  ],
  Thursday: [
    { id: 'thu-1', category: 'spiritual', time: '9:00 AM - 9:45 AM', title: 'Morning Devotion', desc: 'Faith focus.', hasPomodoro: false, tasks: ['Bible reading', 'Prayer'] },
    { id: 'thu-2', category: 'break', time: '9:45 AM - 10:30 AM', title: 'Breakfast', desc: 'Get energized.', hasPomodoro: false, tasks: ['Breakfast', 'Stretch'] },
    { id: 'thu-3', category: 'sat', time: '10:30 AM - 1:00 PM', title: 'SAT Speed Drill: R&W', desc: 'Long passages.', hasPomodoro: true, tasks: ['Drill long reading passages (CB Bank)', 'Practice skipping to questions first', 'Identify trap answers quickly'] },
    { id: 'thu-4', category: 'break', time: '1:00 PM - 2:00 PM', title: 'Lunch Break', desc: 'Rest.', hasPomodoro: false, tasks: ['Lunch', 'Music/Podcast'] },
    { id: 'thu-5', category: 'medical', time: '2:00 PM - 4:30 PM', title: 'Med Tests Review', desc: 'Consolidate knowledge.', hasPomodoro: true, tasks: ['Take practice quiz for Med Test 1 & 2', 'Review flashcards'] },
    { id: 'thu-6', category: 'break', time: '4:30 PM - 6:00 PM', title: 'Dinner', desc: 'Eat and relax.', hasPomodoro: false, tasks: ['Dinner', 'Call a friend'] },
    { id: 'thu-7', category: 'apps', time: '6:00 PM - 7:30 PM', title: 'MA Applications', desc: 'Keep pushing.', hasPomodoro: true, tasks: ['Apply to 2 more MA positions', 'Send 2 more shadowing emails'] },
    { id: 'thu-8', category: 'sat', time: '7:30 PM - 9:45 PM', title: 'SAT Speed Drill: Math', desc: 'Word problems.', hasPomodoro: true, tasks: ['Drill 30 Hard Math Word Problems (CB Bank)', 'Focus on translating text to equations fast', 'Log speed score'] },
    { id: 'thu-9', category: 'spiritual', time: '9:45 PM - 10:30 PM', title: 'Pray & Sleep', desc: 'Wind down.', hasPomodoro: false, tasks: ['Gratitude journal', 'Lights out by 10:30 PM'] }
  ],
  Friday: [
    { id: 'fri-1', category: 'spiritual', time: '9:00 AM - 9:45 AM', title: 'Morning Devotion', desc: 'Quiet time.', hasPomodoro: false, tasks: ['Read Scripture', 'Prayer time'] },
    { id: 'fri-2', category: 'break', time: '9:45 AM - 10:30 AM', title: 'Breakfast & Prep', desc: 'Last weekday push.', hasPomodoro: false, tasks: ['Breakfast & coffee', 'Organize desk'] },
    { id: 'fri-3', category: 'sat', time: '10:30 AM - 1:00 PM', title: 'SAT Speed Drill: Math', desc: 'Final math push.', hasPomodoro: true, tasks: ['Mixed Hard Math Qs (CB Bank)', 'Practice guessing strategies when stuck', 'Review Error Log'] },
    { id: 'fri-4', category: 'break', time: '1:00 PM - 2:00 PM', title: 'Lunch Break', desc: 'Recharge.', hasPomodoro: false, tasks: ['Lunch', 'Walk'] },
    { id: 'fri-5', category: 'school', time: '2:00 PM - 4:30 PM', title: 'Final School Wrap-up', desc: 'Clear the desk.', hasPomodoro: true, tasks: ['Finish all pending homework', 'Organize notes for Monday'] },
    { id: 'fri-6', category: 'break', time: '4:30 PM - 6:00 PM', title: 'Dinner', desc: 'Celebrate the week.', hasPomodoro: false, tasks: ['Special dinner', 'Relax'] },
    { id: 'fri-7', category: 'apps', time: '6:00 PM - 7:30 PM', title: 'Admin Wrap-up', desc: 'Check statuses.', hasPomodoro: true, tasks: ['Log all sent shadowing emails in a spreadsheet', 'Check email for application responses'] },
    { id: 'fri-8', category: 'sat', time: '7:30 PM - 9:45 PM', title: 'SAT Speed Drill: R&W', desc: 'Grammar mastery.', hasPomodoro: true, tasks: ['Drill 30 Hard R&W Qs (CB Bank)', 'Grammar rules speed run', 'Log speed score'] },
    { id: 'fri-9', category: 'spiritual', time: '9:45 PM - 10:30 PM', title: 'Pray & Sleep', desc: 'Rest.', hasPomodoro: false, tasks: ['Evening prayer', 'Lights out by 10:30 PM'] }
  ],
  Saturday: [
    { id: 'sat-1', category: 'spiritual', time: '9:00 AM - 10:00 AM', title: 'Morning Devotion', desc: 'Weekend peace.', hasPomodoro: false, tasks: ['Extended reading', 'Prayer'] },
    { id: 'sat-2', category: 'break', time: '10:00 AM - 11:00 AM', title: 'Pancake Breakfast', desc: 'Slow morning.', hasPomodoro: false, tasks: ['Make a nice breakfast', 'Relax'] },
    { id: 'sat-3', category: 'sat', time: '11:00 AM - 2:00 PM', title: 'SAT Mini-Gauntlet', desc: 'Speed endurance test.', hasPomodoro: true, tasks: ['Select 20 Hard Math & 20 Hard R&W (CB Bank)', 'Complete in one sitting prioritizing speed', 'Thorough blind review of mistakes'] },
    { id: 'sat-4', category: 'break', time: '2:00 PM - 6:00 PM', title: 'Pure Freedom', desc: 'No work allowed.', hasPomodoro: false, tasks: ['Go out with friends', 'Hobbies', 'Zero screen-time for school'] },
    { id: 'sat-5', category: 'break', time: '6:00 PM - 7:30 PM', title: 'Dinner & Movies', desc: 'Relax.', hasPomodoro: false, tasks: ['Dinner', 'Watch a movie'] },
    { id: 'sat-6', category: 'apps', time: '7:30 PM - 9:30 PM', title: 'Light Review', desc: 'Prep for next week.', hasPomodoro: false, tasks: ['Quickly check email for internship replies', 'Log Saturday SAT speed score'] },
    { id: 'sat-7', category: 'spiritual', time: '9:30 PM - 10:30 PM', title: 'Pray & Sleep', desc: 'Early night.', hasPomodoro: false, tasks: ['Journaling', 'Lights out by 10:30 PM'] }
  ],
  Sunday: [
    { id: 'sun-1', category: 'spiritual', time: '9:00 AM - 12:30 PM', title: 'Church & Worship', desc: 'Sabbath morning.', hasPomodoro: false, tasks: ['Attend Church', 'Engage in community worship'] },
    { id: 'sun-2', category: 'break', time: '12:30 PM - 2:00 PM', title: 'Sunday Lunch', desc: 'Family time.', hasPomodoro: false, tasks: ['Big family lunch'] },
    { id: 'sun-3', category: 'break', time: '2:00 PM - 4:30 PM', title: 'Sabbath Rest', desc: 'Recharge fully.', hasPomodoro: false, tasks: ['Take a nap', 'Read a non-school book', 'Relax'] },
    { id: 'sun-4', category: 'medical', time: '4:30 PM - 6:30 PM', title: 'Medical Tests Refresher', desc: 'Light review.', hasPomodoro: true, tasks: ['Light review of flashcards for both Med Tests', 'Organize notes for Monday classes'] },
    { id: 'sun-5', category: 'break', time: '6:30 PM - 8:00 PM', title: 'Dinner', desc: 'Eat.', hasPomodoro: false, tasks: ['Dinner'] },
    { id: 'sun-6', category: 'sat', time: '8:00 PM - 9:45 PM', title: 'SAT Planning', desc: 'Set up the week.', hasPomodoro: false, tasks: ['Review Error Log from the entire week', 'Identify #1 weakness to target next week', 'Log final Sunday speed score'] },
    { id: 'sun-7', category: 'spiritual', time: '9:45 PM - 10:30 PM', title: 'Pray & Sleep', desc: 'Ready for Monday.', hasPomodoro: false, tasks: ['Pray for the upcoming week', 'Lights out by 10:30 PM'] }
  ]
};

const CATEGORY_STYLES = {
  sat: { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-800', icon: 'text-blue-600' },
  school: { bg: 'bg-emerald-50', border: 'border-emerald-200', text: 'text-emerald-800', icon: 'text-emerald-600' },
  medical: { bg: 'bg-rose-50', border: 'border-rose-200', text: 'text-rose-800', icon: 'text-rose-600' },
  spiritual: { bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-800', icon: 'text-amber-600' },
  apps: { bg: 'bg-purple-50', border: 'border-purple-200', text: 'text-purple-800', icon: 'text-purple-600' },
  break: { bg: 'bg-slate-50', border: 'border-slate-200', text: 'text-slate-800', icon: 'text-slate-600' },
};

const getCategoryIcon = (category, className) => {
  switch(category) {
    case 'sat': return <BookOpen className={className} />;
    case 'school': return <BookOpen className={className} />;
    case 'medical': return <Stethoscope className={className} />;
    case 'spiritual': return <Church className={className} />;
    case 'apps': return <ListTodo className={className} />;
    case 'break': return <Coffee className={className} />;
    default: return <Sun className={className} />;
  }
};

// --- MAIN APP COMPONENT ---
export default function App() {
  const [activeView, setActiveView] = useState('schedule');
  const [activeDayIndex, setActiveDayIndex] = useState(0);
  
  // State: Completed Tasks
  const [completedTasks, setCompletedTasks] = useState({});
  
  // State: AI Tools
  const [doctorName, setDoctorName] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [emailDraft, setEmailDraft] = useState('');
  const [isEmailLoading, setIsEmailLoading] = useState(false);

  const [prayerFeeling, setPrayerFeeling] = useState('');
  const [devotionalDraft, setDevotionalDraft] = useState('');
  const [isDevotionalLoading, setIsDevotionalLoading] = useState(false);
  
  // New AI Tools State
  const [satQuestion, setSatQuestion] = useState('');
  const [satExplanation, setSatExplanation] = useState('');
  const [isSatLoading, setIsSatLoading] = useState(false);

  const [medicalTopic, setMedicalTopic] = useState('');
  const [medicalQuiz, setMedicalQuiz] = useState('');
  const [isMedicalLoading, setIsMedicalLoading] = useState(false);

  // State: SAT Speed Scores (Out of 100)
  const [satScores, setSatScores] = useState({
    Monday: { math: '', rw: '' },
    Tuesday: { math: '', rw: '' },
    Wednesday: { math: '', rw: '' },
    Thursday: { math: '', rw: '' },
    Friday: { math: '', rw: '' },
    Saturday: { math: '', rw: '' },
    Sunday: { math: '', rw: '' }
  });

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const savedTasks = localStorage.getItem('sommy_tasks');
      const savedScores = localStorage.getItem('sommy_scores');
      if (savedTasks) setCompletedTasks(JSON.parse(savedTasks));
      if (savedScores) setSatScores(JSON.parse(savedScores));
    } catch (e) {
      console.error("Failed to load state", e);
    }
  }, []);

  // Save to localStorage when state changes
  useEffect(() => {
    localStorage.setItem('sommy_tasks', JSON.stringify(completedTasks));
  }, [completedTasks]);

  useEffect(() => {
    localStorage.setItem('sommy_scores', JSON.stringify(satScores));
  }, [satScores]);

  // Pomodoro State
  const [pomodoro, setPomodoro] = useState({
    isVisible: false,
    taskName: '',
    timeLeft: 25 * 60,
    isActive: false,
    mode: 'work', // 'work' | 'break'
    workDuration: 25, // 25 or 50
  });

  const timerRef = useRef(null);

  const toggleTask = (taskId) => {
    setCompletedTasks(prev => ({
      ...prev,
      [taskId]: !prev[taskId]
    }));
  };

  // --- Gemini API Call Helper ---
  const generateWithGemini = async (prompt) => {
    const apiKey = ""; 
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;
    
    const fetchWithRetry = async (retries = 5, delay = 1000) => {
       try {
         const res = await fetch(url, {
           method: "POST",
           headers: { "Content-Type": "application/json" },
           body: JSON.stringify({
             contents: [{ parts: [{ text: prompt }] }],
             systemInstruction: { 
               parts: [{ text: "You are a helpful, encouraging assistant for an 11th-grade pre-med Christian student." }] 
             }
           })
         });
         
         if (!res.ok) throw new Error("API Error");
         
         const data = await res.json();
         return data.candidates?.[0]?.content?.parts?.[0]?.text || "No response generated.";
       } catch (err) {
         if (retries > 0) {
           await new Promise(r => setTimeout(r, delay));
           return fetchWithRetry(retries - 1, delay * 2);
         }
         return "Error: Failed to connect to Gemini API. Please try again later.";
       }
    };
    
    return await fetchWithRetry();
  };

  // --- AI Handlers ---
  const handleGenerateEmail = async () => {
    if (!doctorName || !specialty) return;
    setIsEmailLoading(true);
    const prompt = `Write a short, professional cold email from a dedicated 11th-grade high school student requesting to shadow Dr. ${doctorName}, who specializes in ${specialty}. The student is an aspiring pre-med student who is currently taking medical classes. Keep it concise, polite, and ready to send. Don't include brackets for the student's name, just sign off as "[Your Name]".`;
    const response = await generateWithGemini(prompt);
    setEmailDraft(response);
    setIsEmailLoading(false);
  };

  const handleGenerateDevotional = async () => {
    if (!prayerFeeling) return;
    setIsDevotionalLoading(true);
    const prompt = `Write a short, highly encouraging Christian devotional and a brief prayer tailored for an 11th-grade student who is currently feeling: "${prayerFeeling}". Include one relevant, comforting Bible verse. Keep it under 150 words total, formatted beautifully.`;
    const response = await generateWithGemini(prompt);
    setDevotionalDraft(response);
    setIsDevotionalLoading(false);
  };

  const handleExplainSAT = async () => {
    if (!satQuestion) return;
    setIsSatLoading(true);
    const prompt = `As an expert SAT tutor, explain the following concept or question step-by-step so an 11th grader can solve it faster next time: "${satQuestion}". Keep it concise, actionable, and focus on speed strategies if applicable.`;
    const response = await generateWithGemini(prompt);
    setSatExplanation(response);
    setIsSatLoading(false);
  };

  const handleGenerateMedQuiz = async () => {
    if (!medicalTopic) return;
    setIsMedicalLoading(true);
    const prompt = `As a medical science teacher, generate a quick, 3-question multiple-choice practice quiz for an 11th-grade pre-med student studying: "${medicalTopic}". Provide the answer key at the very bottom. Keep it challenging but appropriate for high school level.`;
    const response = await generateWithGemini(prompt);
    setMedicalQuiz(response);
    setIsMedicalLoading(false);
  };

  // Pomodoro Logic
  const startPomodoro = (taskName) => {
    setPomodoro({
      isVisible: true,
      taskName,
      timeLeft: pomodoro.workDuration * 60,
      isActive: false,
      mode: 'work',
      workDuration: pomodoro.workDuration
    });
  };

  const toggleTimer = () => {
    setPomodoro(prev => ({ ...prev, isActive: !prev.isActive }));
  };

  const setTimerMode = (workDuration) => {
    setPomodoro(prev => ({
      ...prev,
      workDuration,
      timeLeft: workDuration * 60,
      isActive: false,
      mode: 'work'
    }));
  };

  const switchSession = () => {
    setPomodoro(prev => {
      const isCurrentlyWork = prev.mode === 'work';
      const breakTime = prev.workDuration === 25 ? 5 : 10;
      return {
        ...prev,
        mode: isCurrentlyWork ? 'break' : 'work',
        timeLeft: (isCurrentlyWork ? breakTime : prev.workDuration) * 60,
        isActive: false
      };
    });
  };

  useEffect(() => {
    if (pomodoro.isActive && pomodoro.timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setPomodoro(prev => ({ ...prev, timeLeft: prev.timeLeft - 1 }));
      }, 1000);
    } else if (pomodoro.timeLeft === 0) {
      clearInterval(timerRef.current);
      switchSession();
    }
    return () => clearInterval(timerRef.current);
  }, [pomodoro.isActive, pomodoro.timeLeft]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // Calculate Progress
  const calculateDailyProgress = (day) => {
    const blocks = scheduleData[day];
    let totalTasks = 0;
    let finishedTasks = 0;
    
    blocks.forEach(block => {
      block.tasks.forEach((_, idx) => {
        totalTasks++;
        if (completedTasks[`${block.id}-${idx}`]) {
          finishedTasks++;
        }
      });
    });

    return totalTasks === 0 ? 0 : Math.round((finishedTasks / totalTasks) * 100);
  };

  // Chart Data format
  const chartData = DAYS.map(day => ({
    name: day.substring(0, 3),
    Math: parseInt(satScores[day].math) || 0,
    Reading: parseInt(satScores[day].rw) || 0
  }));

  const activeDayName = DAYS[activeDayIndex];
  const activeDayData = scheduleData[activeDayName];

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 font-sans pb-24">
      {/* Header */}
      <header className="bg-indigo-900 text-white p-6 md:p-8 shadow-md">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <div className="text-center md:text-left">
            <h1 className="text-3xl font-extrabold flex items-center justify-center md:justify-start tracking-tight">
              <Moon className="mr-3 text-amber-400 w-8 h-8" /> 
              Sommy's Productivity Planner
            </h1>
            <p className="text-indigo-200 mt-2 text-lg font-medium">
              SAT Speed • Pre-Med • Faith Focus
            </p>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-4 md:p-6 mt-2">
        
        {/* Main Navigation Tabs */}
        <div className="flex overflow-x-auto bg-white rounded-xl shadow-sm border border-slate-200 p-2 mb-8 space-x-2 scrollbar-hide">
          {[
            { id: 'schedule', label: 'Schedule', icon: Calendar },
            { id: 'analytics', label: 'Analytics', icon: BarChart3 },
            { id: 'sat-plan', label: 'SAT Speed Plan', icon: Zap },
            { id: 'ai-tools', label: 'AI Helpers', icon: Sparkles },
            { id: 'tips', label: 'Pro Tips', icon: Lightbulb }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveView(tab.id)}
              className={`px-5 py-2.5 rounded-lg font-bold text-sm transition-colors whitespace-nowrap flex items-center flex-shrink-0 ${
                activeView === tab.id
                  ? 'bg-indigo-100 text-indigo-900 border border-indigo-200'
                  : 'text-slate-600 hover:bg-slate-50 border border-transparent'
              }`}
            >
              <tab.icon className={`w-4 h-4 mr-2 ${activeView === tab.id ? 'text-indigo-600' : 'text-slate-400'}`} />
              {tab.label}
            </button>
          ))}
        </div>
        
        {/* VIEW: SCHEDULE */}
        {activeView === 'schedule' && (
          <div className="animate-fade-in">
            {/* Day Navigation */}
            <div className="flex overflow-x-auto bg-white rounded-xl shadow-sm border border-slate-200 p-2 mb-6 space-x-2 scrollbar-hide">
              {DAYS.map((day, idx) => (
                <button
                  key={day}
                  onClick={() => setActiveDayIndex(idx)}
                  className={`flex-1 min-w-[100px] px-4 py-3 rounded-lg font-bold text-sm transition-colors text-center ${
                    activeDayIndex === idx 
                      ? 'bg-indigo-100 text-indigo-900 border-b-2 border-indigo-600' 
                      : 'text-slate-500 hover:bg-slate-50'
                  }`}
                >
                  {day}
                  <div className="text-xs font-normal mt-1 opacity-70">
                    {calculateDailyProgress(day)}% Done
                  </div>
                </button>
              ))}
            </div>

            {/* Time Blocks */}
            <div className="space-y-6">
              {activeDayData.map((block) => {
                const style = CATEGORY_STYLES[block.category];
                return (
                  <div key={block.id} className={`bg-white rounded-2xl p-5 shadow-sm border-l-4 ${style.border} hover:shadow-md transition-shadow`}>
                    <div className="flex flex-col md:flex-row justify-between md:items-start gap-4">
                      
                      {/* Left: Time & Icon */}
                      <div className="md:w-1/4 flex items-center md:items-start space-x-3">
                        <div className={`p-3 rounded-xl ${style.bg}`}>
                          {getCategoryIcon(block.category, `w-6 h-6 ${style.icon}`)}
                        </div>
                        <div className="font-bold text-slate-700 pt-1">
                          {block.time}
                        </div>
                      </div>

                      {/* Right: Content & Checklist */}
                      <div className="md:w-3/4">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className={`text-xl font-bold ${style.text}`}>{block.title}</h3>
                            <p className="text-slate-500 text-sm mb-4">{block.desc}</p>
                          </div>
                          {block.hasPomodoro && (
                            <button 
                              onClick={() => startPomodoro(block.title)}
                              className="flex items-center text-xs font-bold px-3 py-1.5 bg-indigo-50 text-indigo-700 rounded-lg border border-indigo-100 hover:bg-indigo-100 transition-colors shadow-sm h-fit"
                            >
                              <Clock className="w-3.5 h-3.5 mr-1" /> Pomodoro
                            </button>
                          )}
                        </div>

                        {/* Checklist */}
                        <div className="space-y-2">
                          {block.tasks.map((task, idx) => {
                            const taskId = `${block.id}-${idx}`;
                            const isChecked = completedTasks[taskId] || false;
                            return (
                              <div 
                                key={taskId} 
                                onClick={() => toggleTask(taskId)}
                                className={`flex items-start p-3 rounded-lg cursor-pointer transition-colors border ${isChecked ? 'bg-slate-50 border-slate-100' : 'bg-white border-slate-100 hover:bg-slate-50'}`}
                              >
                                {isChecked ? (
                                  <CheckSquare className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                                ) : (
                                  <Square className="w-5 h-5 text-slate-300 mt-0.5 flex-shrink-0" />
                                )}
                                <span className={`ml-3 ${isChecked ? 'line-through text-slate-400' : 'text-slate-700 font-medium'}`}>
                                  {task}
                                </span>
                              </div>
                            );
                          })}
                        </div>

                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* VIEW: ANALYTICS */}
        {activeView === 'analytics' && (
          <div className="animate-fade-in space-y-8">
            
            {/* Top Row: Productivity Bars */}
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200">
              <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center">
                <CheckCircle className="mr-3 text-emerald-500" /> Weekly Productivity Completion
              </h2>
              <div className="space-y-4">
                {DAYS.map(day => {
                  const pct = calculateDailyProgress(day);
                  return (
                    <div key={day} className="flex items-center">
                      <div className="w-24 font-bold text-slate-600 text-sm">{day}</div>
                      <div className="flex-1 mx-4 bg-slate-100 rounded-full h-4 overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-emerald-400 to-emerald-600 transition-all duration-500"
                          style={{ width: `${pct}%` }}
                        ></div>
                      </div>
                      <div className="w-12 text-right font-bold text-slate-700 text-sm">{pct}%</div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Row: SAT Speed Tracking */}
            <div className="grid md:grid-cols-2 gap-8">
              
              {/* Input Form */}
              <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200 flex flex-col">
                <h2 className="text-2xl font-bold text-slate-800 mb-2 flex items-center">
                  <BookOpen className="mr-3 text-blue-500" /> Log SAT Speed Scores
                </h2>
                <p className="text-slate-500 text-sm mb-6">Track your speed/accuracy score for the CB Question Bank drills.</p>
                
                <div className="space-y-4 overflow-y-auto flex-1 pr-2 scrollbar-hide" style={{ maxHeight: '350px' }}>
                  {DAYS.map(day => (
                    <div key={`input-${day}`} className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex flex-col sm:flex-row gap-4 items-center">
                      <div className="font-bold text-slate-700 w-full sm:w-28">{day}</div>
                      <div className="flex gap-2 w-full">
                        <div className="flex-1">
                          <label className="text-xs font-bold text-slate-500 mb-1 block uppercase tracking-wider">Math</label>
                          <input 
                            type="number" 
                            min="0" max="100"
                            value={satScores[day].math}
                            onChange={(e) => setSatScores({...satScores, [day]: {...satScores[day], math: e.target.value}})}
                            className="w-full p-2 rounded-lg bg-white border border-slate-200 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                            placeholder="Score"
                          />
                        </div>
                        <div className="flex-1">
                          <label className="text-xs font-bold text-slate-500 mb-1 block uppercase tracking-wider">R&W</label>
                          <input 
                            type="number" 
                            min="0" max="100"
                            value={satScores[day].rw}
                            onChange={(e) => setSatScores({...satScores, [day]: {...satScores[day], rw: e.target.value}})}
                            className="w-full p-2 rounded-lg bg-white border border-slate-200 text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                            placeholder="Score"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Chart */}
              <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200 flex flex-col min-h-[450px]">
                <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center">
                  <BarChart3 className="mr-3 text-indigo-500" /> Speed Improvement Chart
                </h2>
                <div className="flex-1 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData} margin={{ top: 10, right: 10, bottom: 10, left: -20 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                      <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
                      <YAxis domain={[0, 100]} tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
                      <Tooltip 
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                      />
                      <Legend wrapperStyle={{ paddingTop: '20px' }} />
                      <Line type="monotone" name="Math Speed" dataKey="Math" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4, fill: '#3b82f6', strokeWidth: 2 }} activeDot={{ r: 6 }} />
                      <Line type="monotone" name="Reading Speed" dataKey="Reading" stroke="#f43f5e" strokeWidth={3} dot={{ r: 4, fill: '#f43f5e', strokeWidth: 2 }} activeDot={{ r: 6 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* VIEW: SAT SPEED PLAN */}
        {activeView === 'sat-plan' && (
          <div className="animate-fade-in space-y-8">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-slate-800 flex items-center justify-center">
                <Zap className="mr-3 text-yellow-500 w-7 h-7" /> 
                5-Day SAT Speed & Accuracy Plan
              </h2>
              <p className="text-slate-500 mt-2">Use this during your daily SAT Blocks to master pacing using the CB Question Bank.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Day 1 */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                <h3 className="text-lg font-bold text-slate-800 mb-3 flex items-center border-b pb-2">
                  <Calendar className="mr-2 text-blue-500 w-5 h-5" /> Day 1: Baseline & Timing
                </h3>
                <ul className="text-sm text-slate-700 space-y-3">
                  <li><strong className="text-indigo-600">Warm-Up (10m):</strong> 5 R&W, 5 Math untimed.</li>
                  <li><strong className="text-indigo-600">Drill 1 - R&W (25m):</strong> Pull 27 CB Bank questions. Max 50s per question. Skip if stuck after 40s!</li>
                  <li><strong className="text-indigo-600">Drill 2 - Math (25m):</strong> Pull 22 CB Bank questions. Skip long algebra initially.</li>
                  <li><strong className="text-indigo-600">Review (20m):</strong> Create Error Log. Why were you slow? (Misread, overthought, etc.)</li>
                </ul>
              </div>

              {/* Day 2 */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                <h3 className="text-lg font-bold text-slate-800 mb-3 flex items-center border-b pb-2">
                  <Calendar className="mr-2 text-blue-500 w-5 h-5" /> Day 2: Speed Reading
                </h3>
                <ul className="text-sm text-slate-700 space-y-3">
                  <li><strong className="text-indigo-600">Drill 1 - Grammar (15m):</strong> 20 Qs. Target: 45s per question.</li>
                  <li><strong className="text-indigo-600">Drill 2 - Reading (12m):</strong> 12 Qs. Read question first, scan for answer. Don't reread the whole passage.</li>
                  <li><strong className="text-indigo-600">Drill 3 - Math Wins (15m):</strong> 15 easy-medium math questions.</li>
                  <li><strong className="text-indigo-600">Review (15m):</strong> Write down 3 patterns slowing you down.</li>
                </ul>
              </div>

              {/* Day 3 */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                <h3 className="text-lg font-bold text-slate-800 mb-3 flex items-center border-b pb-2">
                  <Calendar className="mr-2 text-blue-500 w-5 h-5" /> Day 3: Math Shortcuts
                </h3>
                <ul className="text-sm text-slate-700 space-y-3">
                  <li><strong className="text-indigo-600">Warm-Up (10m):</strong> Mental math (percents, fractions).</li>
                  <li><strong className="text-indigo-600">Drill 1 - Algebra (20m):</strong> 15 Qs. Focus on plug-in answers & eliminating wrong choices.</li>
                  <li><strong className="text-indigo-600">Drill 2 - Hard Qs (20m):</strong> 10 Qs. Try for 30s {'>'} skip if stuck. Learning to skip is key!</li>
                  <li><strong className="text-indigo-600">Review (20m):</strong> Record time spent per problem type.</li>
                </ul>
              </div>

              {/* Day 4 */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                <h3 className="text-lg font-bold text-slate-800 mb-3 flex items-center border-b pb-2">
                  <Calendar className="mr-2 text-blue-500 w-5 h-5" /> Day 4: Mixed Simulation
                </h3>
                <ul className="text-sm text-slate-700 space-y-3">
                  <li><strong className="text-indigo-600">Mod 1 - R&W (32m):</strong> 27 questions. Checkpoints: Q10 at 10m, Q20 at 20m.</li>
                  <li><strong className="text-indigo-600">Break (5m):</strong> Breathe.</li>
                  <li><strong className="text-indigo-600">Mod 2 - Math (35m):</strong> 22 questions. Easy Qs first, medium second, hard last.</li>
                  <li><strong className="text-indigo-600">Review (20m):</strong> Circle questions that took {'>'} 90s. Find faster methods.</li>
                </ul>
              </div>

              {/* Day 5 & Checklist */}
              <div className="md:col-span-2 grid md:grid-cols-2 gap-6">
                <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100">
                  <h3 className="text-lg font-bold text-indigo-900 mb-3 flex items-center border-b border-indigo-200 pb-2">
                    <Target className="mr-2 text-indigo-600 w-5 h-5" /> Day 5: Full Strategy Sim
                  </h3>
                  <ul className="text-sm text-indigo-800 space-y-3">
                    <li><strong className="text-indigo-900">Custom Gauntlet (90m):</strong> Pull a full test equivalent from the CB Bank. Exact timing, no phone.</li>
                    <li><strong className="text-indigo-900">Post-Test Analysis (30m):</strong> Check your metrics!</li>
                    <li className="flex items-center space-x-4 pt-2">
                      <span className="bg-white px-2 py-1 rounded shadow-sm text-xs font-bold">🎯 80%+ Accuracy</span>
                      <span className="bg-white px-2 py-1 rounded shadow-sm text-xs font-bold">⏱️ {'<'} 1m / Question</span>
                      <span className="bg-white px-2 py-1 rounded shadow-sm text-xs font-bold">⏭️ {'<'} 5 Skipped</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-yellow-50 p-6 rounded-2xl border border-yellow-100">
                  <h3 className="text-lg font-bold text-yellow-900 mb-3 flex items-center border-b border-yellow-200 pb-2">
                    <Clock className="mr-2 text-yellow-600 w-5 h-5" /> Final Strategy Checklist
                  </h3>
                  <ul className="text-sm text-yellow-800 space-y-2">
                    <li className="flex items-start"><CheckCircle className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0 text-yellow-600" /> <strong>Skip Aggressively:</strong> Max 60-70s first pass.</li>
                    <li className="flex items-start"><CheckCircle className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0 text-yellow-600" /> <strong>Easy First:</strong> Build points quickly.</li>
                    <li className="flex items-start"><CheckCircle className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0 text-yellow-600" /> <strong>Eliminate:</strong> 2 choices are usually obviously wrong.</li>
                    <li className="flex items-start"><CheckCircle className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0 text-yellow-600" /> <strong>Keep Moving:</strong> Momentum improves score!</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW: AI TOOLS */}
        {activeView === 'ai-tools' && (
          <div className="animate-fade-in space-y-8">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-slate-800 flex items-center justify-center">
                <Sparkles className="mr-3 text-indigo-500 w-7 h-7" /> 
                Gemini AI Helpers
              </h2>
              <p className="text-slate-500 mt-2">Tools designed to save you time and keep you encouraged during break.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Email Generator Card */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center">
                  <Mail className="mr-2 text-blue-500" /> Cold Email Drafter
                </h3>
                <p className="text-sm text-slate-600 mb-4">
                  Struggling to write emails to doctors for shadowing? Let AI write a professional draft for you.
                </p>
                
                <div className="space-y-3 mb-4">
                  <input 
                    type="text" 
                    placeholder="Doctor's Name (e.g., Dr. Smith)" 
                    value={doctorName}
                    onChange={(e) => setDoctorName(e.target.value)}
                    className="w-full p-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <input 
                    type="text" 
                    placeholder="Specialty (e.g., Pediatrics, Cardiology)" 
                    value={specialty}
                    onChange={(e) => setSpecialty(e.target.value)}
                    className="w-full p-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <button 
                  onClick={handleGenerateEmail}
                  disabled={isEmailLoading || !doctorName || !specialty}
                  className="w-full flex items-center justify-center py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-50 transition-colors"
                >
                  {isEmailLoading ? <Loader2 className="w-5 h-5 mr-2 animate-spin" /> : <Sparkles className="w-5 h-5 mr-2" />}
                  ✨ Generate Email Draft
                </button>

                {emailDraft && (
                  <div className="mt-4 p-4 bg-slate-50 border border-slate-100 rounded-lg">
                    <p className="text-sm text-slate-800 whitespace-pre-wrap">{emailDraft}</p>
                  </div>
                )}
              </div>

              {/* Devotional Generator Card */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center">
                  <BookHeart className="mr-2 text-rose-500" /> Daily Encouragement
                </h3>
                <p className="text-sm text-slate-600 mb-4">
                  Tell Gemini how you're feeling today to get a personalized Bible verse, devotional, and short prayer.
                </p>
                
                <div className="space-y-3 mb-4">
                  <textarea 
                    placeholder="How are you feeling? (e.g., 'Anxious about my SAT timing', 'Exhausted but determined')" 
                    value={prayerFeeling}
                    onChange={(e) => setPrayerFeeling(e.target.value)}
                    rows="3"
                    className="w-full p-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-400 resize-none"
                  />
                </div>

                <button 
                  onClick={handleGenerateDevotional}
                  disabled={isDevotionalLoading || !prayerFeeling}
                  className="w-full flex items-center justify-center py-3 bg-rose-500 text-white rounded-lg font-medium hover:bg-rose-600 disabled:opacity-50 transition-colors"
                >
                  {isDevotionalLoading ? <Loader2 className="w-5 h-5 mr-2 animate-spin" /> : <Send className="w-5 h-5 mr-2" />}
                  ✨ Generate Devotional
                </button>

                {devotionalDraft && (
                  <div className="mt-4 p-4 bg-rose-50 border border-rose-100 rounded-lg">
                    <p className="text-sm text-slate-800 whitespace-pre-wrap leading-relaxed">{devotionalDraft}</p>
                  </div>
                )}
              </div>

              {/* SAT Concept Explainer Card */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center">
                  <HelpCircle className="mr-2 text-yellow-500" /> SAT Speed Explainer
                </h3>
                <p className="text-sm text-slate-600 mb-4">
                  Stuck on a College Board question? Paste the concept or question to get a fast, speed-focused breakdown.
                </p>
                
                <div className="space-y-3 mb-4">
                  <textarea 
                    placeholder="Paste the question or concept here (e.g., 'How to quickly solve systems of equations with no solution?')" 
                    value={satQuestion}
                    onChange={(e) => setSatQuestion(e.target.value)}
                    rows="3"
                    className="w-full p-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-yellow-400 resize-none"
                  />
                </div>

                <button 
                  onClick={handleExplainSAT}
                  disabled={isSatLoading || !satQuestion}
                  className="w-full flex items-center justify-center py-3 bg-yellow-500 text-white rounded-lg font-medium hover:bg-yellow-600 disabled:opacity-50 transition-colors"
                >
                  {isSatLoading ? <Loader2 className="w-5 h-5 mr-2 animate-spin" /> : <Sparkles className="w-5 h-5 mr-2" />}
                  ✨ Explain for Speed
                </button>

                {satExplanation && (
                  <div className="mt-4 p-4 bg-yellow-50 border border-yellow-100 rounded-lg">
                    <p className="text-sm text-slate-800 whitespace-pre-wrap leading-relaxed">{satExplanation}</p>
                  </div>
                )}
              </div>

              {/* Medical Flash Quiz Card */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center">
                  <Activity className="mr-2 text-emerald-500" /> Medical Flash Quiz
                </h3>
                <p className="text-sm text-slate-600 mb-4">
                  Test your medical knowledge! Enter a topic from your notes, and Gemini will generate a quick 3-question quiz.
                </p>
                
                <div className="space-y-3 mb-4">
                  <input 
                    type="text" 
                    placeholder="Topic (e.g., 'Cardiovascular System', 'Cranial Nerves')" 
                    value={medicalTopic}
                    onChange={(e) => setMedicalTopic(e.target.value)}
                    className="w-full p-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <button 
                  onClick={handleGenerateMedQuiz}
                  disabled={isMedicalLoading || !medicalTopic}
                  className="w-full flex items-center justify-center py-3 bg-emerald-500 text-white rounded-lg font-medium hover:bg-emerald-600 disabled:opacity-50 transition-colors"
                >
                  {isMedicalLoading ? <Loader2 className="w-5 h-5 mr-2 animate-spin" /> : <Sparkles className="w-5 h-5 mr-2" />}
                  ✨ Generate Practice Quiz
                </button>

                {medicalQuiz && (
                  <div className="mt-4 p-4 bg-emerald-50 border border-emerald-100 rounded-lg max-h-60 overflow-y-auto">
                    <p className="text-sm text-slate-800 whitespace-pre-wrap leading-relaxed">{medicalQuiz}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* VIEW: PRO TIPS */}
        {activeView === 'tips' && (
          <div className="grid gap-6 md:grid-cols-2 animate-fade-in">
            <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100 shadow-sm">
              <h3 className="text-xl font-bold text-blue-900 mb-3 flex items-center">
                <Heart className="mr-2 text-blue-600 w-5 h-5" /> Faith Over Anxiety
              </h3>
              <p className="text-blue-800 text-sm leading-relaxed">
                The SAT, GPA pressure, and med internships are stressful. Use journaling to cast your anxieties on Him (1 Peter 5:7). Your worth is found in God, not your test scores.
              </p>
            </div>
            <div className="bg-red-50 p-6 rounded-2xl border border-red-100 shadow-sm">
              <h3 className="text-xl font-bold text-red-900 mb-3 flex items-center">
                <BookOpen className="mr-2 text-red-600 w-5 h-5" /> The SAT "Skip" Strategy
              </h3>
              <p className="text-red-800 text-sm leading-relaxed">
                To fix your timing issue, practice skipping. If a question takes {'>'} 45s and you have no idea, guess, flag it, and move on. Don't let a hard question steal time!
              </p>
            </div>
            <div className="bg-teal-50 p-6 rounded-2xl border border-teal-100 shadow-sm">
              <h3 className="text-xl font-bold text-teal-900 mb-3 flex items-center">
                <Stethoscope className="mr-2 text-teal-600 w-5 h-5" /> Shadowing Persistence
              </h3>
              <p className="text-teal-800 text-sm leading-relaxed">
                Doctors are incredibly busy. If you email 10 doctors, you might get 1 yes. Don't get discouraged—pray for the right doors to open and keep sending polite emails!
              </p>
            </div>
            <div className="bg-purple-50 p-6 rounded-2xl border border-purple-100 shadow-sm">
              <h3 className="text-xl font-bold text-purple-900 mb-3 flex items-center">
                <AlertTriangle className="mr-2 text-purple-600 w-5 h-5" /> Burnout Warning
              </h3>
              <p className="text-purple-800 text-sm leading-relaxed">
                You are tackling a LOT. If you hit Thursday and feel exhausted, take the "School Grind" block off and sleep. Protecting mental/spiritual peace is more important.
              </p>
            </div>
          </div>
        )}
      </main>

      {/* Floating Pomodoro Timer */}
      {pomodoro.isVisible && (
        <div className="fixed bottom-4 right-4 md:bottom-8 md:right-8 w-80 bg-slate-900 text-white rounded-2xl shadow-2xl overflow-hidden border border-slate-700 z-50 animate-fade-in">
          <div className="p-4 bg-slate-800 flex justify-between items-center border-b border-slate-700">
            <h3 className="font-bold flex items-center text-sm truncate pr-2">
              <Clock className="w-4 h-4 mr-2 text-amber-400 flex-shrink-0" />
              <span className="truncate">{pomodoro.taskName || 'Focus Timer'}</span>
            </h3>
            <button 
              onClick={() => setPomodoro(prev => ({ ...prev, isVisible: false, isActive: false }))}
              className="text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          
          <div className="p-6 text-center">
            <div className={`text-xs font-bold uppercase tracking-wider mb-2 ${pomodoro.mode === 'work' ? 'text-blue-400' : 'text-emerald-400'}`}>
              {pomodoro.mode === 'work' ? 'Focus Session' : 'Break Time'}
            </div>
            <div className="text-5xl font-mono font-light mb-6 tracking-tight">
              {formatTime(pomodoro.timeLeft)}
            </div>
            
            <div className="flex justify-center space-x-4 mb-6">
              <button 
                onClick={toggleTimer}
                className={`p-4 rounded-full flex items-center justify-center transition-colors shadow-lg ${pomodoro.isActive ? 'bg-amber-500 hover:bg-amber-600 text-white' : 'bg-indigo-600 hover:bg-indigo-700 text-white'}`}
              >
                {pomodoro.isActive ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
              </button>
              <button 
                onClick={switchSession}
                className="p-4 rounded-full bg-slate-700 hover:bg-slate-600 text-white transition-colors flex items-center justify-center"
              >
                <RefreshCw className="w-6 h-6" />
              </button>
            </div>

            <div className="flex justify-center space-x-2 border-t border-slate-700 pt-4">
              <button 
                onClick={() => setTimerMode(25)}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors ${pomodoro.workDuration === 25 ? 'bg-slate-700 text-white' : 'text-slate-400 hover:bg-slate-800'}`}
              >
                25 / 5
              </button>
              <button 
                onClick={() => setTimerMode(50)}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors ${pomodoro.workDuration === 50 ? 'bg-slate-700 text-white' : 'text-slate-400 hover:bg-slate-800'}`}
              >
                50 / 10
              </button>
            </div>
          </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{__html: `
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        .animate-fade-in { animation: fadeIn 0.3s ease-out; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
      `}} />
    </div>
  );
}
