import { User } from "lucide-react";

interface CommitteeCardProps {
  name: string;
  role: string;
  organization: string;
}

export const CommitteeCard = ({
  name,
  role,
  organization,
}: CommitteeCardProps) => {
  return (
    <div
      className="
        group
        relative
        bg-white
        rounded-3xl
        border border-slate-100
        p-10
        transition-all duration-500
        hover:-translate-y-2
        hover:shadow-[0_30px_60px_-12px_rgba(0,0,0,0.1)]
        hover:border-emerald-200
        overflow-hidden
      "
    >
      {/* Background Decor */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-32 h-32 bg-emerald-50 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Top Accent Line */}
      <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-emerald-400 via-emerald-500 to-teal-500 opacity-80" />

      {/* Content */}
      <div className="text-center">
        {/* Avatar placeholder */}
        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-emerald-50 to-teal-50 border-2 border-emerald-100 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:border-emerald-300 transition-all duration-300">
          <User className="w-6 h-6 text-emerald-500" />
        </div>

        {/* Name */}
        <h3 className="text-[22px] font-semibold text-slate-900 tracking-tight mb-3 leading-snug">
          {name}
        </h3>

        {/* Role */}
        {role && (
          <p className="text-sm font-semibold text-emerald-600 uppercase tracking-[0.15em] mb-5">
            {role}
          </p>
        )}

        {/* Divider */}
        <div className="w-16 h-[1.5px] bg-slate-200 mx-auto mb-5 group-hover:bg-emerald-300 group-hover:w-20 transition-all duration-300" />

        {/* Organization */}
        <p className="text-base text-slate-600 leading-relaxed font-medium px-2">
          {organization}
        </p>
      </div>
    </div>
  );
};
