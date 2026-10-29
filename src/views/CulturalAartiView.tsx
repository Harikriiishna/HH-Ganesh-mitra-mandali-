import React, { useState, useMemo } from 'react';
import {
  Sparkles,
  Plus,
  UserPlus,
  Medal,
  Clock,
  MapPin,
  Users,
  Trash2,
  Edit3,
  CheckCircle,
  X,
  Phone,
  MessageCircle,
  Calendar,
  Music,
  Share2,
  BellRing,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.tsx';
import { useLanguage } from '../context/LanguageContext.tsx';
import {
  createCulturalProgram,
  updateCulturalProgram,
  deleteCulturalProgram,
  registerForCompetition,
  updateCompetitionWinner,
  deleteCompetitionRegistration,
  createReminder,
} from '../services/mandaliService.ts';
import type { CulturalProgram, CompetitionRegistration } from '../types.ts';

interface CulturalAartiViewProps {
  programs: CulturalProgram[];
  registrations: CompetitionRegistration[];
  onOpenAuth: () => void;
}

const PROGRAM_CATEGORIES = [
  'Stage Performance / ವೇದಿಕೆ ಕಾರ್ಯಕ್ರಮ',
  'Dance & Music / ನೃತ್ಯ ಮತ್ತು ಸಂಗೀತ',
  'Devotional & Bhajan / ಭಜನೆ ಮತ್ತು ಭಕ್ತಿಗೀತೆ',
  'Drama & Skit / ನಾಟಕ ಮತ್ತು ಕಲೆ',
  'Competition & Games / ಸ್ಪರ್ಧೆ ಮತ್ತು ಆಟಗಳು',
  'Youth & Sports / ಯುವ ಮತ್ತು ಕ್ರೀಡೆ',
  'Special Program / ವಿಶೇಷ ಕಾರ್ಯಕ್ರಮ',
];

export const CulturalAartiView: React.FC<CulturalAartiViewProps> = ({
  programs = [],
  registrations = [],
  onOpenAuth,
}) => {
  const { currentUser, isLoggedIn, isAdmin } = useAuth();
  const { tr } = useLanguage();

  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('all');

  // Add / Edit Cultural Program Modal State
  const [showProgramModal, setShowProgramModal] = useState(false);
  const [editingProgram, setEditingProgram] = useState<CulturalProgram | null>(null);
  const [progTitle, setProgTitle] = useState('');
  const [progCategory, setProgCategory] = useState(PROGRAM_CATEGORIES[0]);
  const [progDay, setProgDay] = useState('');
  const [progTime, setProgTime] = useState('');
  const [progVenue, setProgVenue] = useState('Main Utsav Stage, H. Hosahalli');
  const [progAgeGroup, setProgAgeGroup] = useState('Open for All Villagers');
  const [progDescription, setProgDescription] = useState('');
  const [progCoordinatorName, setProgCoordinatorName] = useState('');
  const [progCoordinatorPhone, setProgCoordinatorPhone] = useState('');
  const [isSavingProgram, setIsSavingProgram] = useState(false);
  const [progError, setProgError] = useState<string | null>(null);
  const [progSuccess, setProgSuccess] = useState<string | null>(null);

  // Add Participant / Performer Modal State
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [selectedProgramForReg, setSelectedProgramForReg] = useState<CulturalProgram | null>(null);
  const [participantName, setParticipantName] = useState(currentUser?.fullName || '');
  const [ageGroup, setAgeGroup] = useState('Open / Village');
  const [phone, setPhone] = useState(currentUser?.mobileNumber || '');
  const [villageStreet, setVillageStreet] = useState(currentUser?.villageAddress || 'H. Hosahalli');
  const [notes, setNotes] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const [regSuccess, setRegSuccess] = useState<string | null>(null);
  const [regError, setRegError] = useState<string | null>(null);

  // Local optimistic cache persisted in localStorage so newly added/edited/deleted cultural programs work instantaneously
  const [localPrograms, setLocalPrograms] = useState<CulturalProgram[]>(() => {
    try {
      const saved = localStorage.getItem('gmm_local_cultural_programs');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [deletedProgramIds, setDeletedProgramIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('gmm_deleted_cultural_programs');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [localRegistrations, setLocalRegistrations] = useState<CompetitionRegistration[]>(() => {
    try {
      const saved = localStorage.getItem('gmm_local_comp_registrations');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [deletedRegIds, setDeletedRegIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('gmm_deleted_comp_registrations');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const saveLocalPrograms = (updater: (prev: CulturalProgram[]) => CulturalProgram[]) => {
    setLocalPrograms((prev) => {
      const next = updater(prev);
      try {
        localStorage.setItem('gmm_local_cultural_programs', JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  };

  const markProgramDeleted = (id: string) => {
    setDeletedProgramIds((prev) => {
      const next = Array.from(new Set([...prev, id]));
      try {
        localStorage.setItem('gmm_deleted_cultural_programs', JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  };

  const saveLocalRegistrations = (
    updater: (prev: CompetitionRegistration[]) => CompetitionRegistration[]
  ) => {
    setLocalRegistrations((prev) => {
      const next = updater(prev);
      try {
        localStorage.setItem('gmm_local_comp_registrations', JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  };

  const markRegDeleted = (id: string) => {
    setDeletedRegIds((prev) => {
      const next = Array.from(new Set([...prev, id]));
      try {
        localStorage.setItem('gmm_deleted_comp_registrations', JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  };

  const mergedPrograms = useMemo(() => {
    const deletedSet = new Set(deletedProgramIds);
    const map = new Map<string, CulturalProgram>();
    programs.forEach((p) => {
      if (!deletedSet.has(p.id)) {
        map.set(p.id, p);
      }
    });
    localPrograms.forEach((lp) => {
      if (!deletedSet.has(lp.id)) {
        map.set(lp.id, lp);
      }
    });
    return Array.from(map.values()).sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }, [programs, localPrograms, deletedProgramIds]);

  const mergedRegistrations = useMemo(() => {
    const deletedSet = new Set(deletedRegIds);
    const map = new Map<string, CompetitionRegistration>();
    registrations.forEach((r) => {
      if (!deletedSet.has(r.id)) {
        map.set(r.id, r);
      }
    });
    localRegistrations.forEach((lr) => {
      if (!deletedSet.has(lr.id)) {
        map.set(lr.id, lr);
      }
    });
    return Array.from(map.values());
  }, [registrations, localRegistrations, deletedRegIds]);

  const filteredPrograms = useMemo(() => {
    if (selectedCategoryFilter === 'all') return mergedPrograms;
    return mergedPrograms.filter((p) => p.category === selectedCategoryFilter);
  }, [mergedPrograms, selectedCategoryFilter]);

  const handleOpenAddProgramModal = () => {
    setEditingProgram(null);
    setProgTitle('');
    setProgCategory(PROGRAM_CATEGORIES[0]);
    setProgDay('Day 1 (Ganesh Chaturthi)');
    setProgTime('7:00 PM - 9:30 PM');
    setProgVenue('Main Utsav Stage, H. Hosahalli');
    setProgAgeGroup('Open for All Villagers');
    setProgDescription('');
    setProgCoordinatorName(currentUser?.fullName || '');
    setProgCoordinatorPhone(currentUser?.mobileNumber || '');
    setProgError(null);
    setProgSuccess(null);
    setShowProgramModal(true);
  };

  const handleOpenEditProgramModal = (program: CulturalProgram) => {
    setEditingProgram(program);
    setProgTitle(program.title);
    setProgCategory(program.category || PROGRAM_CATEGORIES[0]);
    setProgDay(program.scheduleDay);
    setProgTime(program.scheduleTime);
    setProgVenue(program.venue);
    setProgAgeGroup(program.ageGroup || 'Open for All Villagers');
    setProgDescription(program.description || '');
    setProgCoordinatorName(program.coordinatorName || currentUser?.fullName || '');
    setProgCoordinatorPhone(program.coordinatorPhone || '');
    setProgError(null);
    setProgSuccess(null);
    setShowProgramModal(true);
  };

  const handleSaveProgramSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (isSavingProgram) return;

    const finalTitle =
      progTitle.trim() ||
      (progDescription.trim() ? progDescription.trim().slice(0, 45) : progCategory.split(' / ')[0]);
    const finalDay = progDay.trim() || 'Day 1 (Ganesh Chaturthi)';
    const finalTime = progTime.trim() || '7:00 PM - 9:30 PM';
    const finalVenue = progVenue.trim() || 'Main Utsav Stage, H. Hosahalli';
    const finalAgeGroup = progAgeGroup.trim() || 'Open for All Villagers';

    const actorUid = currentUser?.uid || 'mandali_member';
    const coordinatorDisplay =
      progCoordinatorName.trim() || currentUser?.fullName || 'Mandali Coordinator';
    const actorName = currentUser?.fullName || coordinatorDisplay;

    setIsSavingProgram(true);
    setProgError(null);

    try {
      if (editingProgram) {
        const updatedFields = {
          title: finalTitle,
          category: progCategory,
          scheduleDay: finalDay,
          scheduleTime: finalTime,
          venue: finalVenue,
          ageGroup: finalAgeGroup,
          description: progDescription.trim(),
          coordinatorName: coordinatorDisplay,
          coordinatorPhone: progCoordinatorPhone.trim() || undefined,
        };
        const updatedProg: CulturalProgram = {
          ...editingProgram,
          ...updatedFields,
        };
        saveLocalPrograms((prev) => {
          const exists = prev.some((p) => p.id === editingProgram.id);
          return exists
            ? prev.map((p) => (p.id === editingProgram.id ? updatedProg : p))
            : [updatedProg, ...prev];
        });
        setShowProgramModal(false);
        setIsSavingProgram(false);
        void updateCulturalProgram(editingProgram.id, updatedFields, actorUid, actorName);
      } else {
        const tempId = `prog_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
        const createdAt = new Date().toISOString();
        const newProgramData = {
          title: finalTitle,
          category: progCategory,
          scheduleDay: finalDay,
          scheduleTime: finalTime,
          venue: finalVenue,
          ageGroup: finalAgeGroup,
          description: progDescription.trim(),
          coordinatorName: coordinatorDisplay,
          coordinatorPhone: progCoordinatorPhone.trim() || undefined,
          createdBy: actorUid,
          creatorName: actorName,
        };
        const optimisticProgram: CulturalProgram = {
          id: tempId,
          ...newProgramData,
          createdAt,
        };

        // Add immediately so the user sees it right away
        saveLocalPrograms((prev) => [optimisticProgram, ...prev]);
        setSelectedCategoryFilter('all');
        setShowProgramModal(false);
        setIsSavingProgram(false);

        // Sync to Firestore in background and replace tempId if successful
        void createCulturalProgram(newProgramData, actorUid, actorName)
          .then((firestoreId) => {
            if (firestoreId && firestoreId !== tempId) {
              saveLocalPrograms((prev) =>
                prev.map((p) => (p.id === tempId ? { ...p, id: firestoreId } : p))
              );
            }
          })
          .catch(() => {
            // Keep optimistic local program if offline
          });
      }
    } catch (err: any) {
      setProgError(err?.message || 'Failed to save cultural program. Please try again.');
      setIsSavingProgram(false);
    }
  };

  const handleDeleteProgram = async (program: CulturalProgram) => {
    const actorUid = currentUser?.uid || 'mandali_member';
    const actorName = currentUser?.fullName || 'Mandali Member';
    markProgramDeleted(program.id);
    saveLocalPrograms((prev) => prev.filter((p) => p.id !== program.id));
    if (editingProgram?.id === program.id) {
      setShowProgramModal(false);
      setEditingProgram(null);
    }
    void deleteCulturalProgram(program.id, actorUid, actorName);
  };

  const handleClearAllPrograms = async () => {
    const actorUid = currentUser?.uid || 'mandali_member';
    const actorName = currentUser?.fullName || 'Mandali Member';
    const allIds = mergedPrograms.map((p) => p.id);
    allIds.forEach((id) => markProgramDeleted(id));
    saveLocalPrograms(() => []);
    for (const id of allIds) {
      void deleteCulturalProgram(id, actorUid, actorName);
    }
  };

  const handleOpenRegistrationForProgram = (program: CulturalProgram) => {
    setSelectedProgramForReg(program);
    setParticipantName(currentUser?.fullName || '');
    setPhone(currentUser?.mobileNumber || '');
    setAgeGroup(program.ageGroup || 'Open / Village');
    setRegError(null);
    setRegSuccess(null);
    setShowRegisterModal(true);
  };

  const handleRegisterSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!selectedProgramForReg || isRegistering) return;

    const finalParticipantName =
      participantName.trim() || currentUser?.fullName || 'Village Participant';
    const finalPhone = phone.trim() || currentUser?.mobileNumber || '9880035450';

    setIsRegistering(true);
    setRegError(null);

    const tempRegId = `reg_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    const regPayload = {
      eventId: selectedProgramForReg.id,
      eventName: selectedProgramForReg.title,
      participantName: finalParticipantName,
      ageGroup: ageGroup.trim() || 'Open / Village',
      phone: finalPhone,
      villageStreet: villageStreet.trim() || 'H. Hosahalli',
      notes: notes.trim() || undefined,
      registeredBy: currentUser?.uid || 'member',
    };

    const optimisticReg: CompetitionRegistration = {
      id: tempRegId,
      ...regPayload,
      createdAt: new Date().toISOString(),
    };

    saveLocalRegistrations((prev) => [optimisticReg, ...prev]);
    setNotes('');
    setShowRegisterModal(false);
    setIsRegistering(false);

    void registerForCompetition(regPayload)
      .then((firestoreId) => {
        if (firestoreId && firestoreId !== tempRegId) {
          saveLocalRegistrations((prev) =>
            prev.map((r) => (r.id === tempRegId ? { ...r, id: firestoreId } : r))
          );
        }
      })
      .catch(() => {
        // Keep local optimistic registration if offline
      });
  };

  const handleDeleteRegistration = async (regId: string) => {
    markRegDeleted(regId);
    saveLocalRegistrations((prev) => prev.filter((r) => r.id !== regId));
    void deleteCompetitionRegistration(regId);
  };

  const handleSetWinner = async (
    regId: string,
    rank: '1st Place' | '2nd Place' | '3rd Place' | null
  ) => {
    const actorUid = currentUser?.uid || 'mandali_member';
    const actorName = currentUser?.fullName || 'Mandali Member';
    saveLocalRegistrations((prev) =>
      prev.map((r) => (r.id === regId ? { ...r, winnerRank: rank || undefined } : r))
    );
    await updateCompetitionWinner(regId, rank, actorUid, actorName);
  };

  const handleShareProgramOnWhatsApp = (program: CulturalProgram) => {
    const text = `🎭 *${program.title}* — Ganesh Mitra Mandali (H. Hosahalli)\n📅 Day/Date: ${program.scheduleDay}\n⏰ Time: ${program.scheduleTime}\n📍 Venue: ${program.venue}\n👤 Coordinator: ${program.coordinatorName}${program.coordinatorPhone ? ` (${program.coordinatorPhone})` : ''}\n${program.description ? `\n📝 ${program.description}` : ''}`;
    window.location.href = `https://wa.me/?text=${encodeURIComponent(text)}`;
  };

  const handleQuickRemindProgram = async (program: CulturalProgram) => {
    const remindTime = new Date(Date.now() + 15 * 60 * 1000).toISOString();
    await createReminder(
      {
        title: `${program.title} (${program.scheduleDay})`,
        message: `Cultural Program at ${program.scheduleTime} · ${program.venue}. Coordinator: ${program.coordinatorName}`,
        remindAt: remindTime,
        category: 'Cultural',
        createdBy: currentUser?.uid || 'member',
        creatorName: currentUser?.fullName || 'Mandali Member',
      },
      currentUser?.uid || 'member',
      currentUser?.fullName || 'Mandali Member'
    );
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-300">
      {/* Top Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-amber-700 via-red-700 to-red-900 text-white shadow-lg border border-amber-400/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-amber-200 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              {tr(
                'H. Hosahalli Ganesh Utsav Cultural Schedule',
                'ಹೆಚ್. ಹೊಸಹಳ್ಳಿ ಗಣೇಶೋತ್ಸವ ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮಗಳ ವೇಳಾಪಟ್ಟಿ'
              )}
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">
            {tr('Utsav Cultural Programs', 'ಉತ್ಸವದ ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮಗಳು')}
          </h1>
          <p className="text-xs text-amber-100/90 max-w-xl leading-relaxed">
            {tr(
              'Members and administrators can add, schedule, and manage cultural programs, stage events, bhajans, and competitions as per the Mandali program.',
              'ಮಂಡಳಿಯ ಸದಸ್ಯರು ಮತ್ತು ಆಡಳಿತಗಾರರು ತಮ್ಮ ಕಾರ್ಯಕ್ರಮದ ವೇಳಾಪಟ್ಟಿಗೆ ಅನುಗುಣವಾಗಿ ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮಗಳು, ನೃತ್ಯ, ಭಜನೆ ಮತ್ತು ಸ್ಪರ್ಧೆಗಳನ್ನು ಇಲ್ಲಿ ಸೇರಿಸಬಹುದು.'
            )}
          </p>
        </div>

        {/* Primary Action: Add Cultural Program (For Members & Admin) */}
        <button
          type="button"
          onClick={handleOpenAddProgramModal}
          className="px-4 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-amber-950 font-extrabold text-xs shadow-md flex items-center gap-2 self-start sm:self-auto shrink-0 transition active:scale-95 cursor-pointer"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>{tr('+ Add Cultural Program', '+ ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮ ಸೇರಿಸಿ')}</span>
        </button>
      </div>

      {/* Category Filter Pills & Summary Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[var(--bg-surface)] p-4 rounded-2xl border border-[var(--border-card)] shadow-2xs">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          <button
            type="button"
            onClick={() => setSelectedCategoryFilter('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ${
              selectedCategoryFilter === 'all'
                ? 'bg-red-600 text-white shadow-2xs'
                : 'bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {tr('All Programs', 'ಎಲ್ಲಾ ಕಾರ್ಯಕ್ರಮಗಳು')} ({mergedPrograms.length})
          </button>
          {PROGRAM_CATEGORIES.map((cat) => {
            const count = mergedPrograms.filter((p) => p.category === cat).length;
            if (count === 0) return null;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategoryFilter(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                  selectedCategoryFilter === cat
                    ? 'bg-red-600 text-white font-bold shadow-2xs'
                    : 'bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {cat.split(' / ')[0]} ({count})
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {mergedPrograms.length > 0 && (
            <button
              type="button"
              onClick={handleClearAllPrograms}
              className="px-3 py-1.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-600 dark:text-red-400 border border-red-500/25 text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{tr('Clear All', 'ಎಲ್ಲಾ ಅಳಿಸಿ')}</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleOpenAddProgramModal}
            className="px-3.5 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-2xs shrink-0 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{tr('Add Program', 'ಕಾರ್ಯಕ್ರಮ ಸೇರಿಸಿ')}</span>
          </button>
        </div>
      </div>

      {/* Cultural Programs List Added by Members & Admins */}
      {filteredPrograms.length === 0 ? (
        <div className="p-10 bg-[var(--bg-surface)] rounded-3xl border border-dashed border-[var(--border-default)] text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/15 text-amber-600 flex items-center justify-center mx-auto">
            <Music className="w-6 h-6" />
          </div>
          <div className="space-y-1 max-w-md mx-auto">
            <h3 className="text-sm font-extrabold text-[var(--text-primary)]">
              {tr(
                'No Cultural Programs Added Yet',
                'ಇನ್ನೂ ಯಾವುದೇ ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮಗಳನ್ನು ಸೇರಿಸಲಾಗಿಲ್ಲ'
              )}
            </h3>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed">
              {tr(
                'Members and admins can add cultural programs, stage performances, bhajans, drama, or games according to your festival schedule.',
                'ಮಂಡಳಿಯ ಸದಸ್ಯರು ಮತ್ತು ಆಡಳಿತಗಾರರು ತಮ್ಮ ಕಾರ್ಯಕ್ರಮದ ವೇಳಾಪಟ್ಟಿಯಂತೆ ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮಗಳನ್ನು ಸೇರಿಸಲು ಕೆಳಗಿನ ಬಟನ್ ಒತ್ತಿ.'
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={handleOpenAddProgramModal}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold shadow-xs transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{tr('+ Add First Cultural Program', '+ ಮೊದಲ ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮ ಸೇರಿಸಿ')}</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredPrograms.map((program) => {
            const programRegs = mergedRegistrations.filter((r) => r.eventId === program.id);
            const cleanPhone = (program.coordinatorPhone || '').replace(/\D/g, '');

            return (
              <div
                key={program.id}
                className="p-5 bg-[var(--bg-surface)] rounded-3xl border border-[var(--border-card)] shadow-2xs flex flex-col justify-between space-y-4 hover:border-amber-400 transition"
              >
                <div className="space-y-2.5">
                  {/* Category & Manage Actions */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="px-2.5 py-0.5 rounded-lg bg-amber-500/15 text-amber-800 dark:text-amber-300 text-[11px] font-bold">
                        {program.category.split(' / ')[0]}
                      </span>
                      {program.ageGroup && (
                        <span className="px-2 py-0.5 rounded-lg bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] text-[11px] font-semibold">
                          {program.ageGroup}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1 shrink-0 flex-wrap justify-end">
                      <button
                        type="button"
                        onClick={() => handleQuickRemindProgram(program)}
                        className="px-2 py-1 rounded-lg bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-300 hover:bg-amber-200 text-[11px] font-bold flex items-center gap-1 transition cursor-pointer"
                        title="Set device reminder"
                      >
                        <BellRing className="w-3 h-3 text-red-600" />
                        <span>{tr('Remind', 'ಜ್ಞಾಪನೆ')}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleShareProgramOnWhatsApp(program)}
                        className="p-1.5 rounded-lg text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 transition cursor-pointer"
                        title="Share program on WhatsApp"
                      >
                        <Share2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleOpenEditProgramModal(program)}
                        className="px-2 py-1 rounded-lg bg-[var(--bg-surface-muted)] hover:bg-amber-500/20 text-[var(--text-secondary)] hover:text-amber-600 text-[11px] font-bold flex items-center gap-1 transition cursor-pointer"
                        title="Edit cultural program"
                      >
                        <Edit3 className="w-3 h-3" />
                        <span>{tr('Edit', 'ಎಡಿಟ್')}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteProgram(program)}
                        className="px-2.5 py-1 rounded-lg bg-red-500/15 hover:bg-red-600 text-red-600 dark:text-red-400 hover:text-white text-[11px] font-bold flex items-center gap-1 transition cursor-pointer"
                        title="Delete cultural program"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>{tr('Delete', 'ಅಳಿಸಿ')}</span>
                      </button>
                    </div>
                  </div>

                  {/* Title & Description */}
                  <div>
                    <h3 className="text-base font-extrabold text-[var(--text-primary)] leading-snug">
                      {program.title}
                    </h3>
                    {program.description && (
                      <p className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed whitespace-pre-line">
                        {program.description}
                      </p>
                    )}
                  </div>

                  {/* Schedule & Venue Metadata */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-xs text-[var(--text-secondary)]">
                    <div className="flex items-center gap-1.5 font-semibold">
                      <Calendar className="w-3.5 h-3.5 text-red-600 shrink-0" />
                      <span>{program.scheduleDay}</span>
                    </div>
                    <div className="flex items-center gap-1.5 font-semibold">
                      <Clock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      <span>{program.scheduleTime}</span>
                    </div>
                    <div className="sm:col-span-2 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{program.venue}</span>
                    </div>
                  </div>

                  {/* Coordinator Info + Direct Dialpad & WhatsApp */}
                  <div className="p-3 rounded-2xl bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] flex items-center justify-between gap-2">
                    <div className="text-[11px]">
                      <span className="text-[var(--text-muted)]">
                        {tr('Coordinator:', 'ಸಂಯೋಜಕರು:')}{' '}
                      </span>
                      <strong className="text-[var(--text-primary)]">
                        {program.coordinatorName}
                      </strong>
                      <div className="text-[10px] text-[var(--text-muted)]">
                        {tr('Added by', 'ಸೇರಿಸಿದವರು')}: {program.creatorName}
                      </div>
                    </div>

                    {cleanPhone.length >= 10 && (
                      <div className="flex items-center gap-1.5 shrink-0">
                        <a
                          href={`tel:${cleanPhone}`}
                          className="px-2.5 py-1 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-bold flex items-center gap-1 shadow-2xs transition"
                          title="Call Coordinator"
                        >
                          <Phone className="w-3 h-3" />
                          <span>{tr('Call', 'ಕರೆ')}</span>
                        </a>
                        <a
                          href={`https://wa.me/${cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-2.5 py-1 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold flex items-center gap-1 shadow-2xs transition"
                          title="WhatsApp Coordinator"
                        >
                          <MessageCircle className="w-3 h-3" />
                          <span>WhatsApp</span>
                        </a>
                      </div>
                    )}
                  </div>

                  {/* Performers / Participants List inside the Program Card */}
                  {programRegs.length > 0 && (
                    <div className="space-y-1.5 pt-1">
                      <div className="text-[11px] font-bold text-[var(--text-muted)] flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-red-600" />
                        <span>
                          {tr('Performers / Participants', 'ಭಾಗವಹಿಸುವವರು / ಸ್ಪರ್ಧಿಗಳು')} (
                          {programRegs.length})
                        </span>
                      </div>
                      <div className="space-y-1.5 max-h-44 overflow-y-auto pr-1">
                        {programRegs.map((reg) => (
                          <div
                            key={reg.id}
                            className="p-2.5 rounded-xl bg-[var(--bg-surface-muted)] border border-[var(--border-default)] flex items-center justify-between gap-2 text-xs"
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span className="font-bold text-[var(--text-primary)]">
                                  {reg.participantName}
                                </span>
                                {reg.winnerRank && (
                                  <span className="inline-flex items-center gap-0.5 text-[10px] font-black text-amber-800 dark:text-amber-300 bg-amber-100 dark:bg-amber-950/70 px-1.5 py-0.5 rounded border border-amber-300">
                                    <Medal className="w-2.5 h-2.5 text-amber-600" />
                                    {reg.winnerRank}
                                  </span>
                                )}
                              </div>
                              {reg.notes && (
                                <div className="text-[10px] text-[var(--text-muted)] truncate">
                                  {reg.notes}
                                </div>
                              )}
                            </div>

                            <div className="flex items-center gap-1.5 shrink-0">
                              <select
                                value={reg.winnerRank || ''}
                                onChange={(e) =>
                                  handleSetWinner(reg.id, (e.target.value || null) as any)
                                }
                                className="text-[10px] p-1 rounded border border-[var(--border-default)] font-semibold bg-[var(--bg-surface)] text-[var(--text-primary)]"
                              >
                                <option value="">{tr('Rank...', 'ಬಹುಮಾನ...')}</option>
                                <option value="1st Place">🥇 1st</option>
                                <option value="2nd Place">🥈 2nd</option>
                                <option value="3rd Place">🥉 3rd</option>
                              </select>
                              <button
                                type="button"
                                onClick={() => handleDeleteRegistration(reg.id)}
                                className="px-2 py-1 rounded-lg bg-red-500/15 hover:bg-red-600 text-red-600 dark:text-red-400 hover:text-white text-[10px] font-bold flex items-center gap-1 transition cursor-pointer"
                                title={tr('Remove participant', 'ತೆಗೆದುಹಾಕಿ')}
                              >
                                <Trash2 className="w-3 h-3" />
                                <span>{tr('Delete', 'ಅಳಿಸಿ')}</span>
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Add Participant / Performer to this Cultural Program */}
                <div className="pt-2 border-t border-[var(--border-subtle)]">
                  <button
                    type="button"
                    onClick={() => handleOpenRegistrationForProgram(program)}
                    className="w-full py-2 rounded-xl bg-amber-50 dark:bg-amber-950/50 hover:bg-amber-100 text-amber-900 dark:text-amber-200 border border-amber-300 dark:border-amber-800 text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <UserPlus className="w-3.5 h-3.5" />
                    <span>
                      {tr(
                        '+ Add Performer / Participant',
                        '+ ಕಲಾವಿದರು / ಸ್ಪರ್ಧಿಯ ಹೆಸರು ಸೇರಿಸಿ'
                      )}
                    </span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ================= MODAL 1: ADD / EDIT CULTURAL PROGRAM (MEMBERS & ADMIN) ================= */}
      {showProgramModal && (
        <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in">
          <div className="bg-[var(--bg-surface)] text-[var(--text-primary)] rounded-3xl max-w-lg w-full p-5 sm:p-6 border border-[var(--border-default)] shadow-2xl space-y-4 my-8">
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-red-600 text-white">
                  <Music className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold">
                    {editingProgram
                      ? tr('Edit Cultural Program', 'ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮ ತಿದ್ದುಪಡಿ ಮಾಡಿ')
                      : tr('Add Cultural Program', 'ಹೊಸ ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮ ಸೇರಿಸಿ')}
                  </h3>
                  <p className="text-[11px] text-[var(--text-muted)]">
                    {tr(
                      'Members & Admins can schedule cultural events as per the Mandali program',
                      'ಮಂಡಳಿಯ ಕಾರ್ಯಕ್ರಮದಂತೆ ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮದ ವಿವರಗಳನ್ನು ಸೇರಿಸಿ'
                    )}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowProgramModal(false)}
                className="p-1.5 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {progError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-medium text-red-700">
                {progError}
              </div>
            )}

            {progSuccess && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800 flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{progSuccess}</span>
              </div>
            )}

            <form onSubmit={handleSaveProgramSubmit} noValidate className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold mb-1">
                  {tr('Cultural Program Name / Title', 'ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮದ ಹೆಸರು')}
                </label>
                <input
                  type="text"
                  value={progTitle}
                  onChange={(e) => setProgTitle(e.target.value)}
                  placeholder={tr(
                    'e.g., Children Dance, Bhajan Sandhya, Village Drama, Rangoli...',
                    'ಉದಾ: ಮಕ್ಕಳ ನೃತ್ಯ, ಭಜನಾ ಸಂಧ್ಯೆ, ಗ್ರಾಮೀಣ ನಾಟಕ, ರಂಗೋಲಿ...'
                  )}
                  className="w-full p-2.5 rounded-xl border border-[var(--border-default)] text-xs"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold mb-1">
                    {tr('Category / Program Type', 'ಕಾರ್ಯಕ್ರಮದ ವಿಭಾಗ')}
                  </label>
                  <select
                    value={progCategory}
                    onChange={(e) => setProgCategory(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-[var(--border-default)] text-xs font-semibold"
                  >
                    {PROGRAM_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">
                    {tr('Group / Eligibility', 'ಯಾರಿಗಾಗಿ (ಗುಂಪು)')}
                  </label>
                  <input
                    type="text"
                    value={progAgeGroup}
                    onChange={(e) => setProgAgeGroup(e.target.value)}
                    placeholder={tr('e.g., Open for All, Kids, Youth', 'ಉದಾ: ಎಲ್ಲರಿಗೂ ಮುಕ್ತ, ಮಕ್ಕಳಿಗೆ, ಯುವಕರಿಗೆ')}
                    className="w-full p-2.5 rounded-xl border border-[var(--border-default)] text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold mb-1">
                    {tr('Day / Date', 'ದಿನ / ದಿನಾಂಕ')}
                  </label>
                  <input
                    type="text"
                    value={progDay}
                    onChange={(e) => setProgDay(e.target.value)}
                    placeholder={tr('e.g., Day 1 (Ganesh Chaturthi) / Sep 7', 'ಉದಾ: ದಿನ ೧ (ಗಣೇಶ ಚತುರ್ಥಿ)')}
                    className="w-full p-2.5 rounded-xl border border-[var(--border-default)] text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">
                    {tr('Program Time', 'ಕಾರ್ಯಕ್ರಮದ ಸಮಯ')}
                  </label>
                  <input
                    type="text"
                    value={progTime}
                    onChange={(e) => setProgTime(e.target.value)}
                    placeholder={tr('e.g., 7:00 PM - 9:30 PM', 'ಉದಾ: ಸಂಜೆ 7:00 ಗಂಟೆಗೆ')}
                    className="w-full p-2.5 rounded-xl border border-[var(--border-default)] text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">
                  {tr('Venue / Stage Location', 'ಸ್ಥಳ / ವೇದಿಕೆ')}
                </label>
                <input
                  type="text"
                  value={progVenue}
                  onChange={(e) => setProgVenue(e.target.value)}
                  placeholder="Main Utsav Stage, H. Hosahalli"
                  className="w-full p-2.5 rounded-xl border border-[var(--border-default)] text-xs"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold mb-1">
                    {tr('Coordinator Name', 'ಸಂಯೋಜಕರ ಹೆಸರು')}
                  </label>
                  <input
                    type="text"
                    value={progCoordinatorName}
                    onChange={(e) => setProgCoordinatorName(e.target.value)}
                    placeholder={tr('Coordinator full name', 'ಸಂಯೋಜಕರ ಹೆಸರು')}
                    className="w-full p-2.5 rounded-xl border border-[var(--border-default)] text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">
                    {tr('Coordinator Phone (Call/WhatsApp)', 'ಸಂಯೋಜಕರ ಫೋನ್ ಸಂಖ್ಯೆ')}
                  </label>
                  <input
                    type="tel"
                    value={progCoordinatorPhone}
                    onChange={(e) => setProgCoordinatorPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="w-full p-2.5 rounded-xl border border-[var(--border-default)] text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">
                  {tr('Program Details / Notes / Schedule Info', 'ಕಾರ್ಯಕ್ರಮದ ವಿವರಗಳು / ವಿಶೇಷ ಸೂಚನೆಗಳು')}
                </label>
                <textarea
                  value={progDescription}
                  onChange={(e) => setProgDescription(e.target.value)}
                  rows={3}
                  placeholder={tr(
                    'Add details about performers, rules, prizes, or stage requirements...',
                    'ಕಾರ್ಯಕ್ರಮದ ವಿವರಗಳು, ನಿಯಮಗಳು ಅಥವಾ ಭಾಗವಹಿಸುವವರ ಮಾಹಿತಿ ಬರೆಯಿರಿ...'
                  )}
                  className="w-full p-2.5 rounded-xl border border-[var(--border-default)] text-xs"
                />
              </div>

              <div className="flex items-center justify-between gap-2 pt-2">
                {editingProgram ? (
                  <button
                    type="button"
                    onClick={() => handleDeleteProgram(editingProgram)}
                    className="px-3.5 py-2 rounded-xl bg-red-500/15 hover:bg-red-600 text-red-600 hover:text-white text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{tr('Delete Program', 'ಅಳಿಸಿ')}</span>
                  </button>
                ) : (
                  <div />
                )}

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowProgramModal(false)}
                    className="px-4 py-2 rounded-xl border border-[var(--border-default)] text-xs font-semibold cursor-pointer"
                  >
                    {tr('Cancel', 'ರದ್ದುಮಾಡಿ')}
                  </button>
                  <button
                    type="submit"
                    disabled={isSavingProgram}
                    onClick={() => handleSaveProgramSubmit()}
                    className="px-5 py-2 rounded-xl bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white text-xs font-bold shadow-xs cursor-pointer"
                  >
                    {isSavingProgram
                      ? tr('Saving...', 'ಉಳಿಸಲಾಗುತ್ತಿದೆ...')
                      : editingProgram
                      ? tr('Save Changes', 'ಬದಲಾವಣೆ ಉಳಿಸಿ')
                      : tr('Add Cultural Program', 'ಕಾರ್ಯಕ್ರಮ ಸೇರಿಸಿ')}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================= MODAL 2: ADD PERFORMER / PARTICIPANT TO PROGRAM ================= */}
      {showRegisterModal && selectedProgramForReg && (
        <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in">
          <div className="bg-[var(--bg-surface)] text-[var(--text-primary)] rounded-3xl max-w-lg w-full p-5 sm:p-6 border border-[var(--border-default)] shadow-2xl space-y-4 my-8">
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-amber-500 text-white">
                  <UserPlus className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold">
                    {tr('Add Performer / Participant', 'ಕಲಾವಿದರು / ಸ್ಪರ್ಧಿಯ ಹೆಸರು ಸೇರಿಸಿ')}
                  </h3>
                  <p className="text-[11px] text-[var(--text-muted)] font-semibold">
                    {selectedProgramForReg.title} ({selectedProgramForReg.scheduleDay})
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowRegisterModal(false)}
                className="p-1.5 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {regError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-medium text-red-700">
                {regError}
              </div>
            )}

            {regSuccess && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800 flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{regSuccess}</span>
              </div>
            )}

            <form onSubmit={handleRegisterSubmit} noValidate className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold mb-1">
                    {tr('Performer / Team Name', 'ಕಲಾವಿದರು / ತಂಡದ ಹೆಸರು')}
                  </label>
                  <input
                    type="text"
                    value={participantName}
                    onChange={(e) => setParticipantName(e.target.value)}
                    placeholder={tr('Enter full name or team name', 'ಪೂರ್ಣ ಹೆಸರು ಅಥವಾ ತಂಡದ ಹೆಸರು')}
                    className="w-full p-2.5 rounded-xl border border-[var(--border-default)] text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">
                    {tr('Contact Mobile Number', 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆ')}
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="w-full p-2.5 rounded-xl border border-[var(--border-default)] text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold mb-1">
                    {tr('Category / Group', 'ವಯೋಮಿತಿ / ಗುಂಪು')}
                  </label>
                  <input
                    type="text"
                    value={ageGroup}
                    onChange={(e) => setAgeGroup(e.target.value)}
                    placeholder="Open / Kids / Youth"
                    className="w-full p-2.5 rounded-xl border border-[var(--border-default)] text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">
                    {tr('Street / Area', 'ಬೀದಿ / ಸ್ಥಳ')}
                  </label>
                  <input
                    type="text"
                    value={villageStreet}
                    onChange={(e) => setVillageStreet(e.target.value)}
                    placeholder="H. Hosahalli"
                    className="w-full p-2.5 rounded-xl border border-[var(--border-default)] text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">
                  {tr('Performance / Song / Team Details (Optional)', 'ಪ್ರದರ್ಶನ / ಹಾಡು / ತಂಡದ ವಿವರ (ಐಚ್ಛಿಕ)')}
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={tr('e.g., Group of 5 dancers, Bhajan title...', 'ಉದಾ: 5 ಜನರ ತಂಡ, ಹಾಡಿನ ಹೆಸರು...')}
                  className="w-full p-2.5 rounded-xl border border-[var(--border-default)] text-xs"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowRegisterModal(false)}
                  className="px-4 py-2 rounded-xl border border-[var(--border-default)] text-xs font-semibold cursor-pointer"
                >
                  {tr('Cancel', 'ರದ್ದುಮಾಡಿ')}
                </button>
                <button
                  type="submit"
                  disabled={isRegistering}
                  onClick={() => handleRegisterSubmit()}
                  className="px-5 py-2 rounded-xl bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white text-xs font-bold shadow-xs cursor-pointer"
                >
                  {isRegistering
                    ? tr('Saving...', 'ಸೇರಿಸಲಾಗುತ್ತಿದೆ...')
                    : tr('Add to Program', 'ಕಾರ್ಯಕ್ರಮಕ್ಕೆ ಸೇರಿಸಿ')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
