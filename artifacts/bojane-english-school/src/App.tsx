import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ArrowDownRight, ArrowRight, BookOpen, Check, ChevronDown, Clock3, GraduationCap, Leaf, Mail, MapPin, Menu, MessageCircle, MoveUpRight, NotebookPen, Phone, PlayCircle, Quote, Sparkles, Users, X } from 'lucide-react';
import academyLogoSquare from '@assets/IMG-20240911-WA0004_1786447804550.jpg';
import academyLogoWide from '@assets/IMG-20240911-WA0018_1786447804551.jpg';
import teacherNarona from '@assets/457629701_394915976961572_3800757307455215411_n_1786447954804.jpg';
import classroomBoard from '@assets/IMG-20240911-WA0001_1786448048837.jpg';
import classroomTables from '@assets/IMG-20240911-WA0006_1786448048837.jpg';
import learningMaterials from '@assets/IMG-20240911-WA0009_1786448048838.jpg';
import lettersActivity from '@assets/IMG-20240911-WA0011_1786448048839.jpg';
import studentsOne from '@assets/IMG-20240911-WA0019_1786448048840.jpg';
import studentsTwo from '@assets/IMG-20240911-WA0022_1786448048841.jpg';
import studentsThree from '@assets/IMG-20240911-WA0023_1786448048841.jpg';
import colorsLesson from '@assets/IMG-20240911-WA0033_1786448048842.jpg';
import classroomWide from '@assets/IMG-20240911-WA0037_1786448048842.jpg';
import classroomVideo from '@assets/VID-20240911-WA0003_1786448048844.mp4';
import activityVideo from '@assets/VID-20240911-WA0004_1786448048844.mp4';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { Route, Switch, useLocation, Router as WouterRouter } from 'wouter';

const queryClient = new QueryClient();

const SCHOOL = {
  name: 'Anglicus Academy',
  email: 'hello@anglicusacademy.mk',
  phone: '+389 70 245 618',
  location: 'Bojane, Saraj · Skopje',
};

const courses = [
  {
    number: '01',
    title: 'Little speakers',
    age: 'Ages 6–9',
    description: 'Songs, stories, games and just enough structure to make English feel like a place they already belong.',
    details: ['Small groups of 5–8', '2 × 45 minutes each week', 'Speaking from the first lesson'],
    color: 'bg-[#e9c875]',
    icon: Sparkles,
  },
  {
    number: '02',
    title: 'Brave talkers',
    age: 'Ages 10–14',
    description: 'A practical, lively class for building vocabulary, school confidence and the courage to say the sentence out loud.',
    details: ['Small groups of 6–10', '2 × 60 minutes each week', 'CEFR-informed progress'],
    color: 'bg-[#d98a6c]',
    icon: Users,
  },
  {
    number: '03',
    title: 'Confident students',
    age: 'Ages 15–18',
    description: 'Confident English for secondary school students — conversation, writing and vocabulary for school and the world beyond it.',
    details: ['Small groups of 6–10', '2 × 60 minutes each week', 'Conversation-led lessons'],
    color: 'bg-[#8aa89d]',
    icon: NotebookPen,
  },
];

const faqs = [
  ['Do I need to know my level before I enrol?', 'Not at all. We start with a friendly, no-pressure conversation and a short activity so we can find the right group together.'],
  ['How many learners are in a group?', 'Most groups have between 5 and 10 learners. That gives everyone a turn to speak, while keeping the room warm and social.'],
  ['Where are lessons held?', 'Lessons take place in our bright classroom in Bojane, Saraj. We will share the exact meeting point when we confirm your enquiry.'],
  ['What happens if my child misses a lesson?', 'Send us a message and we will help them catch up with the key words and activities. The goal is progress, not pressure.'],
];

const galleryPhotos = [
  { src: studentsOne, alt: 'School students learning together at Anglicus Academy', label: 'Learning together' },
  { src: studentsTwo, alt: 'Students working in their English classroom', label: 'A room full of energy' },
  { src: studentsThree, alt: 'Students smiling during an English lesson', label: 'Ready to participate' },
  { src: classroomBoard, alt: 'Smart classroom board and Anglicus Academy wall sign', label: 'Learn with confidence' },
  { src: lettersActivity, alt: 'Young learner practising letters with colourful learning pieces', label: 'Learning by doing' },
  { src: learningMaterials, alt: 'English learning games, letter cards and classroom materials', label: 'Tools for curious minds' },
  { src: colorsLesson, alt: 'English colours lesson displayed on the classroom smart board', label: 'English in real life' },
  { src: classroomWide, alt: 'Bright Anglicus Academy classroom prepared for lessons', label: 'Our classroom' },
  { src: classroomTables, alt: 'Bright classroom with colourful student desks', label: 'A place to belong' },
];

function Logo({ light = false }: { light?: boolean }) {
  return (
    <div className={`rounded-xl bg-white p-1 shadow-sm ${light ? 'ring-1 ring-[#f8f1df]/20' : ''}`} data-testid="brand-logo">
      <img src={academyLogoWide} alt="Anglicus Academy — Learn English today!" className="hidden h-12 w-40 object-contain sm:block sm:h-14 sm:w-44" />
      <img src={academyLogoSquare} alt="Anglicus Academy — Learn English today!" className="h-12 w-12 object-contain sm:hidden" />
    </div>
  );
}

function SectionIntro({ label, title, children, light = false }: { label: string; title: string; children: ReactNode; light?: boolean }) {
  return (
    <div className={`max-w-2xl ${light ? 'text-[#f8f1df]' : ''}`}>
      <p className={`eyebrow mb-5 ${light ? 'text-[#e9c875]' : 'text-[#d96f57]'}`}>{label}</p>
      <h2 className="font-display text-4xl leading-[.98] tracking-[-.035em] sm:text-5xl lg:text-[4.35rem]">{title}</h2>
      <p className={`mt-6 max-w-xl text-[1.02rem] leading-7 ${light ? 'text-[#d7ded5]' : 'text-[#5f6d68]'}`}>{children}</p>
    </div>
  );
}

function BojaneMark() {
  return (
    <svg viewBox="0 0 500 410" aria-hidden="true" className="h-full w-full">
      <path d="M44 312C106 274 143 269 211 279c55 8 117 5 211-38" fill="none" stroke="#d96f57" strokeLinecap="round" strokeWidth="3" />
      <path d="M26 340c68-27 126-30 193-18 58 10 116 8 251-29" fill="none" stroke="#e9c875" strokeLinecap="round" strokeWidth="14" />
      <path d="M54 278c51-46 91-60 123-59 34 1 60 37 92 34 30-3 57-45 92-49 28-3 56 17 90 7" fill="none" stroke="#27464a" strokeLinecap="round" strokeWidth="8" />
      <path d="M286 224c-9-44 1-81 32-112" fill="none" stroke="#27464a" strokeLinecap="round" strokeWidth="7" />
      <path d="M300 166c27-6 43-19 53-40M296 189c-26-9-44-24-52-42M313 139c-2-19 4-35 16-48" fill="none" stroke="#87a99a" strokeLinecap="round" strokeWidth="6" />
      <circle cx="112" cy="117" r="46" fill="#e9c875" />
      <circle cx="112" cy="117" r="46" fill="none" stroke="#27464a" strokeDasharray="2 9" strokeLinecap="round" strokeWidth="3" />
      <path d="M102 113h20M112 103v20" stroke="#27464a" strokeLinecap="round" strokeWidth="5" />
      <path d="M83 362c83-10 171-7 277-33" fill="none" stroke="#27464a" strokeLinecap="round" strokeWidth="2" />
    </svg>
  );
}

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    document.title = 'Anglicus Academy | English for school students';
    const description = 'Practical, confidence-building English courses for school students in Bojane, Saraj, Skopje.';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) { meta = document.createElement('meta'); meta.setAttribute('name', 'description'); document.head.appendChild(meta); }
    meta.setAttribute('content', description);
    const ogTitle = document.querySelector('meta[property="og:title"]') ?? document.createElement('meta');
    ogTitle.setAttribute('property', 'og:title'); ogTitle.setAttribute('content', 'Anglicus Academy | English for school students'); document.head.appendChild(ogTitle);
    const ogDescription = document.querySelector('meta[property="og:description"]') ?? document.createElement('meta');
    ogDescription.setAttribute('property', 'og:description'); ogDescription.setAttribute('content', description); document.head.appendChild(ogDescription);
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get('name') ?? '');
    const age = String(form.get('age') ?? '');
    const message = String(form.get('message') ?? '');
    const subject = encodeURIComponent(`Enquiry for ${name} — Anglicus Academy`);
    const body = encodeURIComponent(`Hello Anglicus Academy,\n\nMy name is ${name}.\nI am enquiring about: ${age}.\n\n${message}\n\nSent from the website.`);
    setSent(true);
    window.location.href = `mailto:${SCHOOL.email}?subject=${subject}&body=${body}`;
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell bg-[#f5efdf] text-[#27464a]">
      <header className={`nav-wrap fixed inset-x-0 top-0 z-50 ${scrolled ? 'scrolled' : ''}`}>
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-12" aria-label="Main navigation">
          <a href="#top" onClick={closeMenu} data-testid="link-home"><Logo /></a>
          <div className="hidden items-center gap-8 md:flex">
            <a className="underline-link text-sm font-semibold" href="#courses" data-testid="link-courses">Courses</a>
            <a className="underline-link text-sm font-semibold" href="#approach" data-testid="link-approach">Our approach</a>
            <a className="underline-link text-sm font-semibold" href="#gallery" data-testid="link-gallery">Life at Anglicus</a>
            <a className="underline-link text-sm font-semibold" href="#story" data-testid="link-story">Our story</a>
            <a className="rounded-full bg-[#27464a] px-5 py-3 text-sm font-bold text-[#f8f1df] transition hover:-translate-y-0.5 hover:bg-[#d96f57] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d96f57]" href="#contact" data-testid="link-enrol-nav">Find your class <ArrowRight className="ml-2 inline-block h-4 w-4" /></a>
          </div>
          <button type="button" onClick={() => setMenuOpen((value) => !value)} className="rounded-full p-2 md:hidden" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} data-testid="button-toggle-menu">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </nav>
        {menuOpen && (
          <div className="border-t border-[#d8cdb9] bg-[#f5efdf] px-5 py-5 md:hidden">
            <div className="flex flex-col gap-4">
              {[['Courses', '#courses'], ['Life at Anglicus', '#gallery'], ['Our story', '#story'], ['Contact us', '#contact']].map(([label, href]) => (
                <a key={href} href={href} onClick={closeMenu} className="flex items-center justify-between py-1 font-semibold" data-testid={`mobile-link-${label.toLowerCase().replaceAll(' ', '-')}`}>{label}<ArrowDownRight className="h-4 w-4 text-[#d96f57]" /></a>
              ))}
            </div>
          </div>
        )}
      </header>

      <main id="top">
        <section className="relative isolate min-h-[720px] overflow-hidden px-5 pb-16 pt-36 sm:px-8 lg:min-h-[790px] lg:px-12 lg:pt-44">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_18%,#ead596_0,transparent_31%),linear-gradient(115deg,#f5efdf_0%,#f1e5cb_62%,#e5d2a7_100%)]" />
          <div className="absolute -right-28 top-36 -z-10 h-80 w-80 rounded-full border border-[#d96f57]/30 sm:right-8 sm:h-[28rem] sm:w-[28rem]" />
          <div className="absolute right-24 top-48 -z-10 h-44 w-44 rounded-full border border-[#d96f57]/30 sm:right-40 sm:h-72 sm:w-72" />
          <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.05fr_.95fr]">
            <div className="relative z-10 max-w-2xl">
              <div className="reveal mb-7 flex items-center gap-3 text-sm font-semibold">
                <span className="h-px w-10 bg-[#d96f57]" />
                 <span className="text-[#68776e]">A small academy with a big welcome</span>
              </div>
              <h1 className="reveal reveal-delay-1 font-display text-[3.7rem] leading-[.89] tracking-[-.055em] text-[#27464a] sm:text-7xl lg:text-[6.9rem]">Find your<br /><em className="font-normal text-[#d96f57]">English voice.</em></h1>
              <p className="reveal reveal-delay-2 mt-8 max-w-lg text-lg leading-8 text-[#52635f] sm:text-xl">Practical English courses for school students in Bojane — where mistakes are welcome and every new sentence is a small win.</p>
              <div className="reveal reveal-delay-3 mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a href="#contact" className="group inline-flex items-center justify-center rounded-full bg-[#d96f57] px-6 py-4 font-bold text-[#fff7e9] shadow-[0_10px_0_#b95b4b] transition hover:translate-y-0.5 hover:shadow-[0_7px_0_#b95b4b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d96f57]" data-testid="link-start-enquiry">Start with a chat <ArrowRight className="ml-3 h-5 w-5 transition group-hover:translate-x-1" /></a>
                <a href="#courses" className="inline-flex items-center justify-center gap-2 px-5 py-4 font-bold text-[#27464a] underline decoration-[#d96f57] decoration-2 underline-offset-8" data-testid="link-see-courses">See the courses <ArrowDownRight className="h-4 w-4" /></a>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-[540px] lg:mt-8">
              <div className="float-slow relative z-10 aspect-[1.08] rounded-[45%_55%_48%_52%/48%_45%_55%_52%] border-2 border-[#27464a] bg-[#87a99a] p-4 shadow-[14px_18px_0_#d96f57]">
                <div className="flex h-full flex-col justify-between overflow-hidden rounded-[44%_56%_46%_54%/45%_47%_53%_55%] border border-[#27464a]/50 bg-[#d7e0d4] p-7 sm:p-10">
                  <div className="flex items-start justify-between">
                    <span className="rounded-full bg-[#27464a] px-3 py-2 text-[.68rem] font-bold uppercase tracking-[.16em] text-[#f8f1df]">Since 2021</span>
                    <span className="font-display text-4xl text-[#d96f57]">Aa</span>
                  </div>
                  <div className="relative">
                    <BojaneMark />
                    <div className="absolute bottom-3 left-1/2 w-full -translate-x-1/2 text-center font-display text-2xl text-[#27464a] sm:text-3xl">Learn out loud.</div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-10 -left-2 z-20 max-w-[190px] -rotate-6 rounded-2xl bg-[#f8f1df] p-4 shadow-xl sm:-left-10" data-testid="text-hero-note"><p className="font-display text-lg leading-tight">“I can say it now.”</p><p className="mt-2 text-xs font-semibold text-[#68776e]">The sentence we love hearing most.</p></div>
            </div>
          </div>
          <div className="mx-auto mt-20 flex max-w-7xl items-center justify-between border-t border-[#27464a]/20 pt-5 text-xs font-bold uppercase tracking-[.15em] text-[#68776e]">
            <span>For Bojane & Saraj families</span><span className="hidden sm:inline">English · Confidence · Community</span><span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[#d96f57]" /> Enrolment open</span>
          </div>
        </section>

        <section className="border-y border-[#27464a]/15 bg-[#27464a] px-5 py-6 text-[#f8f1df] sm:px-8 lg:px-12">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-4">
            <p className="font-display text-xl sm:text-2xl">A little more courage, every week.</p>
            <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-[#d7ded5]"><span><strong className="mr-2 text-[#e9c875]">5–10</strong> learners per group</span><span><strong className="mr-2 text-[#e9c875]">A1–B2</strong> levels</span><span><strong className="mr-2 text-[#e9c875]">Bojane</strong> our home</span></div>
          </div>
        </section>

        <section id="courses" className="scroll-mt-20 px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <SectionIntro label="Choose your next chapter" title="Classes with room to be yourself.">No giant classrooms or one-size-fits-all worksheets. Just good teaching, useful practice and a group where it feels safe to try.</SectionIntro>
            <div className="mt-16 grid gap-5 md:grid-cols-3">
              {courses.map((course) => {
                const Icon = course.icon;
                return <article key={course.number} className="course-card overflow-hidden rounded-[1.6rem] border border-[#cfc3ae] bg-[#fbf7ed]" data-testid={`card-course-${course.number}`}>
                  <div className={`${course.color} flex items-center justify-between px-6 py-5`}>
                    <span className="font-mono text-sm font-bold">{course.number}</span><Icon className="h-6 w-6" strokeWidth={1.7} />
                  </div>
                  <div className="p-6 sm:p-7">
                    <p className="eyebrow text-[#d96f57]">{course.age}</p>
                    <h3 className="mt-4 font-display text-3xl leading-none">{course.title}</h3>
                    <p className="mt-5 min-h-[95px] text-[.95rem] leading-7 text-[#62716b]">{course.description}</p>
                    <ul className="mt-6 space-y-3 border-t border-[#d8cdb9] pt-5 text-sm font-semibold">
                      {course.details.map((detail) => <li key={detail} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#d96f57]" />{detail}</li>)}
                    </ul>
                    <a href="#contact" className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#d96f57] hover:text-[#27464a]" data-testid={`link-course-enquire-${course.number}`}>Ask about this class <MoveUpRight className="h-4 w-4" /></a>
                  </div>
                </article>;
              })}
            </div>
          </div>
        </section>

        <section id="approach" className="scroll-mt-20 bg-[#e4d7b7] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
          <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[.8fr_1.2fr] lg:items-start">
            <SectionIntro label="How we teach" title="Less pressure. More progress.">Language grows when people feel seen. Our lessons are structured enough to move you forward and relaxed enough to let your real personality show up.</SectionIntro>
            <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
              {[
                ['01', 'Speak from day one', 'We put useful words into real situations early — greetings, questions, stories, plans. Grammar follows meaning, not the other way around.'],
                ['02', 'Small enough to notice you', 'Groups stay intentionally small, so your teacher knows what is clicking, what needs another go and when you are ready for more.'],
                ['03', 'Progress you can feel', 'We celebrate the brave moments: the longer answer, the new tense, the first conversation without translating every word.'],
                ['04', 'A place to belong', 'We are local, approachable and in this for the long term. Families know where to find us, and learners know they can ask anything.'],
              ].map(([number, title, text]) => <div key={number} className="border-t border-[#27464a]/25 pt-5" data-testid={`feature-${number}`}>
                <span className="font-mono text-xs font-bold text-[#d96f57]">{number}</span><h3 className="mt-4 font-display text-2xl">{title}</h3><p className="mt-3 text-sm leading-6 text-[#5e6e68]">{text}</p>
              </div>)}
            </div>
          </div>
        </section>

        <section id="gallery" className="scroll-mt-20 bg-[#eaf7fb] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <SectionIntro label="Life at Anglicus" title="A classroom made for curious minds.">See the room, the resources and the real moments that make English practice feel active, social and memorable.</SectionIntro>
              <div className="flex items-center gap-3 text-sm font-bold text-[#182d56]"><span className="grid h-10 w-10 place-items-center rounded-full bg-[#8edcf2]"><PlayCircle className="h-5 w-5" /></span>Real lessons. Real progress.</div>
            </div>
            <div className="mt-14 grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[220px] sm:gap-5 lg:grid-cols-4">
              {galleryPhotos.map((photo, index) => (
                <figure key={photo.src} className={`media-card group relative overflow-hidden rounded-2xl border-2 border-white bg-[#bdebf7] shadow-[5px_5px_0_#8edcf2] ${index === 0 || index === 5 ? 'col-span-2 row-span-2' : ''}`} data-testid={`gallery-photo-${index}`}>
                  <img src={photo.src} alt={photo.alt} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                  <figcaption className="absolute inset-x-3 bottom-3 rounded-xl bg-[#182d56]/90 px-3 py-2 text-xs font-bold text-white backdrop-blur-sm sm:inset-x-4 sm:bottom-4 sm:px-4 sm:py-3">{photo.label}</figcaption>
                </figure>
              ))}
            </div>
            <div className="mt-6 grid gap-5 lg:grid-cols-2">
              <figure className="overflow-hidden rounded-2xl border-2 border-white bg-[#182d56] shadow-[6px_6px_0_#e52932]" data-testid="video-classroom">
                <div className="relative">
                  <video controls preload="metadata" playsInline className="aspect-video w-full object-cover" aria-label="Video from an Anglicus Academy classroom lesson">
                    <source src={classroomVideo} type="video/mp4" />
                  </video>
                  <span className="pointer-events-none absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-[#e52932] px-3 py-2 text-xs font-bold text-white"><PlayCircle className="h-4 w-4" /> Classroom moments</span>
                </div>
                <figcaption className="px-5 py-4 font-display text-xl text-white">Learning out loud, together.</figcaption>
              </figure>
              <figure className="overflow-hidden rounded-2xl border-2 border-white bg-[#182d56] shadow-[6px_6px_0_#e52932]" data-testid="video-activity">
                <div className="relative">
                  <video controls preload="metadata" playsInline className="aspect-video w-full object-cover" aria-label="Video of a student activity at Anglicus Academy">
                    <source src={activityVideo} type="video/mp4" />
                  </video>
                  <span className="pointer-events-none absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-[#159bc7] px-3 py-2 text-xs font-bold text-white"><PlayCircle className="h-4 w-4" /> Student activities</span>
                </div>
                <figcaption className="px-5 py-4 font-display text-xl text-white">Every lesson has a moment to remember.</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section id="story" className="scroll-mt-20 bg-[#f5efdf] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
          <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1fr_1fr] lg:items-center">
            <div className="paper-grid relative min-h-[430px] overflow-hidden rounded-[2rem] border border-[#cfc3ae] bg-[#d7e0d4] p-7 sm:p-10">
              <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#e9c875]" />
              <div className="absolute bottom-8 left-8 h-20 w-20 rounded-full border-2 border-[#d96f57]" />
              <div className="relative z-10 flex h-full flex-col justify-between">
                <div className="flex justify-between"><Leaf className="h-9 w-9 text-[#27464a]" strokeWidth={1.5} /><span className="eyebrow text-[#27464a]/70">Our little corner</span></div>
                <div><p className="font-display text-6xl leading-[.88] text-[#27464a] sm:text-8xl">Good<br /><em className="font-normal text-[#d96f57]">things</em><br />grow here.</p><p className="mt-8 max-w-[245px] text-sm leading-6 text-[#52635f]">One classroom. Familiar faces. A growing circle of confident speakers.</p></div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.15em] text-[#52635f]"><MapPin className="h-4 w-4 text-[#d96f57]" /> Bojane, North Macedonia</div>
              </div>
            </div>
            <div>
              <SectionIntro label="The story behind the academy" title="English lessons, with a local heartbeat.">Anglicus Academy began with a simple idea: school students should not have to leave their community to find thoughtful, modern language teaching.</SectionIntro>
              <div className="mt-8 space-y-5 text-[.98rem] leading-7 text-[#5f6d68]">
                <p>We built a welcoming room in Bojane for students who want more than a textbook — a place to ask questions, laugh at the tricky bits and leave each week feeling a little taller.</p>
                <p>Our teachers bring clear goals and plenty of patience. Our students bring curiosity, determination and the energy that makes every class different.</p>
              </div>
              <div className="mt-10 flex items-center gap-4 border-t border-[#d8cdb9] pt-6">
                <img src={teacherNarona} alt="Teacher Narona Memedi" className="h-14 w-14 rounded-full border-2 border-[#d96f57] object-cover" />
                <div><p className="font-bold">Meet Teacher Narona Memedi</p><p className="text-sm text-[#68776e]">A patient, encouraging teacher for students from Bojane, Saraj and nearby Skopje</p></div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#27464a] px-5 py-24 text-[#f8f1df] sm:px-8 lg:px-12 lg:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.55fr_1.45fr]">
            <div><p className="eyebrow text-[#e9c875]">What families notice</p><h2 className="mt-5 font-display text-4xl leading-none sm:text-5xl">Small wins.<br /><em className="font-normal text-[#d96f57]">Big difference.</em></h2></div>
            <div className="grid gap-6 md:grid-cols-2">
              {[
                ['“The change was not only in her English. She started raising her hand in other classes too.”', 'Parent of an 11-year-old learner'],
                ['“It is the first course where I do not feel embarrassed when I make a mistake.”', 'Student, secondary school group'],
              ].map(([quote, byline], index) => <figure key={byline} className="border-t border-[#f8f1df]/25 pt-5" data-testid={`testimonial-${index}`}><Quote className="h-6 w-6 text-[#e9c875]" strokeWidth={1.5} /><blockquote className="mt-5 font-display text-2xl leading-tight">{quote}</blockquote><figcaption className="mt-6 text-sm text-[#b6c6bc]">{byline}</figcaption></figure>)}
            </div>
          </div>
        </section>

        <section className="bg-[#f5efdf] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end"><SectionIntro label="A few practical answers" title="Questions, answered simply.">Still wondering if we are the right fit? Send a note — a real person from our team will reply.</SectionIntro><a href="#contact" className="inline-flex shrink-0 items-center gap-2 font-bold text-[#d96f57] underline decoration-2 underline-offset-8" data-testid="link-faq-contact">Ask us directly <ArrowRight className="h-4 w-4" /></a></div>
            <div className="max-w-4xl border-t border-[#cfc3ae]">
              {faqs.map(([question, answer], index) => <div key={question} className={`faq-item border-b border-[#cfc3ae] ${openFaq === index ? 'faq-open' : ''}`} data-testid={`faq-item-${index}`}>
                <button type="button" className="flex w-full items-center justify-between gap-5 py-6 text-left font-display text-xl sm:text-2xl" onClick={() => setOpenFaq(openFaq === index ? null : index)} aria-expanded={openFaq === index} data-testid={`button-faq-${index}`}><span>{question}</span><span className="faq-chevron grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#27464a]"><X className="h-4 w-4" /></span></button>
                <div className="faq-answer"><div><p className="max-w-2xl pb-6 pr-12 leading-7 text-[#62716b]">{answer}</p></div></div>
              </div>)}
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-20 bg-[#d96f57] px-5 py-20 text-[#fff7e9] sm:px-8 lg:px-12 lg:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-start">
            <div>
              <p className="eyebrow text-[#f6d994]">Take the first step</p>
              <h2 className="mt-5 font-display text-5xl leading-[.92] tracking-[-.04em] sm:text-6xl">Let’s find<br />your place.</h2>
              <p className="mt-7 max-w-sm text-lg leading-7 text-[#ffe5cf]">Tell us a little about who is learning and we will help you choose a class. No pressure, no complicated forms.</p>
              <div className="mt-10 space-y-4 border-t border-[#fff7e9]/30 pt-6 text-sm">
                <a href={`tel:${SCHOOL.phone.replaceAll(' ', '')}`} className="flex items-center gap-3 font-semibold hover:underline" data-testid="link-contact-phone"><Phone className="h-4 w-4" /> {SCHOOL.phone}</a>
                <a href={`mailto:${SCHOOL.email}`} className="flex items-center gap-3 font-semibold hover:underline" data-testid="link-contact-email"><Mail className="h-4 w-4" /> {SCHOOL.email}</a>
                <p className="flex items-center gap-3 font-semibold"><MapPin className="h-4 w-4" /> {SCHOOL.location}</p>
              </div>
            </div>
            <form onSubmit={handleSubmit} className="rounded-[1.6rem] bg-[#f8f1df] p-6 text-[#27464a] shadow-[10px_10px_0_#b95b4b] sm:p-9" data-testid="form-enquiry">
              {sent ? <div className="flex min-h-[360px] flex-col items-center justify-center text-center"><span className="grid h-14 w-14 place-items-center rounded-full bg-[#87a99a]"><Check className="h-7 w-7" /></span><h3 className="mt-6 font-display text-3xl">Your email is ready.</h3><p className="mt-3 max-w-sm leading-7 text-[#62716b]">Your email app should open with the details filled in. If it did not, send us a note at <a className="font-bold text-[#d96f57] underline" href={`mailto:${SCHOOL.email}`}>{SCHOOL.email}</a>.</p><button type="button" onClick={() => setSent(false)} className="mt-7 text-sm font-bold text-[#d96f57] underline underline-offset-4" data-testid="button-send-another">Send another enquiry</button></div> : <>
                <div className="mb-8 flex items-start justify-between gap-4"><div><p className="eyebrow text-[#d96f57]">Say hello</p><h3 className="mt-3 font-display text-3xl">A short note is enough.</h3></div><MessageCircle className="h-8 w-8 text-[#d96f57]" strokeWidth={1.5} /></div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block sm:col-span-2"><span className="mb-2 block text-sm font-bold">Your name</span><input required name="name" className="form-field w-full rounded-xl border border-[#cfc3ae] bg-[#fffaf0] px-4 py-3.5 text-sm" placeholder="e.g. Elena or Marko" data-testid="input-name" /></label>
                  <label className="block sm:col-span-2"><span className="mb-2 block text-sm font-bold">I am asking about</span><select required name="age" defaultValue="" className="form-field w-full appearance-none rounded-xl border border-[#cfc3ae] bg-[#fffaf0] px-4 py-3.5 text-sm" data-testid="select-age"><option value="" disabled>Choose a class</option><option>Little speakers · ages 6–9</option><option>Brave talkers · ages 10–14</option><option>Confident students · ages 15–18</option><option>Not sure yet</option></select></label>
                  <label className="block sm:col-span-2"><span className="mb-2 block text-sm font-bold">Your message</span><textarea required name="message" rows={4} className="form-field w-full resize-none rounded-xl border border-[#cfc3ae] bg-[#fffaf0] px-4 py-3.5 text-sm" placeholder="Tell us what you are looking for..." data-testid="textarea-message" /></label>
                </div>
                <button type="submit" className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-[#27464a] px-6 py-4 font-bold text-[#f8f1df] transition hover:-translate-y-0.5 hover:bg-[#42666a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#27464a]" data-testid="button-submit-enquiry">Open an email to the school <ArrowRight className="ml-3 h-5 w-5" /></button>
                <p className="mt-4 text-center text-xs text-[#718078]">This opens your email app — nothing is stored on this website.</p>
              </>}
            </form>
          </div>
        </section>

        <section className="bg-[#e4d7b7] px-5 py-16 sm:px-8 lg:px-12">
          <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1fr_auto] md:items-center">
            <div><p className="eyebrow text-[#d96f57]">Find us</p><h2 className="mt-4 font-display text-4xl">Close to home.<br /><span className="text-[#d96f57]">Open to the world.</span></h2><p className="mt-5 max-w-md leading-7 text-[#5f6d68]">Our classroom is in Bojane, part of Saraj municipality, a short trip from Skopje — easy to reach, easy to return to.</p></div>
            <div className="paper-grid flex min-h-[180px] min-w-[260px] flex-col justify-between rounded-2xl border border-[#bba98b] bg-[#d7e0d4] p-6"><div className="flex justify-between"><MapPin className="h-7 w-7 text-[#d96f57]" /><span className="eyebrow text-[#52635f]">03 / 04</span></div><div><p className="font-display text-2xl">Bojane</p><p className="text-sm text-[#68776e]">Saraj · Skopje · North Macedonia</p></div></div>
          </div>
        </section>
      </main>
      <footer className="bg-[#27464a] px-5 py-8 text-[#d7ded5] sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 sm:flex-row sm:items-center"><Logo light /><div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm"><a href="#courses" className="hover:text-[#e9c875]" data-testid="footer-link-courses">Courses</a><a href="#contact" className="hover:text-[#e9c875]" data-testid="footer-link-contact">Contact</a><a href={`mailto:${SCHOOL.email}`} className="hover:text-[#e9c875]" data-testid="footer-link-email">Email us</a></div><p className="text-xs text-[#9bb0a5]">© {new Date().getFullYear()} Anglicus Academy</p></div>
      </footer>
    </div>
  );
}

function Router() {
  return <Switch><Route path="/" component={Home} /><Route component={NotFound} /></Switch>;
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  return <QueryClientProvider client={queryClient}><TooltipProvider><WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}><RoutedErrorBoundary><Router /></RoutedErrorBoundary></WouterRouter><Toaster /></TooltipProvider></QueryClientProvider>;
}

export default App;