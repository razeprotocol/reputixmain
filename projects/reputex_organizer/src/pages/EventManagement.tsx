import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QrCode, Users, BarChart3, CheckCircle, Clock, FileText, Plus, Save, Search, X } from 'lucide-react';

// NOTE: These types should be moved to a central types file (e.g., src/types.ts)
interface Event {
  id: string;
  name: string;
  date: string;
  time: string;
  location: string;
  description: string;
  participants: number;
  capacity?: number;
  ticketType: 'free' | 'paid';
  requireApproval: boolean;
}

interface Applicant {
  id: string;
  name: string;
  email: string;
  status: 'pending' | 'approved' | 'denied';
  reputation: number;
  appliedAt: string;
}

interface FormQuestion {
  id: string;
  type: 'short-text' | 'paragraph' | 'multiple-choice' | 'checkboxes';
  question: string;
  required: boolean;
  options?: string[];
}
// End of types

interface EventManagementProps {
  event: Event;
  // This page now expects real applicant data as a prop.
  // It defaults to an empty array if none is provided.
  applicants?: Applicant[]; 
  onBack: () => void;
}

type Tab = 'overview' | 'participants' | 'application-form' | 'post-event';

export function EventManagement({ event, applicants = [], onBack }: EventManagementProps) {
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [formQuestions, setFormQuestions] = useState<FormQuestion[]>([]);

  const tabs = [
    { id: 'overview' as Tab, label: 'Overview', icon: BarChart3 },
    { id: 'participants' as Tab, label: 'Participants', icon: Users },
    ...(event.requireApproval ? [{ id: 'application-form' as Tab, label: 'Application Form', icon: FileText }] : []),
    { id: 'post-event' as Tab, label: 'Post-Event', icon: CheckCircle },
  ];

  // --- RENDER FUNCTIONS FOR EACH TAB ---

  const renderOverview = () => (
    <motion.div 
      key="overview"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      className="grid grid-cols-1 lg:grid-cols-3 gap-8"
    >
      <div className="lg:col-span-2 bg-[#1a1a1a] rounded-2xl p-8 border border-white/10">
        <h3 className="text-2xl font-semibold text-white mb-6">Key Statistics</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          <div className="text-center">
            <p className="text-4xl font-bold text-white">{event.participants}</p>
            <p className="text-gray-400">Registered</p>
          </div>
           <div className="text-center">
            <p className="text-4xl font-bold text-white">{applicants.filter(a => a.status === 'approved').length}</p>
            <p className="text-gray-400">Approved</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold text-white">{event.capacity || '∞'}</p>
            <p className="text-gray-400">Capacity</p>
          </div>
        </div>
      </div>
      <div className="lg:col-span-1 bg-[#1a1a1a] rounded-2xl p-8 border border-white/10 text-center">
        <h3 className="text-2xl font-semibold text-white mb-4">Check-in QR Code</h3>
        <div className="bg-white p-4 rounded-lg inline-block">
          <QrCode size={120} className="text-black" />
        </div>
        <p className="text-gray-400 text-sm mt-4">Attendees can scan this to mark their attendance.</p>
      </div>
    </motion.div>
  );

  const renderParticipants = () => (
     <motion.div key="participants" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        {applicants.length > 0 ? (
            <div className="bg-[#1a1a1a] rounded-2xl p-8 border border-white/10">
                <h3 className="text-2xl font-semibold text-white mb-6">Manage Applicants ({applicants.length})</h3>
                {/* Add filter and list logic here */}
                <ul className="space-y-4">
                  {applicants.map(applicant => (
                    <li key={applicant.id} className="flex justify-between items-center p-4 bg-white/5 rounded-lg">
                      <div>
                        <p className="font-semibold text-white">{applicant.name}</p>
                        <p className="text-sm text-gray-400">{applicant.email}</p>
                      </div>
                      <div className="flex items-center space-x-4">
                         <span className={`px-3 py-1 text-xs rounded-full ${applicant.status === 'approved' ? 'bg-green-500/10 text-green-400' : applicant.status === 'denied' ? 'bg-red-500/10 text-red-400' : 'bg-yellow-500/10 text-yellow-400'}`}>{applicant.status}</span>
                         <span className="text-sm text-gray-300">Rep: {applicant.reputation}</span>
                      </div>
                    </li>
                  ))}
                </ul>
            </div>
        ) : (
            <div className="text-center py-20 bg-[#1a1a1a] rounded-2xl border border-white/10">
                <Users size={40} className="mx-auto text-gray-500 mb-4" />
                <h3 className="text-xl font-semibold text-white">No Applicants Yet</h3>
                <p className="text-gray-400">When users apply to your event, they will appear here.</p>
            </div>
        )}
     </motion.div>
  );

  const renderApplicationForm = () => (
     <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-[#1a1a1a] rounded-2xl p-8 border border-white/10">
        <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-semibold text-white">Application Form Builder</h3>
            <div className="flex items-center space-x-3">
                 <motion.button whileHover={{scale: 1.05}} whileTap={{scale: 0.95}} className="flex items-center space-x-2 bg-white/10 text-white px-4 py-2 rounded-lg font-semibold">
                    <Save size={16} /><span>Save Template</span>
                </motion.button>
                <motion.button whileHover={{scale: 1.05}} whileTap={{scale: 0.95}} className="flex items-center space-x-2 bg-white text-black px-4 py-2 rounded-lg font-semibold">
                    <Plus size={16} /><span>Add Question</span>
                </motion.button>
            </div>
        </div>
        {formQuestions.length > 0 ? (
            <div>{/* Form building UI will go here */}</div>
        ) : (
            <div className="text-center py-20 border-2 border-dashed border-white/10 rounded-lg">
                <FileText size={40} className="mx-auto text-gray-500 mb-4" />
                <h3 className="text-xl font-semibold text-white">Build Your Form</h3>
                <p className="text-gray-400 mb-6">Add questions to create your event application.</p>
                 <motion.button whileHover={{scale: 1.05}} whileTap={{scale: 0.95}} className="bg-white text-black px-6 py-3 rounded-full font-semibold">
                    Add Your First Question
                </motion.button>
            </div>
        )}
     </motion.div>
  );

  const renderPostEvent = () => (
    <motion.div key="post-event" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20 bg-[#1a1a1a] rounded-2xl border border-white/10">
        <Clock size={40} className="mx-auto text-gray-500 mb-4" />
        <h3 className="text-xl font-semibold text-white">This Event Has Not Occurred Yet</h3>
        <p className="text-gray-400">Post-event actions will become available after the event date.</p>
    </motion.div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview': return renderOverview();
      case 'participants': return renderParticipants();
      case 'application-form': return renderApplicationForm();
      case 'post-event': return renderPostEvent();
      default: return null;
    }
  };

  return (
    <div className="pt-24 pb-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
           <button onClick={onBack} className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors mb-8">
            <ArrowLeft size={18} />
            <span>Back to Dashboard</span>
          </button>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">{event.name}</h1>
          <p className="text-gray-400 text-lg">Manage your event and view participant data.</p>
        </motion.div>

        {/* Tabs */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0, transition:{delay: 0.1} }} className="my-12">
          <div className="flex space-x-2 bg-[#1a1a1a] p-2 rounded-xl border border-white/10 w-full md:w-auto">
            {tabs.map(tab => {
                const Icon = tab.icon;
                return (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`relative flex items-center space-x-2 w-full md:w-auto justify-center px-6 py-3 rounded-lg text-sm font-semibold transition-colors ${activeTab === tab.id ? 'text-white' : 'text-gray-400 hover:text-white'}`}
                    >
                        {activeTab === tab.id && (
                            <motion.div layoutId="active-pill-management" className="absolute inset-0 bg-white/10 rounded-lg" />
                        )}
                        <Icon size={16} className="relative z-10" />
                        <span className="relative z-10">{tab.label}</span>
                    </button>
                )
            })}
          </div>
        </motion.div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderTabContent()}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}