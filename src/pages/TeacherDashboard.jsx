import Topbar from "../components/Topbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
import { Check, ClipboardCheck, Percent } from "lucide-react";


const classInfo = {
  time: "Today · 08:30 – 15:45",
  title: "Gewerberecht",
  subtitle: "Class A1 · In-person training",
  details: [
    { label: "Participants", value: "40 enrolled" },
    { label: "Attendance", value: "Not confirmed yet" },
    { label: "Chapter", value: "72% complete" },
    { label: "Classes", value: "None today" },
  ],
};

const stats = [
  {
    label: "Attendance",
    value: "100% Present",
    badge: "40/40",
    icon: Check,
    bg: "from-blue-500 to-violet-600",
  },
  {
    label: "Lessons Completed",
    value: "01",
    icon: ClipboardCheck,
    bg: "from-emerald-500 to-cyan-700",
  },
  {
    label: "Reports due",
    value: "01",
    icon: Percent,
    bg: "from-orange-400 to-red-600",
  },
];

const tasks = [
  {
    title: "Submit lesson plan · Customer Service",
    meta: "Due Fri 6 Nov · assigned by Quality Manager",
    status: "In Progress",
  },
  {
    title: "Upload corrected test sheets · GA-24",
    meta: "Due Fri 6 Nov",
    status: "Open",
  },
  {
    title: "Feedback survey summary",
    meta: "Due Mon 9 Nov",
    status: "Open",
  },
  {
    title: "Safety instruction check",
    meta: "Evaluated: Correct",
    status: "Completed",
  },
];

const statusStyles = {
  "In Progress": "bg-[#FEF3C7] text-[#D97706]",
  Open: "bg-sky-100 text-sky-700",
  Completed: "bg-emerald-100 text-emerald-700",
};


export default function TeacherDashboard({ onMenuClick }) {
  return (
    <>
      <Topbar
        title="Welcome, Fatima"
        subtitle="Teacher! You’re doing great."
        onMenuClick={onMenuClick}
      />
      <>
    <div className="min-h-screen px-4 py-5 text-slate-900 sm:px-6 sm:py-0 lg:px-0">
      <div className="mx-auto space-y-4 sm:space-y-5">
        {/* Class overview */}
        <section className="rounded-3xl bg-[#1b3a6e] p-5 shadow-sm sm:p-7">
          
<div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 sm:gap-4">

    {/* Class Time */}
    <div className="inline-flex w-auto items-center justify-center rounded-full 
        bg-white dark:bg-slate-800 
        px-6 sm:px-8 py-2 
        text-xs sm:text-sm font-medium 
        text-indigo-600 dark:text-indigo-400
        border border-transparent dark:border-slate-700">
        {classInfo.time}
    </div>

    {/* Online Class Button */}
    <div className="w-full sm:w-auto flex items-center justify-center">

        <Link
            to="/class"
            aria-label="Open Class"
            className="w-full sm:w-auto min-h-[48px]
            flex items-center justify-between gap-3
            rounded-full
            bg-[#E5B51B] hover:bg-[#D9AA12]
            dark:bg-secondary dark:hover:bg-secondary
            px-5 sm:px-6 py-3
            transition-all duration-300
            active:scale-[0.98]
            focus:outline-none focus:ring-2
            focus:ring-secondary focus:ring-offset-2
            dark:focus:ring-offset-slate-900">

            {/* Green Indicator */}
            <span className="w-3.5 h-3.5 shrink-0 rounded-full bg-[#00A844]">
            </span>

            {/* Button Text */}
            <span className="text-sm sm:text-base font-medium 
                leading-none text-[#003B80] dark:text-slate-950 whitespace-nowrap">
                Online Class
            </span>

            {/* Equal Spacer */}
            <span className="w-3.5 shrink-0"></span>

        </Link>

    </div>

</div>

          

          <h1 className="mt-4 text-2xl font-bold text-secondary sm:text-3xl">
            {classInfo.title}
          </h1>
          <p className="mt-1 text-sm text-slate-200 sm:text-base">
            {classInfo.subtitle}
          </p>

          <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-5 lg:grid-cols-4">
            {classInfo.details.map((item) => (
              <div key={item.label}>
                <dt className="text-sm text-secondary">{item.label}</dt>
                <dd className="mt-0.5 text-base font-semibold text-white sm:text-lg">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Stat cards */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
          {stats.map(({ label, value, badge, icon: Icon, bg }) => {
            const card = (
              <div className={`relative rounded-3xl bg-gradient-to-br h-full cursor-pointer transition duration-200 ease-out hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-blue-500/40 active:translate-y-0 active:scale-[0.98] motion-reduce:transition-none motion-reduce:hover:transform-none ${bg} p-5 shadow-sm`}>
                <div className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/25 text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="text-sm text-white/90">{label}</p>
                <p className="mt-2 text-3xl font-bold text-white">{value}</p>
                {badge && (
                  <span className="mt-3 inline-block rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-indigo-900">
                    {badge}
                  </span>
                )}
              </div>
            );
            const destination = {
              Attendance: "/attendance-register",
              "Lessons Completed": "/courses",
              "Reports due": "/teacher-reports",
            }[label];
            const destinationLabel = {
              Attendance: "Attendance Register",
              "Lessons Completed": "Courses",
              "Reports due": "Teacher Reports",
            }[label];

            return destination ? (
              <Link
                key={label}
                to={destination}
                aria-label={`Open ${destinationLabel}`}
                className="block rounded-3xl outline-none focus-visible:ring-4 focus-visible:ring-indigo-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950"
              >
                {card}
              </Link>
            ) : (
              <div key={label}>{card}</div>
            );
          })}
        </section>

        {/* Quality tasks */}
        <section className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200/60 sm:p-7">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">Quality tasks</h2>
            <a
              href="/Tickets"
              className="rounded text-sm font-medium text-indigo-600 hover:text-indigo-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            >
              View all
            </a>
          </div>

          <ul className="mt-4 divide-y divide-slate-100">
            {tasks.map((task) => (
              <li
                key={task.title}
                className="flex items-start justify-between gap-3 py-4 first:pt-2 last:pb-0"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-900 sm:text-base">
                    {task.title}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
                    {task.meta}
                  </p>
                </div>
                <span
                  className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${statusStyles[task.status]}`}
                >
                  {task.status}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
      </>
        



        <Footer />
    </>
  );
}
