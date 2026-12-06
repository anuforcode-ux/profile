import { useState } from 'react';
import { Check, Edit3, Plus, Trash2, X } from 'lucide-react';
import { adminService } from '../../services/adminService';

const CATEGORIES = [
  'Artificial Intelligence',
  'Machine Learning',
  'Full Stack',
  'Software Development',
  'Other',
];

const STATUSES = ['Completed', 'In Progress', 'Concept', 'Upcoming'];

const EMPTY_FORM = {
  title: '',
  category: 'Full Stack',
  status: 'In Progress',
  description: '',
  problemStatement: '',
  solution: '',
  myContribution: '',
  technologiesText: '',
  implementedText: '',
  upcomingText: '',
  image: '',
  githubUrl: '[GITHUB_REPOSITORY_PLACEHOLDER]',
  liveUrl: '[LIVE_DEMO_PLACEHOLDER]',
};

const toList = (text) =>
  (text || '')
    .split(/\n|,/)
    .map((item) => item.trim())
    .filter(Boolean);

export function ProjectsManager({ projects, token, onRefresh, onNotify }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (project) => {
    setEditingId(project._id);
    setForm({
      title: project.title || '',
      category: project.category || 'Other',
      status: project.status || 'In Progress',
      description: project.description || '',
      problemStatement: project.problemStatement || '',
      solution: project.solution || '',
      myContribution: project.myContribution || '',
      technologiesText: (project.technologies || []).join(', '),
      implementedText: (project.implementedFeatures || []).join('\n'),
      upcomingText: (project.upcomingFeatures || []).join('\n'),
      image: project.image || '',
      githubUrl: project.githubUrl || '[GITHUB_REPOSITORY_PLACEHOLDER]',
      liveUrl: project.liveUrl || '[LIVE_DEMO_PLACEHOLDER]',
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        title: form.title.trim(),
        category: form.category,
        status: form.status,
        description: form.description.trim(),
        problemStatement: form.problemStatement.trim(),
        solution: form.solution.trim(),
        myContribution: form.myContribution.trim(),
        technologies: toList(form.technologiesText),
        implementedFeatures: form.implementedText
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        upcomingFeatures: form.upcomingText
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        image: form.image.trim(),
        githubUrl: form.githubUrl.trim() || '[GITHUB_REPOSITORY_PLACEHOLDER]',
        liveUrl: form.liveUrl.trim() || '[LIVE_DEMO_PLACEHOLDER]',
      };

      if (editingId) {
        await adminService.updateProject(editingId, payload, token);
        onNotify('success', 'Project updated successfully.');
      } else {
        await adminService.createProject(payload, token);
        onNotify('success', 'Project created successfully.');
      }
      setModalOpen(false);
      await onRefresh();
    } catch (err) {
      onNotify('error', err.message || 'Failed to save project.');
    } finally {
      setSaving(false);
    }
  };

  const handleStatusChange = async (projectId, newStatus) => {
    try {
      await adminService.updateProject(projectId, { status: newStatus }, token);
      onNotify('success', `Project status updated to "${newStatus}".`);
      await onRefresh();
    } catch (err) {
      onNotify('error', err.message || 'Failed to update project status.');
    }
  };

  const handleDelete = async (projectId) => {
    try {
      await adminService.deleteProject(projectId, token);
      setConfirmDeleteId(null);
      onNotify('success', 'Project deleted.');
      await onRefresh();
    } catch (err) {
      onNotify('error', err.message || 'Failed to delete project.');
    }
  };

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-bold text-textPrimary">Projects ({projects.length})</h2>
          <p className="text-xs text-textMuted">Add, edit, delete, or update project status in MongoDB.</p>
        </div>
        <button type="button" onClick={openCreate} className="btn-primary">
          <Plus className="h-4 w-4" />
          Add Project
        </button>
      </div>

      <div className="space-y-4">
        {projects.map((project) => (
          <div
            key={project._id}
            className="glass-panel flex flex-col justify-between gap-4 rounded-2xl p-5 md:flex-row md:items-center"
          >
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display text-lg font-semibold text-textPrimary">
                  {project.title}
                </h3>
                <span className="rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/15 px-2.5 py-0.5 font-mono text-[11px] text-[#C4B5FD]">
                  {project.category}
                </span>
              </div>
              <p className="mt-1.5 line-clamp-2 text-xs text-textMuted sm:text-sm">
                {project.description}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {(project.technologies || []).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-textSecondary"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <label className="sr-only" htmlFor={`status-${project._id}`}>
                Status for {project.title}
              </label>
              <select
                id={`status-${project._id}`}
                value={project.status || 'In Progress'}
                onChange={(e) => handleStatusChange(project._id, e.target.value)}
                className="rounded-xl border border-white/15 bg-[#080B14] px-3 py-2 font-mono text-xs text-[#7DD3FC] focus:border-[#38BDF8] focus:outline-none"
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => openEdit(project)}
                aria-label={`Edit ${project.title}`}
                className="flex h-9 items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 text-xs font-medium text-textPrimary hover:border-[#38BDF8]/50"
              >
                <Edit3 className="h-3.5 w-3.5" />
                Edit
              </button>

              {confirmDeleteId === project._id ? (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleDelete(project._id)}
                    className="flex h-9 items-center gap-1 rounded-xl border border-rose-500/50 bg-rose-500/20 px-3 text-xs font-semibold text-rose-200 hover:bg-rose-500/35"
                  >
                    <Check className="h-3.5 w-3.5" />
                    Confirm
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(null)}
                    className="flex h-9 items-center rounded-xl border border-white/10 bg-white/5 px-2.5 text-xs text-textMuted"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmDeleteId(project._id)}
                  aria-label={`Delete ${project.title}`}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-rose-500/25 bg-rose-500/10 text-rose-300 hover:bg-rose-500/20"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Create / Edit Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
        >
          <div className="glass-panel max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-[#0D1322] p-6 sm:p-8">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="font-display text-xl font-bold text-textPrimary">
                {editingId ? 'Edit Project' : 'Add New Project'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close project form"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-textMuted hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-textSecondary">Title *</label>
                  <input
                    required
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-[#080B14] px-3.5 py-2.5 text-sm text-textPrimary focus:border-[#38BDF8] focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-textSecondary">Category</label>
                    <select
                      value={form.category}
                      onChange={(e) => setForm({ ...form, category: e.target.value })}
                      className="w-full rounded-xl border border-white/10 bg-[#080B14] px-3 py-2.5 text-sm text-textPrimary focus:border-[#38BDF8] focus:outline-none"
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-textSecondary">Status</label>
                    <select
                      value={form.status}
                      onChange={(e) => setForm({ ...form, status: e.target.value })}
                      className="w-full rounded-xl border border-white/10 bg-[#080B14] px-3 py-2.5 text-sm text-textPrimary focus:border-[#38BDF8] focus:outline-none"
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-textSecondary">Short Description *</label>
                <textarea
                  required
                  rows={2}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-[#080B14] px-3.5 py-2.5 text-sm text-textPrimary focus:border-[#38BDF8] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-textSecondary">Problem Statement</label>
                  <textarea
                    rows={2}
                    value={form.problemStatement}
                    onChange={(e) => setForm({ ...form, problemStatement: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-[#080B14] px-3.5 py-2.5 text-sm text-textPrimary focus:border-[#38BDF8] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-textSecondary">Solution</label>
                  <textarea
                    rows={2}
                    value={form.solution}
                    onChange={(e) => setForm({ ...form, solution: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-[#080B14] px-3.5 py-2.5 text-sm text-textPrimary focus:border-[#38BDF8] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-textSecondary">My Contribution</label>
                <input
                  value={form.myContribution}
                  onChange={(e) => setForm({ ...form, myContribution: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-[#080B14] px-3.5 py-2.5 text-sm text-textPrimary focus:border-[#38BDF8] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-textSecondary">
                  Technologies (comma separated)
                </label>
                <input
                  value={form.technologiesText}
                  onChange={(e) => setForm({ ...form, technologiesText: e.target.value })}
                  placeholder="React, FastAPI, Python, SQLite"
                  className="w-full rounded-xl border border-white/10 bg-[#080B14] px-3.5 py-2.5 text-sm text-textPrimary focus:border-[#38BDF8] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-textSecondary">
                    Implemented Features (one per line)
                  </label>
                  <textarea
                    rows={3}
                    value={form.implementedText}
                    onChange={(e) => setForm({ ...form, implementedText: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-[#080B14] px-3.5 py-2 text-xs text-textPrimary focus:border-[#38BDF8] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-textSecondary">
                    Upcoming / Concept Features (one per line)
                  </label>
                  <textarea
                    rows={3}
                    value={form.upcomingText}
                    onChange={(e) => setForm({ ...form, upcomingText: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-[#080B14] px-3.5 py-2 text-xs text-textPrimary focus:border-[#38BDF8] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-textSecondary">Image URL</label>
                  <input
                    value={form.image}
                    onChange={(e) => setForm({ ...form, image: e.target.value })}
                    placeholder="https://..."
                    className="w-full rounded-xl border border-white/10 bg-[#080B14] px-3.5 py-2 text-xs text-textPrimary focus:border-[#38BDF8] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-textSecondary">GitHub URL</label>
                  <input
                    value={form.githubUrl}
                    onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-[#080B14] px-3.5 py-2 text-xs text-textPrimary focus:border-[#38BDF8] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-textSecondary">Live Demo URL</label>
                  <input
                    value={form.liveUrl}
                    onChange={(e) => setForm({ ...form, liveUrl: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-[#080B14] px-3.5 py-2 text-xs text-textPrimary focus:border-[#38BDF8] focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" disabled={saving} className="btn-primary">
                  {saving ? 'Saving...' : editingId ? 'Update Project' : 'Create Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
