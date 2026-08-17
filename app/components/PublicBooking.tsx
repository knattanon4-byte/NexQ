"use client";
import React, { useState } from 'react';
import { Clock, Video, User, ChevronLeft, ChevronRight, CheckCircle2, MessageSquare, Image as ImageIcon } from 'lucide-react';
import { NexQLogo } from './NexQLogo';

export default function PublicBooking({ onBack }: { onBack: () => void }) {
  const [isSuccess, setIsSuccess] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(""); 
  const [currentMonth, setCurrentMonth] = useState(new Date(2026, 9, 1)); // Oct 2026

  const instituteInfo = {
    name: "NEXQ EDUCATION",
    teacher: "Nonthawat A.",
    course: "Private Tutoring Session",
    logoUrl: "" 
  };

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const dayNames = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

  const handleConfirm = () => {
    setIsSuccess(true);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-200 font-sans p-4 sm:p-8 flex flex-col items-center justify-center selection:bg-emerald-500/30">
      
      <button onClick={onBack} className="absolute top-6 left-6 text-neutral-400 hover:text-emerald-400 flex items-center gap-2 transition-colors z-50">
        <ChevronLeft size={20} /> <span className="hidden sm:inline">Back to Dashboard</span>
      </button>

      <div className="w-full max-w-5xl bg-neutral-900/60 border border-white/10 rounded-3xl shadow-2xl backdrop-blur-xl overflow-hidden flex flex-col md:flex-row">
        
        {/* 🔴 ด้านซ้าย: ข้อมูลสถาบัน */}
        <div className="w-full md:w-1/3 bg-black/40 p-8 border-b md:border-b-0 md:border-r border-white/10 flex flex-col relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-emerald-500/5 blur-[80px] pointer-events-none"></div>
          
          <div className="relative z-10">
            {instituteInfo.logoUrl ? (
               <img src={instituteInfo.logoUrl} alt="Institute Logo" className="w-16 h-16 rounded-2xl mb-6 object-cover border border-white/10 shadow-lg" />
            ) : (
               <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mb-6 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                 <NexQLogo className="w-8 h-8" />
               </div>
            )}
            <h3 className="text-emerald-400 text-xs font-extrabold uppercase tracking-widest mb-2">{instituteInfo.name}</h3>
            <h1 className="text-3xl font-bold text-white mb-2">{instituteInfo.teacher}</h1>
            <h2 className="text-neutral-400 font-medium mb-8 pb-8 border-b border-white/10">{instituteInfo.course}</h2>
            
            <div className="space-y-5 text-neutral-300 text-sm">
              <div className="flex items-center gap-4"><div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center"><Clock className="text-emerald-400" size={16} /></div> 60 Minutes</div>
              <div className="flex items-center gap-4"><div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center"><Video className="text-emerald-400" size={16} /></div> Google Meet</div>
            </div>
          </div>
        </div>

        {/* 🔴 ด้านขวา: ระบบจองแบบ Form เดียวจบ */}
        <div className="w-full md:w-2/3 p-6 sm:p-8 flex flex-col bg-neutral-900/40">
          
          {!isSuccess ? (
            <div className="animate-fade-in-down flex-1 flex flex-col h-full overflow-y-auto pr-2 custom-scrollbar">
              <h2 className="text-xl font-bold text-white mb-6">Select Date & Time</h2>
              
              <div className="flex flex-col lg:flex-row gap-6 mb-8">
                {/* 1. ปฏิทินแบบ Interactive */}
                <div className="flex-1 bg-black/30 rounded-2xl p-5 border border-white/5 shadow-inner">
                  <div className="flex justify-between items-center mb-5">
                    <span className="font-bold text-white text-lg">{monthNames[month]} {year}</span>
                    <div className="flex gap-2">
                      <button onClick={() => setCurrentMonth(new Date(year, month - 1, 1))} className="p-1.5 bg-white/5 hover:bg-white/10 rounded-lg transition-colors"><ChevronLeft size={16}/></button>
                      <button onClick={() => setCurrentMonth(new Date(year, month + 1, 1))} className="p-1.5 bg-white/5 hover:bg-white/10 rounded-lg transition-colors"><ChevronRight size={16}/></button>
                    </div>
                  </div>
                  <div className="grid grid-cols-7 gap-1 text-center mb-2">
                    {dayNames.map(d => <div key={d} className="text-[10px] text-neutral-500 font-bold uppercase mb-2">{d}</div>)}
                    {Array.from({ length: firstDayOfMonth }).map((_, i) => <div key={`e-${i}`} />)}
                    {Array.from({ length: daysInMonth }).map((_, i) => {
                      const day = i + 1;
                      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                      const isSelected = selectedDate === dateStr;
                      return (
                        <button key={day} onClick={() => { setSelectedDate(dateStr); setSelectedTime(""); }}
                          className={`h-10 rounded-xl text-sm font-semibold transition-all ${isSelected ? 'bg-emerald-500 text-black shadow-[0_0_10px_rgba(16,185,129,0.4)]' : 'text-neutral-300 hover:bg-white/10'}`}>
                          {day}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. กรอกเวลา (โชว์เมื่อเลือกวันแล้ว) */}
                <div className="w-full lg:w-48 flex flex-col gap-2">
                  <span className="text-sm font-semibold text-neutral-400 mb-2">{selectedDate ? 'Enter Time' : 'Select a date first'}</span>
                  {selectedDate ? (
                    <div className="flex flex-col gap-3">
                      <input 
                        type="time" 
                        value={selectedTime || ''}
                        onChange={(e) => setSelectedTime(e.target.value)}
                        className="w-full bg-black/40 border border-white/10 rounded-xl py-3 px-4 text-white focus:border-emerald-500/50 outline-none text-lg font-medium cursor-pointer"
                      />
                      {!selectedTime && <span className="text-xs text-rose-400 font-medium">* Please enter preferred time</span>}
                    </div>
                  ) : (
                    <div className="flex-1 border border-dashed border-white/10 rounded-xl flex items-center justify-center p-4 text-center text-xs text-neutral-600">
                      Pick a day on the calendar to enter time.
                    </div>
                  )}
                </div>
              </div>

              {/* 3. ฟอร์มกรอกข้อมูล (โชว์เมื่อกรอกเวลาแล้ว) */}
              <div className={`transition-all duration-500 overflow-hidden ${selectedTime ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="pt-4 border-t border-white/10">
                  <h2 className="text-lg font-bold text-white mb-4">Student Details</h2>
                  
                  <div className="space-y-4 mb-6">
                    {/* เอา Email ออก และให้ชื่อนักเรียนขยายเต็มบรรทัด */}
                    <div>
                      <label className="block text-xs font-semibold text-neutral-400 mb-1.5 uppercase tracking-wide">Student Name <span className="text-rose-400">*</span></label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" size={16} />
                        <input type="text" className="w-full bg-black/40 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-white focus:border-emerald-500/50 outline-none text-sm" placeholder="e.g. น้องสมชาย" />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-xs font-semibold text-neutral-400 mb-1.5 uppercase tracking-wide">Note / Remark (Optional)</label>
                      <div className="relative">
                        <MessageSquare className="absolute left-3 top-3 text-neutral-500" size={16} />
                        <textarea className="w-full bg-black/40 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-white focus:border-emerald-500/50 outline-none min-h-[80px] resize-none text-sm" placeholder="เนื้อหาที่อยากให้เน้นเป็นพิเศษ..." />
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <button onClick={handleConfirm} className="w-full md:w-auto px-8 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-bold transition-all shadow-[0_0_20px_rgba(52,211,153,0.2)]">
                      Confirm Booking
                    </button>
                  </div>
                </div>
              </div>
              
            </div>
          ) : (
            /* หน้าต่าง Success (อัปเดตข้อความ ไม่พูดถึงอีเมลแล้ว) */
            <div className="animate-fade-in-down flex flex-col items-center justify-center text-center h-full py-10">
              <div className="w-20 h-20 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(16,185,129,0.2)]">
                <CheckCircle2 className="text-emerald-400 w-10 h-10" />
              </div>
              <h2 className="text-3xl font-extrabold text-white mb-3">Booking Confirmed!</h2>
              <p className="text-neutral-400 mb-8 max-w-md">
                Your booking request has been sent to the teacher.<br/>
                See you on <span className="text-emerald-400 font-semibold">{selectedDate}</span> at <span className="text-emerald-400 font-semibold">{selectedTime}</span>!
              </p>
              <button onClick={() => { setIsSuccess(false); setSelectedDate(null); setSelectedTime(""); }} className="px-6 py-2.5 rounded-lg border border-white/10 text-white hover:bg-white/5 font-medium transition-all">
                Book Another Session
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}