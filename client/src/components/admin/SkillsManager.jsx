import { useState } from 'react';
import { Edit3, Plus, Trash2, X } from 'lucide-react';
import { adminService } from '../../services/adminService';

const SKILL_CATS = ['Programming', 'Frontend', 'Backend', 'Database', 'Other'];

export function SkillsManager({ skills, token, onRefresh, onNotify }) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Programming');
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);

  const resetForm = () => {
    setName('');
    setCategory('Programming');
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSaving(true);
    try {
      const payload = { name: name.trim(), category };
      if (editingId) {
        await adminService.updateSkill(editingId, payload, token);
        onNotify('success', 'Skill updated.');
      } else {
        await adminService.createSkill(payload, token);
        onNotify('success', 'Skill added.');
      }
      resetForm();
      await onRefresh();
    } catch (err) {
      onNotify('error', err.message || 'Unable to save skill.');
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (skill) => {
    setEditingId(skill._id);
    setName(skill.name);
    setCategory(skill.category);
  };

  const handleDelete = async (id) => {
    try {
      await adminService.deleteSkill(id, token);
      if (editingId === id) resetForm();
      onNotify('success', 'Skill deleted.');
      await onRefresh();
    } catch (err) {
      onNotify('error', err.message || 'Unable to delete skill.');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-xl font-bold text-textPrimary">Skills ({skills.length})</h2>
        <p className="text-xs text-textMuted">Manage skills dynamically shown on the public portfolio.</p>
      </div>

      {/* Add / Edit Skill Bar */}
      <form
        onSubmit={handleSubmit}
        className="glass-panel flex flex-col gap-3 rounded-2xl p-4 sm:flex-row sm:items-end"
      >
        <div className="flex-1">
          <label className="mb-1 block text-xs font-medium text-textSecondary">Skill Name</label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. PyTorch, TypeScript, Docker"
            className="w-full rounded-xl border border-white/10 bg-[#080B14] px-3.5 py-2.5 text-sm text-textPrimary focus:border-[#38BDF8] focus:outline-none"
          />
        </div>
        <div className="sm:w-48">
          <label className="mb-1 block text-xs font-medium text-textSecondary">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#080B14] px-3 py-2.5 text-sm text-textPrimary focus:border-[#38BDF8] focus:outline-none"
          >
            {SKILL_CATS.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div className="flex gap-2">
          <button type="submit" disabled={saving} className="btn-primary">
            <Plus className="h-4 w-4" />
            {editingId ? 'Update' : 'Add Skill'}
          </button>
          {editingId && (
            <button type="button" onClick={resetForm} className="btn-secondary px-3">
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </form>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((skill) => (
          <div
            key={skill._id}
            className="glass-panel flex items-center justify-between rounded-2xl px-4 py-3.5"
          >
            <div>
              <p className="font-display text-sm font-semibold text-textPrimary">{skill.name}</p>
              <p className="font-mono text-[11px] text-[#7DD3FC]">{skill.category}</p>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleEdit(skill)}
                aria-label={`Edit ${skill.name}`}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-textMuted hover:text-white"
              >
                <Edit3 className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(skill._id)}
                aria-label={`Delete ${skill.name}`}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-rose-500/25 bg-rose-500/10 text-rose-300 hover:bg-rose-500/20"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
