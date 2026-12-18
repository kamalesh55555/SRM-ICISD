import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Crown, Award, UserCheck, Users, Sparkles, Building2 } from "lucide-react";

interface CommitteeMember {
  name: string;
  role: string;
  affiliation: string;
  highlight?: boolean;
}

const chiefPatrons: CommitteeMember[] = [
  {
    name: "Dr. T.R. Paarivendhar",
    role: "Founder Chancellor",
    affiliation: "SRMIST",
  },
  {
    name: "Dr. Ravi Pachamuthu",
    role: "Pro-Chancellor (Admin)",
    affiliation: "SRMIST",
  },
  {
    name: "Dr. P. Sathyanarayanan",
    role: "Pro-Chancellor (Academics)",
    affiliation: "SRMIST",
  },
  {
    name: "Ms. Harini Ravi",
    role: "Director, Institutional Development",
    affiliation: "SRMIST",
  },
];

const patrons: CommitteeMember[] = [
  {
    name: "Dr. C. Muthamizhchelvan",
    role: "Vice-Chancellor",
    affiliation: "SRMIST",
  },
  {
    name: "Dr. S. Ponnusamy",
    role: "Registrar",
    affiliation: "SRMIST",
  },
  {
    name: "Dr. K. Gunasekaran",
    role: "CoE",
    affiliation: "SRMIST",
  },
  {
    name: "Dr. C. V. Jayakumar",
    role: "Dean (FET)",
    affiliation: "SRMIST, Vadapalani Campus",
  },
  {
    name: "Dr. C. Gomathy",
    role: "VP Academics",
    affiliation: "SRMIST, Vadapalani Campus",
  },
  {
    name: "Dr. S. Karthikeyan",
    role: "VP Examinations",
    affiliation: "SRMIST, Vadapalani Campus",
  },
  {
    name: "Dr. D. S. Vijayan",
    role: "Associate Dean (Research)",
    affiliation: "SRMIST, Vadapalani Campus",
  },
  {
    name: "Dr. K. Ramachandran",
    role: "Research Coordinator",
    affiliation: "SRMIST, Vadapalani Campus",
  },
];

const convener: CommitteeMember = {
  name: "Dr. Golda Dilip",
  role: "Professor & Head, CSE Department",
  affiliation: "SRMIST, Vadapalani Campus",
  highlight: true,
};

const organizingCommittee: CommitteeMember[] = [
  {
    name: "Dr. Beenarani Manoj",
    role: "Coordinator",
    affiliation: "CSE Department, SRMIST Vadapalani",
  },
  {
    name: "Dr. P. Durgadevi",
    role: "Coordinator",
    affiliation: "CSE Department, SRMIST Vadapalani",
  },
  {
    name: "Dr. Ilakkiaselvan D",
    role: "Organizing Team Member",
    affiliation: "CSE Department, SRMIST Vadapalani",
  },
  {
    name: "Ms. R. T. Charulatha",
    role: "Organizing Team Member",
    affiliation: "CSE Department, SRMIST Vadapalani",
  },
];

export const CommitteeSection = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="committee" className="py-16 sm:py-24 bg-white relative overflow-hidden">
      {/* Decorative ambient background glows */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-plum-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-champagne-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container-conference relative z-10 px-4 sm:px-6 max-w-7xl mx-auto" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-12 sm:mb-20"
        >
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-plum-100 text-plum-800 text-xs sm:text-sm font-semibold mb-4 border border-plum-200 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-plum-600" />
            Conference Leadership
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-plum-950 mb-4 sm:mb-5 tracking-tight">
            Conference{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-plum-700 to-champagne-600">
              Committee
            </span>
          </h2>
          <p className="text-plum-900/65 text-sm sm:text-base md:text-lg lg:text-xl">
            Distinguished university leadership, advisory patrons, and organizing team of ICISD 2027
          </p>
        </motion.div>

        {/* 1. CHIEF PATRONS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-12 sm:mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-6 sm:mb-8">
            <div className="w-10 h-10 rounded-xl bg-champagne-100 border border-champagne-300 flex items-center justify-center text-champagne-700 shadow-sm shrink-0">
              <Crown className="w-5 h-5" />
            </div>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-plum-950">
              Chief Patrons
            </h3>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {chiefPatrons.map((member, i) => (
              <CommitteeCard
                key={member.name}
                member={member}
                delay={i * 0.08}
                inView={inView}
                badgeClass="bg-champagne-100 text-champagne-800 border-champagne-300"
              />
            ))}
          </div>
        </motion.div>

        {/* 2. PATRONS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-12 sm:mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-6 sm:mb-8">
            <div className="w-10 h-10 rounded-xl bg-plum-100 border border-plum-200 flex items-center justify-center text-plum-700 shadow-sm shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-plum-950">
              Patrons
            </h3>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {patrons.map((member, i) => (
              <CommitteeCard
                key={member.name}
                member={member}
                delay={i * 0.06 + 0.1}
                inView={inView}
                badgeClass="bg-plum-100 text-plum-800 border-plum-200"
              />
            ))}
          </div>
        </motion.div>

        {/* 3. CONVENER */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mb-12 sm:mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-6 sm:mb-8">
            <div className="w-10 h-10 rounded-xl bg-plum-800 border border-plum-700 flex items-center justify-center text-champagne-200 shadow-sm shrink-0">
              <UserCheck className="w-5 h-5" />
            </div>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-plum-950">
              Convener
            </h3>
          </div>

          <div className="max-w-md mx-auto">
            <CommitteeCard
              member={convener}
              delay={0.3}
              inView={inView}
              badgeClass="bg-plum-100 text-plum-900 border-plum-300"
              isFeatured
            />
          </div>
        </motion.div>

        {/* 4. ORGANIZING COMMITTEE (Coordinators & Team Members) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <div className="flex items-center justify-center gap-3 mb-6 sm:mb-8">
            <div className="w-10 h-10 rounded-xl bg-champagne-100 border border-champagne-200 flex items-center justify-center text-champagne-700 shadow-sm shrink-0">
              <Users className="w-5 h-5" />
            </div>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-plum-950">
              Organizing Committee
            </h3>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-6xl mx-auto">
            {organizingCommittee.map((member, i) => (
              <CommitteeCard
                key={member.name}
                member={member}
                delay={i * 0.08 + 0.4}
                inView={inView}
                badgeClass="bg-plum-50 text-plum-800 border-plum-200"
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

interface CardProps {
  member: CommitteeMember;
  delay: number;
  inView: boolean;
  badgeClass: string;
  isFeatured?: boolean;
}

const CommitteeCard = ({
  member,
  delay,
  inView,
  badgeClass,
  isFeatured = false,
}: CardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay }}
      className={`
        relative rounded-2xl p-4 sm:p-6 text-center transition-all duration-300 group
        ${
          isFeatured
            ? "bg-gradient-to-b from-plum-50 via-white to-champagne-50/60 border-2 border-plum-400 shadow-card-hover hover:-translate-y-1.5"
            : "bg-plum-50/60 hover:bg-white border border-plum-200/70 shadow-card hover:shadow-card-hover hover:border-plum-300 hover:-translate-y-1"
        }
      `}
    >
      <div
        className={`absolute top-0 left-1/2 -translate-x-1/2 w-16 h-1 rounded-b-full bg-gradient-to-r ${
          isFeatured
            ? "from-plum-600 to-champagne-400"
            : "from-plum-300 to-champagne-300 group-hover:from-plum-600 group-hover:to-champagne-400"
        } transition-all duration-300`}
      />

      <div className="pt-2">
        <h4
          className={`font-bold text-plum-950 mb-2 leading-snug tracking-tight ${
            isFeatured ? "text-lg sm:text-xl md:text-2xl" : "text-sm sm:text-base md:text-lg"
          }`}
        >
          {member.name}
        </h4>

        <div className="inline-block mb-3">
          <span
            className={`text-[10px] sm:text-xs px-2 sm:px-3 py-1 rounded-full font-semibold border inline-block ${badgeClass}`}
          >
            {member.role}
          </span>
        </div>

        <div className="flex items-center justify-center gap-1.5 text-[10px] sm:text-xs text-plum-800/65 font-medium">
          <Building2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-plum-400 shrink-0" />
          <span>{member.affiliation}</span>
        </div>
      </div>
    </motion.div>
  );
};
