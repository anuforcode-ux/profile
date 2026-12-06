import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  CheckCircle2,
  Cpu,
  ExternalLink,
  FolderKanban,
  LogOut,
  Mail,
  RefreshCw,
  AlertCircle,
} from 'lucide-react';
import { AchievementsManager } from '../components/admin/AchievementsManager';
import { MessagesInbox } from '../components/admin/MessagesInbox';
import { ProjectsManager } from '../components/admin/ProjectsManager';
import { SkillsManager } from '../components/admin/SkillsManager';
import { useAuth } from '../context/AuthContext';
import { adminService } from '../services/adminService';
import {
  achievementService,
  projectService,
  skillService,
} from '../services/portfolioService';

const TABS = [
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'skills', label: 'Skills', icon: Cpu },
  { id: 'achievements', label: 'Credentials', icon: Award },
  { id: 'messages', label: 'Messages', icon: Mail },
];

export function AdminDashboardPage() {
  const { admin, token, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('projects');
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [achievements, setAchievements] = useState([]);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  const notify = useCallback((type, text) => {
    setToast({ type, text });
    setTimeout(() => {
      setToast((curr) => (curr?.text === text ? null : curr));
    }, 4500);
  }, []);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [projRes, skillRes, achRes, msgRes] = await Promise.all([
        projectService.getAll(),
        skillService.getAll(),
        achievementService.getAll(),
        adminService.getMessages(token),
      ]);
      setProjects(projRes?.data || []);
      setSkills(skillRes?.data || []);
      setAchievements(achRes?.data || []);
      setMessages(msgRes?.data || []);
    } catch (err) {
      notify('error', err.message || 'Failed to load dashboard data.');
    } finally {
      setLoading(false);
    }
  }, [token, notify]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const unreadCount = messages.filter((m) => !m.isRead).length;

  return (
    <div className="min-h-screen bg-[#080B14] text-[#F8FAFC]">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#080B14]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 font-display text-sm font-bold">
              AP
            </span>
            <div>
              <h1 className="font-display text-lg font-bold">Admin Dashboard</h1>
              <p className="font-mono text-[11px] text-[#7DD3FC]">
                Signed in as {admin?.username || 'admin'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={loadAll}
              aria-label="Refresh dashboard data"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-textPrimary hover:border-[#38BDF8]/50"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>

            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-3.5 py-2 text-xs font-semibold text-[#7DD3FC] hover:bg-[#38BDF8]/20"
            >
              View Portfolio
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2 text-xs font-semibold text-rose-200 hover:bg-rose-500/20"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        {/* Toast Notification */}
        {toast && (
          <div
            role="status"
            className={`mb-6 flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-xs font-medium ${
              toast.type === 'success'
                ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-200'
                : 'border-rose-500/35 bg-rose-500/10 text-rose-200'
            }`}
          >
            {toast.type === 'success' ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
            ) : (
              <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
            )}
            <span>{toast.text}</span>
          </div>
        )}

        {/* Summary Cards */}
        <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="glass-panel rounded-2xl p-4">
            <p className="font-mono text-[11px] uppercase text-textMuted">Projects</p>
            <p className="mt-1 font-display text-2xl font-bold text-textPrimary">{projects.length}</p>
          </div>
          <div className="glass-panel rounded-2xl p-4">
            <p className="font-mono text-[11px] uppercase text-textMuted">Skills</p>
            <p className="mt-1 font-display text-2xl font-bold text-textPrimary">{skills.length}</p>
          </div>
          <div className="glass-panel rounded-2xl p-4">
            <p className="font-mono text-[11px] uppercase text-textMuted">Credentials</p>
            <p className="mt-1 font-display text-2xl font-bold text-textPrimary">
              {achievements.length}
            </p>
          </div>
          <div className="glass-panel rounded-2xl p-4">
            <p className="font-mono text-[11px] uppercase text-textMuted">Unread Messages</p>
            <p className="mt-1 font-display text-2xl font-bold text-[#38BDF8]">{unreadCount}</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div role="tablist" className="mb-8 flex flex-wrap gap-2.5 border-b border-white/10 pb-4">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-all sm:text-sm ${
                  active
                    ? 'border border-[#8B5CF6]/70 bg-gradient-to-r from-[#8B5CF6]/25 to-[#38BDF8]/20 text-white shadow-glowPurple'
                    : 'border border-white/10 bg-[#111827]/60 text-textMuted hover:text-textPrimary'
                }`}
              >
                <Icon className="h-4 w-4 text-[#38BDF8]" />
                {tab.label}
                {tab.id === 'messages' && unreadCount > 0 && (
                  <span className="rounded-full bg-[#38BDF8] px-2 py-0.5 font-mono text-[10px] font-bold text-[#080B14]">
                    {unreadCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Tab Panels */}
        {loading && projects.length === 0 && skills.length === 0 ? (
          <div className="glass-panel rounded-2xl p-10 text-center font-mono text-xs text-textMuted">
            Loading portfolio data from MongoDB...
          </div>
        ) : (
          <>
            {activeTab === 'projects' && (
              <ProjectsManager
                projects={projects}
                token={token}
                onRefresh={loadAll}
                onNotify={notify}
              />
            )}
            {activeTab === 'skills' && (
              <SkillsManager
                skills={skills}
                token={token}
                onRefresh={loadAll}
                onNotify={notify}
              />
            )}
            {activeTab === 'achievements' && (
              <AchievementsManager
                achievements={achievements}
                token={token}
                onRefresh={loadAll}
                onNotify={notify}
              />
            )}
            {activeTab === 'messages' && (
              <MessagesInbox
                messages={messages}
                token={token}
                onRefresh={loadAll}
                onNotify={notify}
              />
            )}
          </>
        )}
      </main>
    </div>
  );
}
