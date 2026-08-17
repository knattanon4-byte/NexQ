"use client";
import React, { useState, ReactNode } from 'react';
import { LayoutDashboard, Users, Calendar as CalendarIcon, Settings, Bell, LogOut, ChevronLeft, ChevronRight, X, ExternalLink } from 'lucide-react';
import { NexQLogo } from './NexQLogo';

// ==========================================
// MOCK DATA
// ==========================================
const APPOINTMENTS = [
  { id: 1, date: '2026-10-12', time: '10:00', client: 'Alice M.', service: 'Code Review', status: 'Confirmed' },
  { id: 2, date: '2026-10-15', time: '14:00', client: 'Sompong J.', service: 'Math Tutoring', status: 'Confirmed' },
  { id: 3, date: '2026-10-15', time: '16:30', client: 'Wanna S.', service: 'Consulting', status: 'Pending' },
  { id: 4, date: '2026-10-18', time: '13:00', client: 'Kitti P.', service: 'Python Setup', status: 'Confirmed' },
  { id: 5, date: '2026-10-22', time: '09:00', client: 'John D.', service: 'Logic Fundamentals', status: 'Pending' },
];

export default function Dashboard({ onLogout, onViewPublicPage }: { onLogout: () => void, onViewPublicPage: () => void }) {
  const [activeTab, setActiveTab] = useState<'overview' | 'appointments' | 'clients'>('appointments');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // === State สำหรับ Calendar ใน Modal ===
  const [modalMonth, setModalMonth] = useState(new Date(2026, 9, 1)); // เริ่มที่ Oct 2026
  const [modalSelectedDate, setModalSelectedDate] = useState<string | null>(null);

  const mYear = modalMonth.getFullYear();
  const mMonth = modalMonth.getMonth();
  const mDaysInMonth = new Date(mYear, mMonth + 1, 0).getDate();
  const mFirstDay = new Date(mYear, mMonth, 1).getDay();
  const monthNamesShort = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  return (
    <div className="flex min-h-screen bg-neutral-950 text-neutral-200 font-sans selection:bg-emerald-500/30">
      
      {/* 🔴 Modal Popup สำหรับเพิ่มนัดหมายฝั่ง Admin */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in-down">
          <div className="bg-neutral-900 border border-white/10 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl flex flex-col max-h-[95vh]">
            <div className="flex justify-between items-center p-5 lg:p-6 border-b border-white/5 shrink-0">
              <h3 className="text-base lg:text-lg font-bold text-white">Add Manual Appointment</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-neutral-400 hover:text-white transition-colors"><X size={20} /></button>
            </div>
            
            <div className="p-5 lg:p-6 space-y-5 overflow-y-auto custom-scrollbar">
              <div>
                <label className="block text-xs font-semibold text-neutral-400 mb-1.5 uppercase tracking-wide">Student Name <span className="text-rose-400">*</span></label>
                <input type="text" className="w-full bg-black/40 border border-white/10 rounded-xl py-2.5 px-3 text-white outline-none focus:border-emerald-500/50 text-sm" placeholder="e.g. น้องสมชาย" />
              </div>
              
              <div className="grid grid-cols-1 gap-5 border border-white/5 bg-black/20 p-4 rounded-xl">
                {/* 1. Mini Calendar */}
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <label className="text-xs font-semibold text-neutral-400 uppercase tracking-wide">Select Date</label>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-white">{monthNamesShort[mMonth]} {mYear}</span>
                      <div className="flex gap-1">
                        <button onClick={() => setModalMonth(new Date(mYear, mMonth - 1, 1))} className="p-1 hover:bg-white/10 rounded"><ChevronLeft size={14}/></button>
                        <button onClick={() => setModalMonth(new Date(mYear, mMonth + 1, 1))} className="p-1 hover:bg-white/10 rounded"><ChevronRight size={14}/></button>
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-7 gap-1 text-center">
                    {["Su","Mo","Tu","We","Th","Fr","Sa"].map(d => <div key={d} className="text-[10px] text-neutral-600 font-bold mb-1">{d}</div>)}
                    {Array.from({ length: mFirstDay }).map((_, i) => <div key={`e-${i}`} />)}
                    {Array.from({ length: mDaysInMonth }).map((_, i) => {
                      const day = i + 1;
                      const dateStr = `${mYear}-${String(mMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                      const isSelected = modalSelectedDate === dateStr;
                      return (
                        <button key={day} onClick={() => setModalSelectedDate(dateStr)}
                          className={`h-8 rounded-lg text-xs font-semibold transition-all ${isSelected ? 'bg-emerald-500 text-black shadow-[0_0_8px_rgba(16,185,129,0.4)]' : 'text-neutral-300 hover:bg-white/10'}`}>
                          {day}
                        </button>
                      );
                    })}
                  </div>
                  {modalSelectedDate && <p className="text-xs text-emerald-400 text-center mt-3 font-medium">Selected: {modalSelectedDate}</p>}
                </div>

                {/* 2. Time Dropdown */}
                <div>
                  <label className="block text-xs font-semibold text-neutral-400 mb-1.5 uppercase tracking-wide">Time <span className="text-rose-400">*</span></label>
                  <select className="w-full bg-black/40 border border-white/10 rounded-xl py-2.5 px-3 text-white outline-none focus:border-emerald-500/50 appearance-none cursor-pointer text-sm">
                    <option value="" disabled selected>Select Time</option>
                    <option value="10:00">10:00</option>
                    <option value="13:00">13:00</option>
                    <option value="14:30">14:30</option>
                    <option value="16:00">16:00</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label className="block text-xs font-semibold text-neutral-400 mb-1.5 uppercase tracking-wide">Note / Remark</label>
                <textarea 
                  className="w-full bg-black/40 border border-white/10 rounded-xl py-2.5 px-3 text-white outline-none focus:border-emerald-500/50 h-20 resize-none text-sm" 
                  placeholder="e.g. นัดชดเชย..." 
                />
              </div>
              <button onClick={() => { setIsModalOpen(false); setModalSelectedDate(null); }} className="w-full py-3 mt-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-bold shadow-[0_0_15px_rgba(52,211,153,0.2)] transition-all">
                Save Appointment
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Sidebar Desktop */}
      <aside className="w-64 border-r border-white/5 bg-neutral-950/50 flex-col justify-between p-4 hidden lg:flex">
        <div>
          <div className="font-bold text-2xl tracking-tighter flex items-center gap-3 mb-8 px-3 pt-2">
            <NexQLogo className="w-7 h-7" />
            <span className="text-white">Nex<span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Q</span></span>
          </div>
          <div className="space-y-2">
            <p className="text-xs font-semibold text-neutral-600 uppercase tracking-wider mb-4 px-3">Menu</p>
            <NavItem icon={<LayoutDashboard size={18} />} label="Overview" active={activeTab === 'overview'} onClick={() => setActiveTab('overview')} />
            <NavItem icon={<CalendarIcon size={18} />} label="Appointments" active={activeTab === 'appointments'} onClick={() => setActiveTab('appointments')} />
            <NavItem icon={<Users size={18} />} label="Students" active={activeTab === 'clients'} onClick={() => setActiveTab('clients')} />
          </div>
        </div>
        <div className="space-y-2">
          <button onClick={onViewPublicPage} className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-emerald-400 hover:bg-emerald-500/10 transition-all border border-emerald-500/20 mb-2">
            <span className="text-sm font-bold">View Public Page</span>
            <ExternalLink size={14} />
          </button>
          <button onClick={onLogout} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-rose-400 hover:bg-rose-500/10 transition-all">
            <LogOut size={18} /><span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 pb-24 lg:pb-8 bg-black/20 relative z-10 w-full">
        <header className="flex justify-between items-center mb-6 lg:mb-8">
          <div>
            <div className="font-bold text-xl flex items-center gap-2 mb-1 lg:hidden">
              <NexQLogo className="w-5 h-5" />
              <span className="text-white">Nex<span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Q</span></span>
            </div>
            <h2 className="text-xl lg:text-2xl font-bold text-white leading-tight">
              {activeTab === 'overview' && 'Dashboard Overview'}
              {activeTab === 'appointments' && 'Manage Appointments'}
              {activeTab === 'clients' && 'Student Database'}
            </h2>
            <p className="text-xs lg:text-sm text-neutral-400">Welcome back, Boss.</p>
          </div>
          <div className="flex items-center gap-3 lg:gap-4">
            <button className="p-2 rounded-lg bg-neutral-900 border border-white/10 hover:text-emerald-400 relative transition-all">
              <Bell size={18} /><span className="absolute top-1.5 right-1.5 w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_5px_#10b981]"></span>
            </button>
            <div className="w-8 h-8 lg:w-9 lg:h-9 rounded-full bg-gradient-to-tr from-emerald-500 to-cyan-500 p-[2px] cursor-pointer">
              <div className="w-full h-full rounded-full bg-neutral-900 border border-black"></div>
            </div>
          </div>
        </header>

        {activeTab === 'overview' && <OverviewTab />}
        {activeTab === 'appointments' && <AppointmentsTab onOpenNewAppointment={() => setIsModalOpen(true)} />}
        {activeTab === 'clients' && <div className="text-center py-20 text-neutral-500">Student system coming soon...</div>}
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="lg:hidden fixed bottom-0 left-0 w-full bg-neutral-950/90 border-t border-white/5 backdrop-blur-xl z-50 flex justify-around items-center p-3 pb-safe">
        <MobileNavItem icon={<LayoutDashboard size={20} />} label="Overview" active={activeTab === 'overview'} onClick={() => setActiveTab('overview')} />
        <MobileNavItem icon={<CalendarIcon size={20} />} label="Calendar" active={activeTab === 'appointments'} onClick={() => setActiveTab('appointments')} />
        <MobileNavItem icon={<Users size={20} />} label="Students" active={activeTab === 'clients'} onClick={() => setActiveTab('clients')} />
        <button onClick={onViewPublicPage} className="flex flex-col items-center gap-1 p-2 text-emerald-400 hover:text-emerald-300">
           <ExternalLink size={20} />
           <span className="text-[10px] font-bold">Public</span>
        </button>
      </div>

    </div>
  );
}

// ==========================================
// TAB 1: Overview
// ==========================================
function OverviewTab() {
  return (
    <div className="animate-fade-in-down">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6 mb-6 lg:mb-8">
        <StatCard title="Total Students" value="1,248" trend="+12%" />
        <StatCard title="Active Bookings" value="5" trend="+2%" />
        <StatCard title="Revenue (THB)" value="฿45,200" trend="+18%" highlight />
      </div>
      <div className="bg-neutral-900/50 border border-white/5 rounded-2xl overflow-hidden backdrop-blur-sm w-full">
        <div className="px-4 lg:px-6 py-4 lg:py-5 border-b border-white/5 flex justify-between items-center">
          <h3 className="text-base lg:text-lg font-semibold text-white">Recent Appointments</h3>
        </div>
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left border-collapse min-w-[500px]">
            <thead>
              <tr className="text-xs uppercase tracking-wider text-neutral-500 bg-black/20">
                <th className="px-4 lg:px-6 py-3 lg:py-4 font-medium whitespace-nowrap">Student</th>
                <th className="px-4 lg:px-6 py-3 lg:py-4 font-medium whitespace-nowrap">Service</th>
                <th className="px-4 lg:px-6 py-3 lg:py-4 font-medium whitespace-nowrap">Date & Time</th>
                <th className="px-4 lg:px-6 py-3 lg:py-4 font-medium whitespace-nowrap">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-sm">
              {APPOINTMENTS.slice(0, 3).map(app => (
                <TableRow key={app.id} name={app.client} service={app.service} time={`${app.date} | ${app.time}`} status={app.status} />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// TAB 2: Appointments
// ==========================================
function AppointmentsTab({ onOpenNewAppointment }: { onOpenNewAppointment: () => void }) {
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [currentMonth, setCurrentMonth] = useState(new Date(2026, 9, 1)); // October 2026

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const dayNames = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

  const prevMonth = () => setCurrentMonth(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentMonth(new Date(year, month + 1, 1));

  const handleDateClick = (day: number) => {
    const clickedDateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    setSelectedDate(selectedDate === clickedDateStr ? null : clickedDateStr);
  };

  const filteredAppointments = selectedDate 
    ? APPOINTMENTS.filter(app => app.date === selectedDate)
    : APPOINTMENTS;

  return (
    <div className="animate-fade-in-down flex flex-col xl:flex-row gap-4 lg:gap-6 w-full">
      
      {/* ส่วนซ้าย: ปฏิทิน */}
      <div className="w-full xl:w-1/3 bg-neutral-900/50 border border-white/5 rounded-2xl p-4 lg:p-6 backdrop-blur-sm h-fit shrink-0">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg lg:text-xl font-bold text-white">{monthNames[month]} {year}</h3>
          <div className="flex gap-1 lg:gap-2">
            <button onClick={prevMonth} className="p-1.5 lg:p-2 rounded-lg bg-black/40 hover:bg-white/10 text-neutral-400 transition-colors"><ChevronLeft size={18} /></button>
            <button onClick={nextMonth} className="p-1.5 lg:p-2 rounded-lg bg-black/40 hover:bg-white/10 text-neutral-400 transition-colors"><ChevronRight size={18} /></button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-y-2 lg:gap-y-4 gap-x-1 text-center mb-2">
          {dayNames.map(day => (
            <div key={day} className="text-[10px] lg:text-xs font-semibold text-neutral-500 uppercase">{day}</div>
          ))}
          
          {Array.from({ length: firstDayOfMonth }).map((_, i) => <div key={`empty-${i}`} />)}

          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1;
            const currentDateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            const hasAppointment = APPOINTMENTS.some(app => app.date === currentDateStr);
            const isSelected = selectedDate === currentDateStr;

            return (
              <button 
                key={day}
                onClick={() => handleDateClick(day)}
                className={`
                  relative flex flex-col items-center justify-center h-10 lg:h-12 w-full rounded-lg text-sm font-medium transition-all duration-300
                  ${isSelected ? 'bg-emerald-500 text-black shadow-[0_0_15px_rgba(52,211,153,0.3)]' : 'text-neutral-300 hover:bg-white/10'}
                `}
              >
                {day}
                {hasAppointment && (
                  <span className={`absolute bottom-1 lg:bottom-1.5 w-1 h-1 rounded-full ${isSelected ? 'bg-black' : 'bg-emerald-500 shadow-[0_0_5px_rgba(16,185,129,0.8)]'}`}></span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* ส่วนขวา: ตารางข้อมูล */}
      <div className="w-full xl:w-2/3 flex flex-col gap-4 lg:gap-6 min-w-0">
        
        <div className="flex flex-row justify-between items-center bg-neutral-900/50 border border-white/5 rounded-2xl p-3 lg:p-4 backdrop-blur-sm gap-2">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400 shrink-0">
              <CalendarIcon size={18} className="lg:w-5 lg:h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm lg:text-base text-white font-bold truncate">
                {selectedDate ? `${selectedDate}` : 'All Upcoming'}
              </h3>
              <p className="text-[10px] lg:text-xs text-neutral-400 truncate">
                {filteredAppointments.length} {filteredAppointments.length === 1 ? 'session' : 'sessions'}
              </p>
            </div>
          </div>
          
          <button 
            onClick={onOpenNewAppointment}
            className="px-3 py-2 lg:px-4 lg:py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black text-xs lg:text-sm font-bold transition-all shadow-[0_0_15px_rgba(52,211,153,0.2)] shrink-0"
          >
            + New
          </button>
        </div>

        <div className="bg-neutral-900/50 border border-white/5 rounded-2xl overflow-hidden backdrop-blur-sm flex-1 w-full">
          {filteredAppointments.length > 0 ? (
            <div className="overflow-x-auto w-full">
              <table className="w-full text-left border-collapse min-w-[550px]">
                <thead>
                  <tr className="text-[10px] lg:text-xs uppercase tracking-wider text-neutral-500 bg-black/20">
                    <th className="px-4 lg:px-6 py-3 lg:py-4 font-medium whitespace-nowrap">Date & Time</th>
                    <th className="px-4 lg:px-6 py-3 lg:py-4 font-medium whitespace-nowrap">Student</th>
                    <th className="px-4 lg:px-6 py-3 lg:py-4 font-medium whitespace-nowrap">Service</th>
                    <th className="px-4 lg:px-6 py-3 lg:py-4 font-medium whitespace-nowrap">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-xs lg:text-sm">
                  {filteredAppointments.map(app => (
                    <DetailedTableRow key={app.id} date={app.date} time={app.time} client={app.client} service={app.service} status={app.status} />
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 lg:py-20 text-neutral-500">
              <CalendarIcon size={40} className="mb-4 opacity-20" />
              <p className="text-sm lg:text-base">No appointments for this date.</p>
              <p className="text-[10px] lg:text-xs mt-1">Enjoy your free time, Boss!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// UI Components ย่อย
// ==========================================
function NavItem({ icon, label, active, onClick }: { icon: ReactNode, label: string, active?: boolean, onClick?: () => void }) {
  return <button onClick={onClick} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${active ? 'bg-emerald-500/10 text-emerald-400' : 'text-neutral-400 hover:bg-white/5'}`}>{icon}<span>{label}</span></button>;
}

function MobileNavItem({ icon, label, active, onClick }: { icon: ReactNode, label: string, active?: boolean, onClick?: () => void }) {
  return (
    <button onClick={onClick} className={`flex flex-col items-center gap-1 p-2 w-16 transition-all ${active ? 'text-emerald-400' : 'text-neutral-500 hover:text-neutral-400'}`}>
      {icon}
      <span className="text-[10px] font-medium">{label}</span>
    </button>
  );
}

function StatCard({ title, value, trend, highlight }: { title: string, value: string, trend: string, highlight?: boolean }) {
  return (
    <div className={`p-4 lg:p-6 rounded-2xl border ${highlight ? 'bg-emerald-900/10 border-emerald-500/20' : 'bg-neutral-900/50 border-white/5'}`}>
      <p className="text-xs lg:text-sm text-neutral-400 mb-1 lg:mb-2">{title}</p>
      <div className="flex justify-between items-end">
        <h4 className={`text-2xl lg:text-3xl font-bold ${highlight ? 'text-emerald-400' : 'text-white'}`}>{value}</h4>
        <span className="text-emerald-400 text-[10px] lg:text-xs bg-emerald-500/10 px-2 py-0.5 rounded">{trend}</span>
      </div>
    </div>
  );
}

function TableRow({ name, service, time, status }: { name: string, service: string, time: string, status: string }) {
  return (
    <tr className="hover:bg-white/[0.02] transition-colors">
      <td className="px-4 lg:px-6 py-3 lg:py-4 text-white font-medium whitespace-nowrap">{name}</td>
      <td className="px-4 lg:px-6 py-3 lg:py-4 text-neutral-400 whitespace-nowrap">{service}</td>
      <td className="px-4 lg:px-6 py-3 lg:py-4 text-neutral-400 whitespace-nowrap">{time}</td>
      <td className="px-4 lg:px-6 py-3 lg:py-4 whitespace-nowrap">
        <span className={`px-2 py-1 rounded-full text-[10px] lg:text-xs font-medium border ${status === 'Confirmed' ? 'text-emerald-400 border-emerald-500/20 bg-emerald-500/10' : 'text-amber-400 border-amber-500/20 bg-amber-500/10'}`}>{status}</span>
      </td>
    </tr>
  );
}

function DetailedTableRow({ date, time, client, service, status }: { date: string, time: string, client: string, service: string, status: string }) {
  return (
    <tr className="hover:bg-white/[0.02] transition-colors">
      <td className="px-4 lg:px-6 py-3 lg:py-4 whitespace-nowrap">
        <div className="text-white font-medium">{date}</div>
        <div className="text-emerald-400/80 text-[10px] lg:text-xs font-semibold mt-0.5">{time}</div>
      </td>
      <td className="px-4 lg:px-6 py-3 lg:py-4 text-white whitespace-nowrap">{client}</td>
      <td className="px-4 lg:px-6 py-3 lg:py-4 text-neutral-400 whitespace-nowrap">{service}</td>
      <td className="px-4 lg:px-6 py-3 lg:py-4 whitespace-nowrap">
        <span className={`px-2 py-1 rounded-full text-[10px] lg:text-xs font-medium border ${status === 'Confirmed' ? 'text-emerald-400 border-emerald-500/20 bg-emerald-500/10' : 'text-amber-400 border-amber-500/20 bg-amber-500/10'}`}>{status}</span>
      </td>
    </tr>
  );
}