import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  User, 
  FileText, 
  ClipboardList, 
  PlusCircle, 
  Briefcase, 
  MapPin, 
  Truck, 
  LogOut, 
  Settings,
  Calendar,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  ChevronRight,
  Menu as MenuIcon,
  X,
  Bell,
  Search,
  Filter,
  ArrowRight,
  Plus,
  MapPinned,
  History,
  UserCircle
} from 'lucide-react';
import { 
  Screen, 
  NAVIGATION_ITEMS, 
  MOCK_USER, 
  MOCK_LEAVES, 
  MOCK_LEADS, 
  MOCK_TRAVEL,
  MOCK_NOTIFICATIONS,
  MOCK_SERVICE_REPORTS,
  Lead,
  TravelAllowance,
  ServiceReport
} from './types';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [checkInTime, setCheckInTime] = useState<string | null>(null);
  const [checkOutTime, setCheckOutTime] = useState<string | null>(null);
  const [showNotifications, setShowNotifications] = useState(false);
  const [selectedNotification, setSelectedNotification] = useState<any | null>(null);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [selectedTravel, setSelectedTravel] = useState<TravelAllowance | null>(null);
  const [selectedService, setSelectedService] = useState<ServiceReport | null>(null);

  const toggleCheckIn = () => {
    if (!isCheckedIn) {
      setIsCheckedIn(true);
      setCheckInTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
      setCheckOutTime(null);
    }
  };

  const toggleCheckOut = () => {
    if (isCheckedIn) {
      setIsCheckedIn(false);
      setCheckOutTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    }
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home': return (
        <HomeScreen 
          onCheckIn={toggleCheckIn} 
          onCheckOut={toggleCheckOut}
          isCheckedIn={isCheckedIn} 
          checkInTime={checkInTime} 
          checkOutTime={checkOutTime}
          onNavigate={setCurrentScreen}
        />
      );
      case 'profile': return <ProfileScreen />;
      case 'leave-application': return <LeaveApplicationScreen />;
      case 'leave-report': return <LeaveReportScreen />;
      case 'lead-generation': return (
        <LeadGenerationScreen 
          key={selectedLead?.id || 'new'}
          initialData={selectedLead} 
          onCancel={() => { setSelectedLead(null); setCurrentScreen('lead-report'); }} 
        />
      );
      case 'lead-report': return (
        <LeadReportScreen 
          onUpdate={(lead) => { setSelectedLead(lead); setCurrentScreen('lead-generation'); }} 
          onNewLead={() => { setSelectedLead(null); setCurrentScreen('lead-generation'); }}
        />
      );
      case 'service-enquiry': return <ServiceEnquiryScreen onCancel={() => setCurrentScreen('service-report')} />;
      case 'service-report': return <ServiceReportScreen onCreateNew={() => setCurrentScreen('service-enquiry')} onViewDetails={setSelectedService} />;
      case 'tour-details': return <TourDetailsScreen />;
      case 'travelling-allowance': return <TravellingAllowanceScreen onCancel={() => setCurrentScreen('travelling-report')} />;
      case 'travelling-report': return <TravellingReportScreen onViewDetails={setSelectedTravel} />;
      case 'settings': return <SettingsScreen />;
      default: return (
        <HomeScreen 
          onCheckIn={toggleCheckIn} 
          onCheckOut={toggleCheckOut}
          isCheckedIn={isCheckedIn} 
          checkInTime={checkInTime} 
          checkOutTime={checkOutTime}
          onNavigate={setCurrentScreen}
        />
      );
    }
  };

  const currentItem = NAVIGATION_ITEMS.find(item => item.id === currentScreen) || { label: 'Dashboard' };

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      {/* Sidebar for Desktop */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-white border-r border-slate-200 transform transition-transform duration-300 lg:relative lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full">
          <div className="p-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">F</div>
              <span className="font-bold text-xl tracking-tight text-slate-900">Fields Group</span>
            </div>
            <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-lg">
              <X size={20} />
            </button>
          </div>

          <nav className="flex-1 px-4 py-2 overflow-y-auto space-y-1">
            {NAVIGATION_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentScreen(item.id as Screen);
                  setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  currentScreen === item.id 
                    ? 'bg-indigo-50 text-indigo-600 font-semibold' 
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <item.icon size={20} />
                <span>{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="p-4 border-t border-slate-100">
            <button className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-xl transition-all duration-200">
              <LogOut size={20} />
              <span className="font-medium">Log Out</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-8 z-30">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg">
              <MenuIcon size={24} />
            </button>
            <h1 className="text-lg font-semibold text-slate-900">{currentItem.label}</h1>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="relative">
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className={`p-2 hover:bg-slate-100 rounded-full relative transition-colors ${showNotifications ? 'bg-slate-100 text-indigo-600' : 'text-slate-500'}`}
              >
                <Bell size={20} />
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
              </button>

              {/* Notifications Dropdown */}
              <AnimatePresence>
                {showNotifications && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-[-60px] sm:right-0 mt-2 w-[calc(100vw-2rem)] sm:w-80 bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden z-50"
                  >
                    <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                      <h3 className="font-bold text-slate-900">Notifications</h3>
                      <button className="text-xs text-indigo-600 font-semibold hover:underline">Mark all as read</button>
                    </div>
                    <div className="max-h-[400px] overflow-y-auto">
                      {MOCK_NOTIFICATIONS.map((notif) => (
                        <div 
                          key={notif.id} 
                          onClick={() => {
                            setSelectedNotification(notif);
                            setShowNotifications(false);
                          }}
                          className={`p-4 border-b border-slate-50 hover:bg-slate-50 transition-colors cursor-pointer ${!notif.isRead ? 'bg-indigo-50/30' : ''}`}
                        >
                          <div className="flex gap-3">
                            <div className={`w-2 h-2 mt-1.5 rounded-full shrink-0 ${
                              notif.type === 'success' ? 'bg-emerald-500' : 
                              notif.type === 'warning' ? 'bg-orange-500' : 'bg-blue-500'
                            }`} />
                            <div className="flex-1">
                              <p className="text-sm font-bold text-slate-900 leading-tight mb-1">{notif.title}</p>
                              <p className="text-xs text-slate-600 leading-relaxed mb-2 line-clamp-2">{notif.message}</p>
                              <p className="text-[10px] text-slate-400 font-medium">{notif.time}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <button className="w-full p-3 text-center text-sm font-bold text-slate-500 hover:bg-slate-50 transition-colors">
                      View All Notifications
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <div className="h-8 w-[1px] bg-slate-200 mx-1"></div>
            <div className="flex items-center gap-3 pl-1">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold text-slate-900 leading-none">{MOCK_USER.name}</p>
                <p className="text-xs text-slate-500 mt-1">{MOCK_USER.designation}</p>
              </div>
              <img src={MOCK_USER.avatar} alt="Avatar" className="w-9 h-9 rounded-full bg-slate-100 border border-slate-200" />
            </div>
          </div>
        </header>

        {/* Screen Content */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-8 pb-24 lg:pb-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentScreen}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="max-w-4xl mx-auto"
            >
              {renderScreen()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Detail Modals */}
        <DetailModal 
          isOpen={!!selectedNotification} 
          onClose={() => setSelectedNotification(null)} 
          title="Notification"
        >
          {selectedNotification && (
            <div className="space-y-4">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${
                selectedNotification.type === 'success' ? 'bg-emerald-100 text-emerald-600' : 
                selectedNotification.type === 'warning' ? 'bg-orange-100 text-orange-600' : 'bg-blue-100 text-blue-600'
              }`}>
                <Bell size={24} />
              </div>
              <h4 className="text-xl font-bold text-slate-900">{selectedNotification.title}</h4>
              <p className="text-slate-600 leading-relaxed">{selectedNotification.message}</p>
              <div className="pt-4 border-t border-slate-100">
                <p className="text-xs text-slate-400 font-medium">{selectedNotification.time}</p>
              </div>
            </div>
          )}
        </DetailModal>

        <DetailModal 
          isOpen={!!selectedTravel} 
          onClose={() => setSelectedTravel(null)} 
          title="Travel Details"
        >
          {selectedTravel && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <DetailItem label="Date" value={selectedTravel.date} />
                <DetailItem label="Mode" value={selectedTravel.mode} />
                <DetailItem label="Start KM" value={selectedTravel.startKm.toString()} />
                <DetailItem label="End KM" value={selectedTravel.endKm.toString()} />
                <DetailItem label="Start Location" value={selectedTravel.startLocation} />
                <DetailItem label="End Location" value={selectedTravel.endLocation} />
                <DetailItem label="Total Amount" value={`₹${selectedTravel.totalAmount}`} />
                <DetailItem label="Status" value={selectedTravel.status} />
              </div>
            </div>
          )}
        </DetailModal>

        <DetailModal 
          isOpen={!!selectedService} 
          onClose={() => setSelectedService(null)} 
          title="Service Report Details"
        >
          {selectedService && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <DetailItem label="Call ID" value={selectedService.callId} />
                <DetailItem label="Customer" value={selectedService.customerName} />
                <DetailItem label="Machine Sr. No" value={selectedService.machineSrNo} />
                <DetailItem label="Model" value={selectedService.model} />
                <DetailItem label="Service Type" value={selectedService.serviceType} />
                <DetailItem label="Date" value={selectedService.date} />
                <DetailItem label="Status" value={selectedService.status} />
              </div>
            </div>
          )}
        </DetailModal>

        {/* Bottom Nav for Mobile */}
        <nav className="lg:hidden fixed bottom-0 inset-x-0 bg-white border-t border-slate-200 px-6 py-3 flex justify-between items-center z-40">
          <button onClick={() => setCurrentScreen('home')} className={`flex flex-col items-center gap-1 ${currentScreen === 'home' ? 'text-indigo-600' : 'text-slate-400'}`}>
            <Home size={22} />
            <span className="text-[10px] font-medium">Home</span>
          </button>
          <button onClick={() => setCurrentScreen('profile')} className={`flex flex-col items-center gap-1 ${currentScreen === 'profile' ? 'text-indigo-600' : 'text-slate-400'}`}>
            <UserCircle size={22} />
            <span className="text-[10px] font-medium">Profile</span>
          </button>
          <button onClick={() => setCurrentScreen('lead-report')} className={`flex flex-col items-center gap-1 ${currentScreen === 'lead-report' ? 'text-indigo-600' : 'text-slate-400'}`}>
            <History size={22} />
            <span className="text-[10px] font-medium">Reports</span>
          </button>
          <button onClick={() => setCurrentScreen('settings')} className={`flex flex-col items-center gap-1 ${currentScreen === 'settings' ? 'text-indigo-600' : 'text-slate-400'}`}>
            <Settings size={22} />
            <span className="text-[10px] font-medium">Settings</span>
          </button>
        </nav>
      </main>
    </div>
  );
}

// --- Screens ---

function HomeScreen({ onCheckIn, onCheckOut, isCheckedIn, checkInTime, checkOutTime, onNavigate }: { onCheckIn: () => void, onCheckOut: () => void, isCheckedIn: boolean, checkInTime: string | null, checkOutTime: string | null, onNavigate: (s: Screen) => void }) {
  return (
    <div className="space-y-6">
      {/* Welcome Card */}
      <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-3xl p-6 text-white shadow-lg shadow-indigo-200 relative overflow-hidden">
        <div className="relative z-10">
          <p className="text-indigo-100 font-medium mb-1">Welcome back,</p>
          <h2 className="text-3xl font-bold mb-4">{MOCK_USER.name}</h2>
          <div className="flex flex-wrap gap-4">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl px-4 py-2 flex items-center gap-2">
              <Briefcase size={16} className="text-indigo-200" />
              <span className="text-sm font-medium">ID: {MOCK_USER.id}</span>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl px-4 py-2 flex items-center gap-2">
              <MapPin size={16} className="text-indigo-200" />
              <span className="text-sm font-medium">{MOCK_USER.designation}</span>
            </div>
          </div>
        </div>
        <div className="absolute -right-8 -bottom-8 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
      </div>

      {/* Attendance Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="glass-card rounded-3xl p-6 flex items-center justify-between">
          <div>
            <h3 className="text-slate-500 text-sm font-medium mb-1">Check In</h3>
            <p className="text-2xl font-bold text-slate-900">{checkInTime || 'Not Available'}</p>
          </div>
          <button 
            onClick={onCheckIn}
            disabled={isCheckedIn}
            className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 ${isCheckedIn ? 'bg-indigo-100 text-indigo-400 cursor-not-allowed' : 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 hover:scale-105 active:scale-95'}`}
          >
            {isCheckedIn ? <CheckCircle2 size={28} /> : <ArrowRight size={28} />}
          </button>
        </div>
        <div className="glass-card rounded-3xl p-6 flex items-center justify-between">
          <div>
            <h3 className="text-slate-500 text-sm font-medium mb-1">Check Out</h3>
            <p className="text-2xl font-bold text-slate-900">{checkOutTime || 'Not Available'}</p>
          </div>
          <button 
            onClick={onCheckOut}
            disabled={!isCheckedIn}
            className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 ${!isCheckedIn ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-red-600 text-white shadow-lg shadow-red-200 hover:scale-105 active:scale-95'}`}
          >
            <LogOut size={28} />
          </button>
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h3 className="text-lg font-bold text-slate-900 mb-4 px-1">Quick Actions</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: 'New Lead', icon: PlusCircle, color: 'bg-emerald-50 text-emerald-600', screen: 'lead-generation' },
            { label: 'Leave', icon: FileText, color: 'bg-orange-50 text-orange-600', screen: 'leave-application' },
            { label: 'Travel', icon: Truck, color: 'bg-blue-50 text-blue-600', screen: 'travelling-allowance' },
            { label: 'Enquiry', icon: AlertCircle, color: 'bg-purple-50 text-purple-600', screen: 'service-enquiry' },
          ].map((action, i) => (
            <button 
              key={i} 
              onClick={() => onNavigate(action.screen as Screen)}
              className="glass-card rounded-2xl p-4 flex flex-col items-center gap-3 hover:shadow-md transition-all duration-200 group"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${action.color} group-hover:scale-110 transition-transform`}>
                <action.icon size={24} />
              </div>
              <span className="text-sm font-semibold text-slate-700">{action.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <div className="flex items-center justify-between mb-4 px-1">
          <h3 className="text-lg font-bold text-slate-900">Recent Leads</h3>
          <button onClick={() => onNavigate('lead-report')} className="text-indigo-600 text-sm font-semibold hover:underline">View All</button>
        </div>
        <div className="space-y-3">
          {MOCK_LEADS.slice(0, 2).map((lead) => (
            <div key={lead.id} className="glass-card rounded-2xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-600">
                  <User size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">{lead.customerName}</h4>
                  <p className="text-xs text-slate-500">{lead.model} • {lead.createDate}</p>
                </div>
              </div>
              <ChevronRight size={20} className="text-slate-300" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProfileScreen() {
  const [isEditing, setIsEditing] = useState(false);
  const [userData, setUserData] = useState({
    name: MOCK_USER.name,
    designation: MOCK_USER.designation,
    email: MOCK_USER.email,
    contact: MOCK_USER.contact,
    address: MOCK_USER.address
  });

  const handleSave = () => {
    setIsEditing(false);
    alert('Profile updated successfully!');
  };

  return (
    <div className="space-y-6">
      <div className="glass-card rounded-3xl overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-indigo-500 to-indigo-700"></div>
        <div className="px-6 pb-6 -mt-12">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 mb-6">
            <img src={MOCK_USER.avatar} alt="Profile" className="w-24 h-24 rounded-3xl border-4 border-white shadow-md bg-white" />
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-slate-900">{userData.name}</h2>
              <p className="text-slate-500 font-medium">{userData.designation}</p>
            </div>
            <button 
              onClick={() => isEditing ? handleSave() : setIsEditing(true)}
              className="btn-primary py-2 px-4 text-sm"
            >
              {isEditing ? 'Save Changes' : 'Edit Profile'}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Personal Information</h3>
              <div className="space-y-3">
                <InfoRow label="Employee ID" value={MOCK_USER.id} />
                <InfoRow label="Gender" value={MOCK_USER.gender} />
                {isEditing ? (
                  <>
                    <FormGroup label="Email" placeholder="Enter email" value={userData.email} onChange={(v) => setUserData({...userData, email: v})} />
                    <FormGroup label="Contact" placeholder="Enter contact" value={userData.contact} onChange={(v) => setUserData({...userData, contact: v})} />
                    <FormGroup label="Address" placeholder="Enter address" value={userData.address} onChange={(v) => setUserData({...userData, address: v})} />
                  </>
                ) : (
                  <>
                    <InfoRow label="Email" value={userData.email} />
                    <InfoRow label="Contact" value={userData.contact} />
                    <InfoRow label="Address" value={userData.address} />
                  </>
                )}
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Professional Details</h3>
              <div className="space-y-3">
                <InfoRow label="Department" value={MOCK_USER.department} />
                <InfoRow label="Designation" value={userData.designation} />
                <InfoRow label="Joining Date" value={MOCK_USER.joiningDate} />
                <InfoRow label="Reporting To" value="Operations Head" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoRow({ label, value }: { label: string, value: string }) {
  return (
    <div className="flex flex-col">
      <span className="text-xs text-slate-400 font-medium">{label}</span>
      <span className="text-slate-700 font-medium">{value}</span>
    </div>
  );
}

function LeaveApplicationScreen() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (isSubmitted) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card rounded-3xl p-12 flex flex-col items-center text-center space-y-6"
      >
        <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center">
          <CheckCircle2 size={48} />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Application Submitted!</h2>
          <p className="text-slate-500 mt-2 max-w-xs mx-auto">Your leave request has been sent for approval. You can track the status in the Leave Report section.</p>
        </div>
        <button onClick={() => setIsSubmitted(false)} className="btn-primary px-8">Apply Another</button>
      </motion.div>
    );
  }

  return (
    <div className="glass-card rounded-3xl p-6 lg:p-8">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center">
          <FileText size={24} />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-900">Apply for Leave</h2>
          <p className="text-sm text-slate-500">Submit your leave request for approval</p>
        </div>
      </div>

      <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setIsSubmitted(true); }}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="label">From Date</label>
            <input type="date" className="input-field" defaultValue="2026-03-11" />
          </div>
          <div>
            <label className="label">To Date</label>
            <input type="date" className="input-field" defaultValue="2026-03-11" />
          </div>
        </div>

        <div>
          <label className="label">Leave Type</label>
          <div className="flex gap-4">
            {['Full Day', 'Half Day'].map((type) => (
              <label key={type} className="flex-1 cursor-pointer group">
                <input type="radio" name="leaveType" className="sr-only peer" defaultChecked={type === 'Full Day'} />
                <div className="p-4 border border-slate-200 rounded-2xl text-center font-medium text-slate-600 transition-all peer-checked:bg-indigo-50 peer-checked:border-indigo-600 peer-checked:text-indigo-600 group-hover:border-slate-300">
                  {type}
                </div>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="label">Reasons</label>
          <textarea className="input-field min-h-[120px] resize-none" placeholder="Enter your reasons here..."></textarea>
        </div>

        <button type="submit" className="btn-primary w-full">Submit Application</button>
      </form>
    </div>
  );
}

function LeaveReportScreen() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-xl font-bold text-slate-900">Leave History</h2>
        <div className="flex gap-2">
          <button className="p-2 bg-white border border-slate-200 rounded-lg text-slate-500"><Filter size={18} /></button>
          <button className="p-2 bg-white border border-slate-200 rounded-lg text-slate-500"><Search size={18} /></button>
        </div>
      </div>

      <div className="space-y-4">
        {MOCK_LEAVES.map((leave) => (
          <div key={leave.id} className="glass-card rounded-2xl p-5 relative overflow-hidden">
            <div className={`absolute top-0 left-0 w-1.5 h-full ${
              leave.status === 'Approved' ? 'bg-emerald-500' : 
              leave.status === 'Rejected' ? 'bg-red-500' : 'bg-orange-500'
            }`}></div>
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Leave Request</span>
                <h3 className="text-lg font-bold text-slate-900 mt-1">{leave.type}</h3>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                leave.status === 'Approved' ? 'bg-emerald-50 text-emerald-600' : 
                leave.status === 'Rejected' ? 'bg-red-50 text-red-600' : 'bg-orange-50 text-orange-600'
              }`}>
                {leave.status}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="flex items-center gap-2 text-slate-600">
                <Calendar size={16} className="text-slate-400" />
                <span className="text-sm font-medium">{leave.fromDate} to {leave.toDate}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <Clock size={16} className="text-slate-400" />
                <span className="text-sm font-medium">Applied: {leave.appliedOn}</span>
              </div>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl">
              <p className="text-sm text-slate-600 italic">"{leave.reason}"</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function LeadGenerationScreen({ initialData, onCancel }: { initialData?: Lead | null, onCancel?: () => void, key?: string }) {
  const [formData, setFormData] = useState({
    customerName: initialData?.customerName || '',
    mobile: initialData?.mobile || '',
    email: '',
    gstn: '',
    address: '',
    source: initialData?.source || 'Select Source',
    model: initialData?.model || '',
    profile: '',
    application: '',
    financier: '',
    followupDate: initialData?.followupDate || '2026-03-11'
  });

  return (
    <div className="glass-card rounded-3xl p-6 lg:p-8">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center">
            {initialData ? <ClipboardList size={24} /> : <PlusCircle size={24} />}
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">{initialData ? 'Update Lead' : 'Lead Generation'}</h2>
            <p className="text-sm text-slate-500">{initialData ? `Editing lead for ${initialData.customerName}` : 'Capture new business opportunities'}</p>
          </div>
        </div>
        {onCancel && (
          <button onClick={onCancel} className="p-2 text-slate-400 hover:bg-slate-100 rounded-xl">
            <X size={20} />
          </button>
        )}
      </div>

      <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert(initialData ? 'Lead Updated Successfully!' : 'Lead Created Successfully!'); if(onCancel) onCancel(); }}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormGroup label="Customer Name" placeholder="Enter customer name" value={formData.customerName} onChange={(v) => setFormData({...formData, customerName: v})} />
          <FormGroup label="Contact No" placeholder="Enter mobile number" value={formData.mobile} onChange={(v) => setFormData({...formData, mobile: v})} />
          <FormGroup label="Email" placeholder="Enter email address" value={formData.email} onChange={(v) => setFormData({...formData, email: v})} />
          <FormGroup label="GSTN / PAN" placeholder="Enter tax details" value={formData.gstn} onChange={(v) => setFormData({...formData, gstn: v})} />
          <div className="md:col-span-2">
            <FormGroup label="Address" placeholder="Enter full address" value={formData.address} onChange={(v) => setFormData({...formData, address: v})} />
          </div>
          <div>
            <label className="label">Lead Source</label>
            <select 
              className="input-field appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20fill%3D%22none%22%20viewBox%3D%220%200%2020%2020%22%3E%3Cpath%20stroke%3D%22%236b7280%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20stroke-width%3D%221.5%22%20d%3D%22m6%208%204%204%204-4%22%2F%3E%3C%2Fsvg%3E')] bg-[position:right_0.5rem_center] bg-[length:1.5em_1.5em] bg-no-repeat"
              value={formData.source}
              onChange={(e) => setFormData({...formData, source: e.target.value})}
            >
              <option>Select Source</option>
              <option>Field Visit</option>
              <option>Referral</option>
              <option>Website</option>
            </select>
          </div>
          <FormGroup label="Model" placeholder="Enter machine model" value={formData.model} onChange={(v) => setFormData({...formData, model: v})} />
          <FormGroup label="Customer Profile" placeholder="Enter profile details" value={formData.profile} onChange={(v) => setFormData({...formData, profile: v})} />
          <FormGroup label="Application" placeholder="Enter application type" value={formData.application} onChange={(v) => setFormData({...formData, application: v})} />
          <FormGroup label="Financier" placeholder="Enter financier name" value={formData.financier} onChange={(v) => setFormData({...formData, financier: v})} />
          <div>
            <label className="label">Followup Date</label>
            <input 
              type="date" 
              className="input-field" 
              value={formData.followupDate}
              onChange={(e) => setFormData({...formData, followupDate: e.target.value})}
            />
          </div>
        </div>

        <div className="flex gap-4">
          {onCancel && <button type="button" onClick={onCancel} className="btn-secondary flex-1">Cancel</button>}
          <button type="submit" className="btn-primary flex-[2]">{initialData ? 'Update Lead' : 'Submit Lead'}</button>
        </div>
      </form>
    </div>
  );
}

function LeadReportScreen({ onUpdate, onNewLead }: { onUpdate: (lead: Lead) => void, onNewLead: () => void }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-xl font-bold text-slate-900">Lead Report</h2>
        <button 
          onClick={onNewLead}
          className="btn-secondary py-2 px-4 text-sm flex items-center gap-2"
        >
          <Plus size={18} /> New Lead
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {MOCK_LEADS.map((lead) => (
          <div key={lead.id} className="glass-card rounded-2xl p-5 hover:shadow-md transition-all duration-200">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center font-bold">
                  {lead.customerName.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">{lead.customerName}</h3>
                  <p className="text-sm text-slate-500">{lead.mobile}</p>
                </div>
              </div>
              <button 
                onClick={() => onUpdate(lead)}
                className="text-indigo-600 bg-indigo-50 px-4 py-2 rounded-xl text-sm font-bold hover:bg-indigo-100 transition-colors"
              >
                Update
              </button>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100">
              <LeadMeta label="Source" value={lead.source} />
              <LeadMeta label="Model" value={lead.model} />
              <LeadMeta label="Created" value={lead.createDate} />
              <LeadMeta label="Followup" value={lead.followupDate} />
              <div className="sm:col-span-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Status</span>
                <div className="flex items-center gap-1.5 text-emerald-600 font-semibold text-sm">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
                  {lead.status}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function LeadMeta({ label, value }: { label: string, value: string }) {
  return (
    <div>
      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">{label}</span>
      <span className="text-sm font-semibold text-slate-700">{value}</span>
    </div>
  );
}

function ServiceEnquiryScreen({ onCancel }: { onCancel?: () => void }) {
  return (
    <div className="glass-card rounded-3xl p-6 lg:p-8">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center">
            <AlertCircle size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">Service Enquiry</h2>
            <p className="text-sm text-slate-500">Log a new service request</p>
          </div>
        </div>
        {onCancel && (
          <button onClick={onCancel} className="p-2 text-slate-400 hover:bg-slate-100 rounded-xl">
            <X size={20} />
          </button>
        )}
      </div>

      <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert('Service Enquiry Submitted!'); if(onCancel) onCancel(); }}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormGroup label="Call Id" placeholder="Enter service call ID" />
          <FormGroup label="Customer Name" placeholder="Enter customer name" />
          <div className="md:col-span-2">
            <FormGroup label="Address" placeholder="Enter full address" />
          </div>
          <FormGroup label="Contact No" placeholder="Enter mobile number" />
          <FormGroup label="Email" placeholder="Enter email address" />
          <FormGroup label="GSTN / PAN" placeholder="Enter tax details" />
          <div>
            <label className="label">Lead Services</label>
            <select className="input-field">
              <option>Select Service</option>
              <option>Paid / Amount</option>
              <option>Warranty</option>
              <option>Maintenance</option>
            </select>
          </div>
          <FormGroup label="Machine Sr. No." placeholder="Enter machine serial number" />
          <FormGroup label="Parts Required" placeholder="Enter required parts" />
          <FormGroup label="Model" placeholder="Enter machine model" />
        </div>

        <div className="flex gap-4">
          {onCancel && <button type="button" onClick={onCancel} className="btn-secondary flex-1">Cancel</button>}
          <button type="submit" className="btn-primary flex-[2]">Submit Enquiry</button>
        </div>
      </form>
    </div>
  );
}

function ServiceReportScreen({ onCreateNew, onViewDetails }: { onCreateNew: () => void, onViewDetails: (report: ServiceReport) => void }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-xl font-bold text-slate-900">Service Reports</h2>
        <button onClick={onCreateNew} className="btn-secondary py-2 px-4 text-sm flex items-center gap-2">
          <Plus size={18} /> New Report
        </button>
      </div>

      {MOCK_SERVICE_REPORTS.length > 0 ? (
        <div className="grid grid-cols-1 gap-4">
          {MOCK_SERVICE_REPORTS.map((report) => (
            <div key={report.id} className="glass-card rounded-2xl p-5">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center">
                    <AlertCircle size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">{report.customerName}</h3>
                    <p className="text-xs text-slate-500">{report.callId} • {report.date}</p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  report.status === 'Completed' ? 'bg-emerald-50 text-emerald-600' : 'bg-blue-50 text-blue-600'
                }`}>
                  {report.status}
                </span>
              </div>
              
              <div className="grid grid-cols-2 gap-4 py-3 border-t border-slate-100">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Model</span>
                  <p className="text-sm font-semibold text-slate-700">{report.model}</p>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Service Type</span>
                  <p className="text-sm font-semibold text-slate-700">{report.serviceType}</p>
                </div>
              </div>

              <div className="mt-4 flex justify-end">
                <button 
                  onClick={() => onViewDetails(report)}
                  className="text-xs font-bold text-indigo-600 hover:underline"
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
          <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center text-slate-300">
            <FileText size={40} />
          </div>
          <div className="text-center">
            <h3 className="text-xl font-bold text-slate-900">No Service Report Found</h3>
            <p className="text-slate-500 mt-1">There are no service reports to display at this time.</p>
          </div>
          <button onClick={onCreateNew} className="btn-primary mt-4">Create New Report</button>
        </div>
      )}
    </div>
  );
}

function TourDetailsScreen() {
  return (
    <div className="glass-card rounded-3xl p-6 lg:p-8">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center">
          <MapPinned size={24} />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-900">Tour Details</h2>
          <p className="text-sm text-slate-500">Record your travel and tour information</p>
        </div>
      </div>

      <form className="space-y-6">
        <div className="space-y-6">
          <FormGroup label="City Name" placeholder="Enter city name" />
          <FormGroup label="Tour Details" placeholder="Enter tour description" />
          <FormGroup label="Tour By" placeholder="Enter tour conductor" />
          <div>
            <label className="label">Tour Date</label>
            <input type="date" className="input-field" defaultValue="2026-03-11" />
          </div>
        </div>

        <button type="submit" className="btn-primary w-full">Submit Details</button>
      </form>
    </div>
  );
}

function TravellingAllowanceScreen({ onCancel }: { onCancel?: () => void }) {
  return (
    <div className="glass-card rounded-3xl p-6 lg:p-8">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center">
          <Truck size={24} />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-900">Travelling Allowance</h2>
          <p className="text-sm text-slate-500">Claim your travel and daily expenses</p>
        </div>
      </div>

      <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert('Travel Claim Submitted!'); if(onCancel) onCancel(); }}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="label">Mode of Transport</label>
            <select className="input-field">
              <option>Select Mode</option>
              <option>Bike</option>
              <option>Car</option>
              <option>Bus</option>
              <option>Railway</option>
              <option>Flight</option>
            </select>
          </div>
          <div>
            <label className="label">Travel Date</label>
            <input type="date" className="input-field" defaultValue="2026-03-11" />
          </div>
          <FormGroup label="Start KM" placeholder="0" type="number" />
          <FormGroup label="Start Location" placeholder="Enter start location" />
          <FormGroup label="End KM" placeholder="0" type="number" />
          <FormGroup label="End Location" placeholder="Enter end location" />
          <FormGroup label="Fuel / Tickets" placeholder="0" type="number" />
          <FormGroup label="Toll Tax" placeholder="0" type="number" />
          <FormGroup label="Food / Hotel" placeholder="0" type="number" />
          <FormGroup label="Local Con. / Mis" placeholder="0" type="number" />
          <div className="md:col-span-2">
            <FormGroup label="Remarks" placeholder="Enter any additional remarks" />
          </div>
        </div>

        <div className="p-4 bg-indigo-50 rounded-2xl flex justify-between items-center">
          <span className="font-bold text-indigo-900">Total Amount</span>
          <span className="text-xl font-bold text-indigo-600">₹ 0.00</span>
        </div>

        <div className="flex gap-4">
          {onCancel && <button type="button" onClick={onCancel} className="btn-secondary flex-1">Cancel</button>}
          <button type="submit" className="btn-primary flex-[2]">Submit Claim</button>
        </div>
      </form>
    </div>
  );
}

function TravellingReportScreen({ onViewDetails }: { onViewDetails: (travel: TravelAllowance) => void }) {
  const [filter, setFilter] = useState('All');
  const [showFilter, setShowFilter] = useState(false);

  const filteredTravel = MOCK_TRAVEL.filter(t => filter === 'All' || t.status === filter);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-xl font-bold text-slate-900">Travelling Report</h2>
        <div className="relative">
          <button 
            onClick={() => setShowFilter(!showFilter)}
            className={`p-2 border rounded-lg transition-colors ${showFilter ? 'bg-indigo-50 border-indigo-200 text-indigo-600' : 'bg-white border-slate-200 text-slate-500'}`}
          >
            <Filter size={18} />
          </button>
          <AnimatePresence>
            {showFilter && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute right-0 mt-2 w-40 bg-white rounded-2xl shadow-xl border border-slate-100 p-2 z-10"
              >
                {['All', 'Paid', 'Pending'].map((f) => (
                  <button 
                    key={f}
                    onClick={() => { setFilter(f); setShowFilter(false); }}
                    className={`w-full text-left px-4 py-2 rounded-xl text-sm font-medium transition-colors ${filter === f ? 'bg-indigo-50 text-indigo-600' : 'text-slate-600 hover:bg-slate-50'}`}
                  >
                    {f}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="space-y-4">
        {filteredTravel.map((travel) => (
          <div key={travel.id} className="glass-card rounded-2xl p-5">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                  <Truck size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">{travel.mode}</h3>
                  <p className="text-xs text-slate-500">{travel.date}</p>
                </div>
              </div>
              <span className="text-lg font-bold text-slate-900">₹{travel.totalAmount}</span>
            </div>

            <div className="flex items-center gap-4 py-3 border-y border-slate-100">
              <div className="flex-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">From</span>
                <p className="text-sm font-semibold text-slate-700">{travel.startLocation}</p>
                <p className="text-xs text-slate-400">{travel.startKm} KM</p>
              </div>
              <ArrowRight size={16} className="text-slate-300" />
              <div className="flex-1 text-right">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">To</span>
                <p className="text-sm font-semibold text-slate-700">{travel.endLocation}</p>
                <p className="text-xs text-slate-400">{travel.endKm} KM</p>
              </div>
            </div>

            <div className="mt-4 flex justify-between items-center">
              <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                travel.status === 'Paid' ? 'bg-emerald-50 text-emerald-600' : 'bg-orange-50 text-orange-600'
              }`}>
                {travel.status}
              </span>
              <button 
                onClick={() => onViewDetails(travel)}
                className="text-xs font-bold text-indigo-600 hover:underline"
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SettingsScreen() {
  return (
    <div className="space-y-6">
      <div className="glass-card rounded-3xl p-6">
        <h3 className="text-lg font-bold text-slate-900 mb-6">App Settings</h3>
        <div className="space-y-4">
          <SettingItem label="Notifications" description="Enable push notifications for updates" active={true} />
          <SettingItem label="Location Services" description="Required for check-in/check-out" active={true} />
          <SettingItem label="Dark Mode" description="Switch to dark theme" active={false} />
          <SettingItem label="Biometric Login" description="Use fingerprint or face ID" active={false} />
        </div>
      </div>

      <div className="glass-card rounded-3xl p-6">
        <h3 className="text-lg font-bold text-slate-900 mb-6">About</h3>
        <div className="space-y-4">
          <div className="flex justify-between items-center text-sm">
            <span className="text-slate-500">Version</span>
            <span className="font-semibold text-slate-700">2.4.0 (Build 61)</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-slate-500">Last Updated</span>
            <span className="font-semibold text-slate-700">March 10, 2026</span>
          </div>
          <button className="w-full text-center text-red-600 font-bold text-sm pt-4 border-t border-slate-100">
            Clear App Cache
          </button>
        </div>
      </div>
    </div>
  );
}

function SettingItem({ label, description, active }: { label: string, description: string, active: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <p className="font-semibold text-slate-800">{label}</p>
        <p className="text-xs text-slate-400">{description}</p>
      </div>
      <div className={`w-12 h-6 rounded-full p-1 transition-colors duration-200 cursor-pointer ${active ? 'bg-indigo-600' : 'bg-slate-200'}`}>
        <div className={`w-4 h-4 bg-white rounded-full transition-transform duration-200 ${active ? 'translate-x-6' : 'translate-x-0'}`}></div>
      </div>
    </div>
  );
}

function FormGroup({ label, placeholder, type = "text", value, onChange }: { label: string, placeholder: string, type?: string, value?: string, onChange?: (v: string) => void }) {
  return (
    <div>
      <label className="label">{label}</label>
      <input 
        type={type} 
        className="input-field" 
        placeholder={placeholder} 
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
      />
    </div>
  );
}

function DetailModal({ isOpen, onClose, title, children }: { isOpen: boolean, onClose: () => void, title: string, children: React.ReactNode }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative w-full max-w-md bg-white rounded-[2rem] shadow-2xl overflow-hidden"
      >
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <h3 className="text-xl font-bold text-slate-900">{title}</h3>
          <button onClick={onClose} className="p-2 text-slate-400 hover:bg-slate-200 rounded-xl transition-colors">
            <X size={20} />
          </button>
        </div>
        <div className="p-6 max-h-[70vh] overflow-y-auto">
          {children}
        </div>
        <div className="p-6 border-t border-slate-100 bg-slate-50/50">
          <button onClick={onClose} className="btn-primary w-full">Close</button>
        </div>
      </motion.div>
    </div>
  );
}

function DetailItem({ label, value }: { label: string, value: string }) {
  return (
    <div className="space-y-1">
      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">{label}</span>
      <p className="text-sm font-semibold text-slate-700">{value}</p>
    </div>
  );
}
