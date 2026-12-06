import { CheckCheck, Mail, Trash2 } from 'lucide-react';
import { adminService } from '../../services/adminService';

export function MessagesInbox({ messages, token, onRefresh, onNotify }) {
  const handleMarkRead = async (id) => {
    try {
      await adminService.markMessageRead(id, token);
      onNotify('success', 'Message marked as read.');
      await onRefresh();
    } catch (err) {
      onNotify('error', err.message || 'Failed to update message.');
    }
  };

  const handleDelete = async (id) => {
    try {
      await adminService.deleteMessage(id, token);
      onNotify('success', 'Message deleted.');
      await onRefresh();
    } catch (err) {
      onNotify('error', err.message || 'Failed to delete message.');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-xl font-bold text-textPrimary">
          Contact Messages ({messages.length})
        </h2>
        <p className="text-xs text-textMuted">
          Messages submitted through the public portfolio contact form.
        </p>
      </div>

      {messages.length === 0 ? (
        <div className="glass-panel rounded-2xl p-10 text-center">
          <Mail className="mx-auto mb-3 h-8 w-8 text-textMuted" />
          <p className="font-display text-base font-semibold text-textPrimary">Inbox is empty</p>
          <p className="mt-1 text-xs text-textMuted">
            New messages from recruiters or collaborators will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {messages.map((msg) => (
            <article
              key={msg._id}
              className={`glass-panel rounded-2xl p-5 transition-colors ${
                !msg.isRead ? 'border-[#38BDF8]/40 bg-[#111827]/80' : ''
              }`}
            >
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-base font-semibold text-textPrimary">
                      {msg.subject}
                    </h3>
                    {!msg.isRead && (
                      <span className="rounded-full bg-[#38BDF8]/20 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#7DD3FC]">
                        Unread
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-textMuted">
                    From <span className="font-medium text-textPrimary">{msg.name}</span> &bull;{' '}
                    <a href={`mailto:${msg.email}`} className="text-[#38BDF8] hover:underline">
                      {msg.email}
                    </a>{' '}
                    &bull;{' '}
                    <span className="font-mono text-[11px]">
                      {msg.createdAt ? new Date(msg.createdAt).toLocaleString() : ''}
                    </span>
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {!msg.isRead && (
                    <button
                      type="button"
                      onClick={() => handleMarkRead(msg._id)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-3 py-1.5 text-xs font-medium text-[#7DD3FC] hover:bg-[#38BDF8]/20"
                    >
                      <CheckCheck className="h-3.5 w-3.5" />
                      Mark Read
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleDelete(msg._id)}
                    aria-label={`Delete message from ${msg.name}`}
                    className="flex h-8 w-8 items-center justify-center rounded-xl border border-rose-500/25 bg-rose-500/10 text-rose-300 hover:bg-rose-500/20"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <p className="mt-4 whitespace-pre-line rounded-xl border border-white/8 bg-[#080B14]/60 p-4 text-sm leading-relaxed text-textSecondary">
                {msg.message}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
