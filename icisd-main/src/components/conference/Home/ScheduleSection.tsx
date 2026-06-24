import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Clock, MapPin, Coffee, Mic2, Users, CalendarDays } from "lucide-react";

const scheduleData = {
  day1: {
    date: "6th April 2026",
    title: "Day 1 – Opening & Foundations",
    events: [
      {
        time: "08:00 – 09:00",
        title: "Registration & Welcome Coffee",
        type: "break",
        icon: Coffee,
        location: "Main Lobby",
      },
      {
        time: "09:00 – 09:45",
        title: "Inaugural Ceremony & Welcome Address",
        type: "keynote",
        icon: Mic2,
        location: "Grand Auditorium",
      },
      {
        time: "10:00 – 11:30",
        title: "Keynote Session",
        type: "keynote",
        icon: Mic2,
        location: "Grand Auditorium",
      },
      {
        time: "11:30 – 11:45",
        title: "Networking Break",
        type: "break",
        icon: Coffee,
        location: "Exhibition Hall",
      },
      {
        time: "11:45 – 13:00",
        title: "Technical Session – I",
        type: "session",
        icon: Users,
        location: "Hall A",
      },
      {
        time: "13:00 – 14:00",
        title: "Lunch Break",
        type: "break",
        icon: Coffee,
        location: "Dining Area",
      },
      {
        time: "14:00 – 15:30",
        title: "Technical Session – II",
        type: "session",
        icon: Users,
        location: "Hall B",
      },
      {
        time: "15:30 – 15:45",
        title: "Tea Break",
        type: "break",
        icon: Coffee,
        location: "Exhibition Hall",
      },
      {
        time: "15:45 – 17:30",
        title: "Workshop / Panel Discussion",
        type: "workshop",
        icon: Users,
        location: "Conference Hall",
      },
    ],
  },
  day2: {
    date: "7th April 2026",
    title: "Day 2 – Research & Innovation",
    events: [
      {
        time: "09:00 – 09:30",
        title: "Morning Coffee",
        type: "break",
        icon: Coffee,
        location: "Main Lobby",
      },
      {
        time: "09:30 – 11:00",
        title: "Technical Session – III",
        type: "session",
        icon: Users,
        location: "Hall A",
      },
      {
        time: "11:00 – 11:15",
        title: "Tea Break",
        type: "break",
        icon: Coffee,
        location: "Exhibition Hall",
      },
      {
        time: "11:15 – 13:00",
        title: "Technical Session – IV",
        type: "session",
        icon: Users,
        location: "Hall B",
      },
      {
        time: "13:00 – 14:00",
        title: "Lunch Break",
        type: "break",
        icon: Coffee,
        location: "Dining Area",
      },
      {
        time: "14:00 – 15:30",
        title: "Paper Presentation Session",
        type: "session",
        icon: Users,
        location: "Conference Hall",
      },
      {
        time: "15:30 – 16:00",
        title: "Valedictory Function",
        type: "keynote",
        icon: Mic2,
        location: "Grand Auditorium",
      },
      {
        time: "16:00 – 16:30",
        title: "Certificate Distribution & Closing",
        type: "keynote",
        icon: Mic2,
        location: "Grand Auditorium",
      },
    ],
  },
};

const badgeStyles = {
  keynote: "bg-emerald-50 text-emerald-700 border border-emerald-200",
  session: "bg-sky-50 text-sky-700 border border-sky-200",
  workshop: "bg-violet-50 text-violet-700 border border-violet-200",
  break: "bg-slate-100 text-slate-600 border border-slate-200",
};

export const ScheduleSection = () => {
  const [activeDay, setActiveDay] = useState("day1");
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const currentSchedule = scheduleData[activeDay];

  return (
    <section id="schedule" className="py-16 md:py-20 bg-slate-50">
      <div className="container-conference" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-10"
        >
         
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Conference Schedule
          </h2>

          <p className="text-slate-600 text-sm sm:text-base">
            Conference sheduled for <strong>6th & 7th April 2026</strong> Technical session details will be updated soon...
          </p>
        </motion.div>

        {/* Professional "Coming Soon" placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <div className="relative overflow-hidden rounded-3xl bg-white border border-slate-100 shadow-lg shadow-slate-200/50 p-10 md:p-14 text-center">
            {/* Background decoration */}
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,rgba(16,185,129,0.05),transparent_50%)]" />
            <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_bottom_left,rgba(59,130,246,0.04),transparent_50%)]" />

            <div className="relative z-10">
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-100 mb-6"
              >
                <CalendarDays className="w-8 h-8 text-emerald-500" />
              </motion.div>

              <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-3">
                Detailed Schedule Coming Soon
              </h3>
              <p className="text-slate-500 text-sm md:text-base max-w-lg mx-auto mb-6 leading-relaxed">
                The full conference schedule with session details, keynote timings, and venue information will be published shortly.
              </p>

              <div className="flex flex-wrap justify-center gap-3">
                <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-50 text-emerald-700 text-sm font-medium border border-emerald-100">
                  <Clock className="w-3.5 h-3.5" />
                  Day 1 — 6th April
                </span>
                <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-blue-50 text-blue-700 text-sm font-medium border border-blue-100">
                  <Clock className="w-3.5 h-3.5" />
                  Day 2 — 7th April
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
