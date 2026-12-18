import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Mic2, Users, GraduationCap, Sparkles, Star } from "lucide-react";

const chiefGuest = {
  name: "Dr. Madhan Karky",
  designation: "Lyricist, Research Technologist & Founder, Karky Research Foundation (KaReFo)",
  role: "Chief Guest",
  type: "keynote",
};

const nationalSpeakers = [
  {
    name: "Dr. T.V Geetha",
    designation: "Program Committee Member",
    role: "Resource Person",
    type: "keynote",
  },
  {
    name: "Dr. R. Rajkumar",
    designation: "Associate Professor, Vellore Institute of Technology (VIT), Chennai",
    role: "Resource Person",
    type: "session",
  },
  {
    name: "Mr. Venkatarangan Thirumalai",
    designation: "Founder Catalyst, Vishwak Solutions",
    role: "Resource Person",
    type: "session",
  },
  {
    name: "Dr. S. Chitrakala",
    designation: "Professor, DCSE & Director of Centre for Immersive Technologies, Anna University, Chennai",
    role: "Resource Person",
    type: "keynote",
  },
  {
    name: "Mr. Akash V",
    designation: "Associate System Engineer, IBM",
    role: "Resource Person",
    type: "session",
  },
  {
    name: "Dr. Subalalitha C.N",
    designation: "Founder of the AI startup FirstLanguage Technologies",
    role: "Resource Person",
    type: "keynote",
  },
  {
    name: "Mr. Aazhi Senthilnathan",
    designation: "Founder & CEO, Ailaysa",
    role: "Resource Person",
    type: "session",
  },
  {
    name: "Dr. Na.e Kodaikkaavirinaadan U",
    designation: "Tech Lead, Tech Mahindra, Chennai",
    role: "Resource Person",
    type: "keynote",
  },
];

const internationalSpeakers = [
  {
    name: "Dr. Raj Ramachandran",
    designation: "Senior Lecturer in Technologies, Cardiff School of Technologies, Cardiff Metropolitan University",
    role: "International Evaluator",
    type: "keynote",
  },
  {
    name: "Daniel Tiplady",
    designation: "Cardiff Metropolitan University, UK",
    role: "Resource Person",
    type: "session",
  },
  {
    name: "Fiona Carroll",
    designation: "Reader, Cardiff Metropolitan University, UK",
    role: "Resource Person",
    type: "session",
  },
  {
    name: "Hywel Luff",
    designation: "Resource Person, Cardiff, UK",
    role: "Resource Person",
    type: "session",
  },
];

const getIcon = (type: string) => (type === "keynote" ? Mic2 : Users);

const roleBadgeStyles: Record<string, string> = {
  "Chief Guest": "bg-champagne-100 text-champagne-800 border-champagne-300 font-bold",
  "International Evaluator": "bg-champagne-100/80 text-champagne-800 border-champagne-300",
  "Resource Person": "bg-plum-100/80 text-plum-800 border-plum-200",
  Chair: "bg-plum-200/70 text-plum-900 border-plum-300",
};

export const ScheduleSection = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="resource-persons" className="py-16 sm:py-24 bg-plum-50 relative overflow-hidden">
      <span id="schedule" className="sr-only" />
      {/* Ambient glowing background elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-b from-champagne-300/20 to-transparent rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-t from-plum-300/20 to-transparent rounded-full blur-[110px] pointer-events-none" />

      <div className="container-conference relative z-10 px-4 sm:px-6" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-plum-950 mb-4 sm:mb-6 tracking-tight">
            Program Committee &amp;{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-plum-700 via-plum-600 to-champagne-600">
              Speakers
            </span>
          </h2>
          <p className="text-plum-900/65 text-base sm:text-lg md:text-xl">
            Distinguished keynote speakers, technical session experts, and evaluators guiding ICISD 2027
          </p>
        </motion.div>

        {/* CHIEF GUEST SPOTLIGHT */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="mb-12 sm:mb-16 max-w-2xl mx-auto"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-champagne-100 border border-champagne-300 flex items-center justify-center text-champagne-700 shadow-sm">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-plum-950">
              Distinguished Guest
            </h3>
          </div>

          <div className="bg-gradient-to-br from-champagne-50 via-white to-plum-50 border-2 border-champagne-300 rounded-3xl p-6 sm:p-8 shadow-card-hover text-center relative overflow-hidden group hover:-translate-y-1 transition-all duration-300">
            <div className="absolute top-0 right-0 w-36 h-36 bg-champagne-300/15 rounded-bl-full pointer-events-none group-hover:scale-125 transition-transform duration-500" />
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-champagne-100 text-champagne-800 text-xs font-bold uppercase tracking-wider mb-4 border border-champagne-300 shadow-sm">
              <Star className="w-3.5 h-3.5 text-champagne-600 fill-champagne-500" />
              Distinguished Guest &amp; Keynote
            </div>
            <h4 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-plum-950 mb-2.5 tracking-tight">
              {chiefGuest.name}
            </h4>
            <p className="text-plum-900/75 text-sm sm:text-base font-medium max-w-lg mx-auto leading-relaxed border-t border-champagne-200/80 pt-3 mt-3">
              {chiefGuest.designation}
            </p>
          </div>
        </motion.div>

        {/* KEYNOTE & TECHNICAL RESOURCE PERSONS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-12 sm:mb-16"
        >
          <div className="flex items-center gap-3 mb-6 sm:mb-8">
            <div className="w-10 h-10 rounded-xl bg-plum-100 border border-plum-200 flex items-center justify-center shrink-0">
              <GraduationCap className="w-5 h-5 text-plum-700" />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-plum-950">
              Keynote &amp; Technical Resource Persons
            </h3>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {nationalSpeakers.map((person, i) => (
              <PersonCard key={i} person={person} delay={i * 0.08} inView={inView} />
            ))}
          </div>
        </motion.div>

        {/* INTERNATIONAL COLLABORATORS & EVALUATORS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mb-12 sm:mb-16"
        >
          <div className="flex items-center gap-3 mb-6 sm:mb-8">
            <div className="w-10 h-10 rounded-xl bg-champagne-100 border border-champagne-200 flex items-center justify-center shrink-0">
              <GraduationCap className="w-5 h-5 text-champagne-700" />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-plum-950">
              International Resource Persons &amp; Evaluators
            </h3>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {internationalSpeakers.map((person, i) => (
              <PersonCard key={i} person={person} delay={i * 0.08 + 0.3} inView={inView} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

interface Person {
  name: string;
  designation: string;
  role: string;
  type: string;
}

const PersonCard = ({
  person,
  delay,
  inView,
}: {
  person: Person;
  delay: number;
  inView: boolean;
}) => {
  const Icon = getIcon(person.type);
  const roleBadge = roleBadgeStyles[person.role] || roleBadgeStyles["Resource Person"];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className="bg-white/95 backdrop-blur-md border border-plum-200/70 rounded-2xl p-5 sm:p-6 shadow-card hover:shadow-card-hover hover:border-plum-300 hover:-translate-y-1 transition-all duration-300 group relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-24 h-24 bg-plum-200/20 rounded-bl-[80px] transition-transform duration-500 group-hover:scale-150" />

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="p-2.5 sm:p-3 bg-gradient-to-br from-plum-50 to-plum-100 border border-plum-200 rounded-xl shadow-inner group-hover:scale-110 transition-transform duration-300">
            <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-plum-700" />
          </div>
          <span
            className={`text-[10px] px-2 sm:px-2.5 py-1 rounded-md uppercase tracking-wider font-bold border ${roleBadge}`}
          >
            {person.role}
          </span>
        </div>

        <h4 className="text-base sm:text-lg font-extrabold text-plum-950 leading-tight mb-2">
          {person.name}
        </h4>
        <p className="text-xs sm:text-sm text-plum-900/65 font-medium leading-relaxed border-l-2 border-champagne-400 pl-3">
          {person.designation}
        </p>
      </div>
    </motion.div>
  );
};
