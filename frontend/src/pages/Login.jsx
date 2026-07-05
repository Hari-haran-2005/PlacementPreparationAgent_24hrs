import React, { useEffect, useState } from 'react';
import { 
  GraduationCap, 
  Sparkles, 
  Quote, 
  CheckCircle2, 
  Building,
  Users,
  Code,
  Video,
  FileText
} from 'lucide-react';
import LoginForm from '../components/LoginForm';
import SocialLogin from '../components/SocialLogin';

export default function Login() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const companies = [
    { name: 'Google', color: 'border-blue-200 text-blue-600 bg-blue-50/50 hover:bg-blue-50', icon: 'G' },
    { name: 'Microsoft', color: 'border-orange-200 text-orange-600 bg-orange-50/50 hover:bg-orange-50', icon: 'M' },
    { name: 'Amazon', color: 'border-amber-200 text-amber-600 bg-amber-50/50 hover:bg-amber-50', icon: 'A' },
    { name: 'Infosys', color: 'border-sky-200 text-sky-600 bg-sky-50/50 hover:bg-sky-50', icon: 'I' },
    { name: 'Zoho', color: 'border-red-200 text-red-600 bg-red-50/50 hover:bg-red-50', icon: 'Z' },
    { name: 'TCS', color: 'border-indigo-200 text-indigo-600 bg-indigo-50/50 hover:bg-indigo-50', icon: 'T' }
  ];

  return (
    <div className="min-h-screen flex items-stretch font-sans bg-slate-50 select-none overflow-hidden relative">
      
      {/* Animated Gradient Background and Floating Shapes */}
      <div className="absolute inset-0 bg-gradient-to-tr from-blue-100 via-indigo-50 to-purple-100 z-0" />
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-400/20 blur-[100px] animate-pulse pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-500/20 blur-[120px] animate-pulse pointer-events-none" style={{ animationDelay: '2s' }} />
      <div className="absolute top-[30%] right-[20%] w-[20%] h-[20%] rounded-full bg-purple-400/20 blur-[80px] animate-bounce pointer-events-none" style={{ animationDuration: '8s' }} />

      {/* ─── LEFT COLUMN: BRANDING & PREP INFO PANEL (Hidden on Mobile/Tablet) ─── */}
      <div className={`hidden lg:flex lg:w-1/2 flex-col justify-between p-12 xl:p-16 relative z-10 max-h-screen overflow-y-auto border-r border-white/40 transition-opacity duration-1000 ${mounted ? 'opacity-100' : 'opacity-0'}`}>
        
        {/* Top Header Logotype */}
        <div className="flex items-center gap-4 relative z-10 mb-8">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-3 rounded-2xl flex items-center justify-center shadow-xl shadow-blue-500/30 ring-4 ring-white/50">
            <GraduationCap className="w-8 h-8 text-white" />
          </div>
          <div className="text-left flex flex-col">
            <span className="font-extrabold text-3xl tracking-tight bg-gradient-to-r from-blue-900 to-indigo-900 bg-clip-text text-transparent">
              PrepAgent
            </span>
            <span className="text-xs font-bold text-indigo-600 tracking-widest uppercase">
              Placement AI Engine
            </span>
          </div>
        </div>

        {/* Central Marketing Column pitch */}
        <div className="space-y-8 relative z-10 max-w-xl text-left flex-1 flex flex-col justify-center">
          
          {/* Accent Tagline badge */}
          <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-md border border-white px-4 py-2 rounded-full shadow-sm w-max animate-in slide-in-from-left-4">
            <Sparkles className="w-4 h-4 text-indigo-600" />
            <span className="text-sm font-extrabold text-indigo-800 uppercase tracking-wider">
              Prepare. Practice. Perform. Get Placed.
            </span>
          </div>

          {/* Heading Pitch */}
          <div className="space-y-4 animate-in slide-in-from-left-4 delay-100">
            <h1 className="text-4xl xl:text-5xl font-black text-slate-800 leading-tight tracking-tight">
              Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">AI Companion</span> for <br />
              Placement Success
            </h1>
            <p className="text-slate-600 text-base leading-relaxed font-semibold max-w-lg">
              Ace your interviews with AI-powered resume analysis, realistic mock interviews, comprehensive coding platforms, and an intelligent roadmap designed for your dream company.
            </p>
          </div>

          {/* Animated Statistics Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-2 animate-in slide-in-from-left-4 delay-200">
            {[
              { label: 'Students Placed', value: '15,000+', icon: Users, color: 'text-blue-600' },
              { label: 'Top Companies', value: '500+', icon: Building, color: 'text-indigo-600' },
              { label: 'Problems Solved', value: '2.5M+', icon: Code, color: 'text-purple-600' },
              { label: 'Mock Interviews', value: '150k+', icon: Video, color: 'text-pink-600' },
              { label: 'Resume Analyses', value: '300k+', icon: FileText, color: 'text-emerald-600' }
            ].map((stat, idx) => (
              <div key={idx} className="flex flex-col p-4 rounded-3xl bg-white/60 backdrop-blur-md border border-white shadow-sm hover:-translate-y-1 transition-transform duration-300">
                <stat.icon className={`w-6 h-6 mb-3 ${stat.color}`} />
                <span className="text-2xl font-black text-slate-800">{stat.value}</span>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mt-1">{stat.label}</span>
              </div>
            ))}
          </div>

          {/* Prepare for Top Companies segment */}
          <div className="space-y-4 pt-6 animate-in slide-in-from-left-4 delay-300">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-widest">
              <Building className="w-4 h-4" />
              <span>Crack Top Tier Companies</span>
            </div>
            
            <div className="flex flex-wrap gap-2.5">
              {companies.map((company, index) => (
                <div 
                  key={index}
                  className={`px-3 py-1.5 border-2 rounded-xl text-xs font-bold transition-all duration-300 cursor-default flex items-center gap-2 select-none shadow-sm hover:scale-105 ${company.color}`}
                >
                  <span className="w-5 h-5 rounded flex items-center justify-center text-[10px] font-black bg-white shadow-sm">
                    {company.icon}
                  </span>
                  <span>{company.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Motivational Quote & Footer details */}
        <div className="relative z-10 text-left space-y-4 mt-8">
          <div className="flex items-start gap-3 bg-white/40 backdrop-blur-sm p-4 rounded-2xl border border-white/60">
            <Quote className="w-6 h-6 text-indigo-500 opacity-80 shrink-0" />
            <span className="text-slate-700 italic font-bold text-sm">"Success is where preparation and opportunity meet. Let AI build your bridge."</span>
          </div>
          <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">
            © {new Date().getFullYear()} PrepAgent AI Platform
          </div>
        </div>
      </div>

      {/* ─── RIGHT COLUMN: GLASSMORPHIC FORM PANEL ─── */}
      <div className={`w-full lg:w-1/2 flex items-center justify-center p-4 sm:p-12 md:p-20 relative z-10 transition-opacity duration-1000 delay-300 ${mounted ? 'opacity-100' : 'opacity-0'}`}>
        
        {/* Glassmorphic Login Card */}
        <div className="w-full max-w-md bg-white/80 backdrop-blur-2xl border border-white shadow-2xl rounded-[2.5rem] p-8 sm:p-10 space-y-8 animate-in zoom-in-95 duration-500">
          
          {/* Header titles */}
          <div className="space-y-3 text-center lg:text-left">
            {/* Logotype trigger for smaller viewports */}
            <div className="flex justify-center lg:hidden mb-6">
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-3 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-blue-500/30">
                <GraduationCap className="w-8 h-8" />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <h2 className="text-3xl font-black text-slate-900 leading-tight">Welcome Back</h2>
              <div className="flex items-center justify-center lg:justify-start gap-2">
                <span className="text-sm text-slate-500 font-semibold">Your dream job awaits.</span>
                <span className="px-2.5 py-0.5 bg-indigo-100 text-indigo-700 text-[10px] font-extrabold rounded-full uppercase tracking-wider">
                  Student Portal
                </span>
              </div>
            </div>
          </div>

          {/* Form wrapper */}
          <div className="space-y-6">
            <LoginForm />
            <SocialLogin />
          </div>

          {/* Bottom redirection controls */}
          <p className="text-xs font-bold text-slate-500 text-center select-none pt-4 border-t border-slate-200">
            Don't have an account?{' '}
            <button
              onClick={() => alert("Registration interface mock triggered.")}
              className="text-indigo-600 hover:text-indigo-800 transition-colors underline decoration-2 underline-offset-2 focus:outline-none"
            >
              Create an Account
            </button>
          </p>

        </div>
      </div>

    </div>
  );
}
