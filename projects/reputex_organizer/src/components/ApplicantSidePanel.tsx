import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, Calendar, Mail, User, CheckCircle, XCircle, Clock } from 'lucide-react';
import { Applicant } from '../types/FormTypes';

interface ApplicantSidePanelProps {
  applicant: Applicant | null;
  isOpen: boolean;
  onClose: () => void;
  onUpdateStatus: (applicantId: string, status: 'approved' | 'denied') => void;
}

export function ApplicantSidePanel({ applicant, isOpen, onClose, onUpdateStatus }: ApplicantSidePanelProps) {
  if (!applicant) return null;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'text-green-400 bg-green-400/10 border-green-400/30';
      case 'denied': return 'text-red-400 bg-red-400/10 border-red-400/30';
      case 'pending': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/30';
      default: return 'text-gray-400 bg-gray-400/10 border-gray-400/30';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return CheckCircle;
      case 'denied': return XCircle;
      case 'pending': return Clock;
      default: return Clock;
    }
  };

  const StatusIcon = getStatusIcon(applicant.status);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            onClick={onClose}
          />
          
          {/* Side Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed right-0 top-0 h-full w-full max-w-2xl glass border-l border-white/20 z-50 overflow-y-auto"
          >
            <div className="p-8">
              {/* Header */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-neon-blue to-neon-purple rounded-full flex items-center justify-center">
                    {applicant.profileImage ? (
                      <img 
                        src={applicant.profileImage} 
                        alt={applicant.name}
                        className="w-full h-full rounded-full object-cover"
                      />
                    ) : (
                      <User size={24} className="text-white" />
                    )}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">{applicant.name}</h2>
                    <div className="flex items-center space-x-4 text-sm text-gray-400">
                      <div className="flex items-center space-x-1">
                        <Mail size={14} />
                        <span>{applicant.email}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star size={14} />
                        <span>{applicant.reputation}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <motion.button
                  onClick={onClose}
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  className="text-gray-400 hover:text-white transition-colors duration-300"
                >
                  <X size={24} />
                </motion.button>
              </div>

              {/* Status and Actions */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-2">
                    <StatusIcon size={16} className={getStatusColor(applicant.status).split(' ')[0]} />
                    <span className={`px-3 py-2 rounded-xl text-sm font-semibold border ${getStatusColor(applicant.status)}`}>
                      {applicant.status.charAt(0).toUpperCase() + applicant.status.slice(1)}
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-1 text-gray-400 text-sm">
                    <Calendar size={14} />
                    <span>Applied {new Date(applicant.appliedAt).toLocaleDateString()}</span>
                  </div>
                </div>

                {applicant.status === 'pending' && (
                  <div className="flex space-x-3">
                    <motion.button
                      onClick={() => onUpdateStatus(applicant.id, 'approved')}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold transition-colors duration-300 flex items-center justify-center space-x-2"
                    >
                      <CheckCircle size={16} />
                      <span>Approve</span>
                    </motion.button>
                    <motion.button
                      onClick={() => onUpdateStatus(applicant.id, 'denied')}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-semibold transition-colors duration-300 flex items-center justify-center space-x-2"
                    >
                      <XCircle size={16} />
                      <span>Deny</span>
                    </motion.button>
                  </div>
                )}
              </div>

              {/* Skills */}
              {applicant.skills && applicant.skills.length > 0 && (
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-white mb-4">Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {applicant.skills.map((skill) => (
                      <span 
                        key={skill}
                        className="bg-neon-blue/20 text-neon-blue px-3 py-1 rounded-lg text-sm font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Application Answers */}
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-white">Application Responses</h3>
                
                {Object.entries(applicant.answers).map(([questionKey, answer]) => (
                  <motion.div
                    key={questionKey}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-dark rounded-2xl p-6 border border-white/10"
                  >
                    <h4 className="font-semibold text-white mb-3 capitalize">
                      {questionKey.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                    </h4>
                    
                    {Array.isArray(answer) ? (
                      <div className="flex flex-wrap gap-2">
                        {answer.map((item, index) => (
                          <span 
                            key={index}
                            className="bg-gray-700 text-gray-300 px-3 py-1 rounded-lg text-sm"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    ) : typeof answer === 'string' && answer.startsWith('http') ? (
                      <a 
                        href={answer} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-neon-blue hover:text-neon-purple transition-colors duration-300 break-all"
                      >
                        {answer}
                      </a>
                    ) : (
                      <p className="text-gray-300 leading-relaxed whitespace-pre-wrap">
                        {answer}
                      </p>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Additional Info */}
              <div className="mt-8 pt-8 border-t border-white/10">
                <div className="grid grid-cols-2 gap-6 text-sm">
                  <div>
                    <span className="text-gray-400">Reputation Score</span>
                    <div className="flex items-center space-x-2 mt-1">
                      <div className="flex-1 bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-neon-blue to-neon-purple h-2 rounded-full transition-all"
                          style={{ width: `${applicant.reputation}%` }}
                        />
                      </div>
                      <span className="text-white font-semibold">{applicant.reputation}</span>
                    </div>
                  </div>
                  
                  <div>
                    <span className="text-gray-400">Application Date</span>
                    <p className="text-white font-semibold mt-1">
                      {new Date(applicant.appliedAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}