import { useState } from 'react';
import { Edit3, ExternalLink, Plus, Trash2, X } from 'lucide-react';
import { adminService } from '../../services/adminService';
import { isValidHttpUrl } from '../../utils/validators';

const ACH_CATS = ['Certification', 'Coursework', 'Hackathon', 'Competition', 'Other'];

const EMPTY_FORM = {
  title: '',
  organization: '',
  category: 'Certification',
  date: '[DATE PLACEHOLDER]',
  description: '',
  verificationUrl: '',
};

export function AchievementsManager({ achievements, token, onRefresh, onNotify }) {
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFormOpen(true);
  };

  const openEdit = (item) => {
    setEditingId(item._id);
    setForm({
      title: item.title || '',
      organization: item.organization || '',
      category: item.category || 'Certification',
      date: item.date || '[DATE PLACEHOLDER]',
      description: item.description || '',
      verificationUrl: item.verificationUrl || '',
    });
    setFormOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        title: form.title.trim(),
        organization: form.organization.trim() || '[ORGANIZATION PLACEHOLDER]',
        category: form.category,
        date: form.date.trim() || '[DATE PLACEHOLDER]',
        description: form.description.trim(),
        verificationUrl: form.verificationUrl.trim(),
      };
      if (editingId) {
        await adminService.updateAchievement(editingId, payload, token);
        onNotify('success', 'Achievement updated.');
      } else {
        await adminService.createAchievement(payload, token);
        onNotify('success', 'Achievement created.');
      }
      setFormOpen(false);
      await onRefresh();
    } catch (err) {
      onNotify('error', err.message || 'Unable to save achievement.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await adminService.deleteAchievement(id, token);
      onNotify('success', 'Achievement deleted.');
      await onRefresh();
    } catch (err) {
      onNotify('error', err.message || 'Unable to delete achievement.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-bold text-textPrimary">
            Certifications &amp; Achievements ({achievements.length})
          </h2>
          <p className="text-xs text-textMuted">
            Edit existing placeholders or add verified certifications, hackathons, and awards.
          </p>
        </div>
        <button type="button" onClick={openCreate} className="btn-primary">
          <Plus className="h-4 w-4" />
          Add Entry
        </button>
      </div>

      {formOpen && (
        <form onSubmit={handleSubmit} className="glass-panel space-y-4 rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-semibold text-textPrimary">
              {editingId ? 'Edit Credential / Achievement' : 'New Credential / Achievement'}
            </h3>
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="text-textMuted hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-textSecondary">Title *</label>
              <input
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-[#080B14] px-3.5 py-2 text-sm text-textPrimary focus:border-[#38BDF8] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-textSecondary">Organization</label>
              <input
                value={form.organization}
                onChange={(e) => setForm({ ...form, organization: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-[#080B14] px-3.5 py-2 text-sm text-textPrimary focus:border-[#38BDF8] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-textSecondary">Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-[#080B14] px-3 py-2 text-sm text-textPrimary focus:border-[#38BDF8] focus:outline-none"
              >
                {ACH_CATS.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-textSecondary">Date</label>
              <input
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-[#080B14] px-3.5 py-2 text-sm text-textPrimary focus:border-[#38BDF8] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-textSecondary">Description</label>
            <textarea
              rows={2}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-[#080B14] px-3.5 py-2 text-sm text-textPrimary focus:border-[#38BDF8] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-textSecondary">
              Verification URL (optional)
            </label>
            <input
              value={form.verificationUrl}
              onChange={(e) => setForm({ ...form, verificationUrl: e.target.value })}
              placeholder="https://..."
              className="w-full rounded-xl border border-white/10 bg-[#080B14] px-3.5 py-2 text-sm text-textPrimary focus:border-[#38BDF8] focus:outline-none"
            />
          </div>

          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setFormOpen(false)} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="btn-primary">
              {saving ? 'Saving...' : 'Save'}
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {achievements.map((item) => (
          <div key={item._id} className="glass-panel flex flex-col justify-between rounded-2xl p-5">
            <div>
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-display text-base font-semibold text-textPrimary">{item.title}</h3>
                <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] text-textMuted">
                  {item.category}
                </span>
              </div>
              <p className="mt-1 font-mono text-xs text-[#7DD3FC]">{item.organization}</p>
              <p className="mt-2 text-xs leading-relaxed text-textMuted">{item.description}</p>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
              <div className="flex items-center gap-3 text-xs">
                <span className="font-mono text-[11px] text-textMuted">{item.date}</span>
                {isValidHttpUrl(item.verificationUrl) && (
                  <a
                    href={item.verificationUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[#38BDF8] hover:underline"
                  >
                    Verify <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => openEdit(item)}
                  aria-label={`Edit ${item.title}`}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-textMuted hover:text-white"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item._id)}
                  aria-label={`Delete ${item.title}`}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-rose-500/25 bg-rose-500/10 text-rose-300 hover:bg-rose-500/20"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
