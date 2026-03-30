import { groupSessions } from '../lib/sessions'
import type { Session } from '../lib/sessions'

interface SidebarProps {
  sessions: Session[]
  activeSessionId: string | null
  onNewSession: () => void
  onSelectSession: (id: string) => void
  onDeleteSession: (id: string) => void
  onSearchOpen?: () => void
  onProjectsOpen?: () => void
}

export default function Sidebar({
  sessions,
  activeSessionId,
  onNewSession,
  onSelectSession,
  onDeleteSession,
  onSearchOpen = () => console.log('Search opened'),
  onProjectsOpen = () => console.log('Projects opened')
}: SidebarProps) {

  const { today, yesterday, older } = groupSessions(sessions)

  return (
    <aside className="sidebar">

      {/* Brand */}
      <div className="sb-brand">
        <div className="sb-brand-left">
          <span className="sb-xoanon">XOANON</span>
          <span className="sb-nyx">NYX</span>
        </div>
      </div>

      {/* Actions */}
      <div className="sb-actions">
        <button className="sb-new-btn" onClick={onNewSession}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <line x1="6" y1="1" x2="6" y2="11"
              stroke="currentColor" strokeWidth="1.5"
              strokeLinecap="round"/>
            <line x1="1" y1="6" x2="11" y2="6"
              stroke="currentColor" strokeWidth="1.5"
              strokeLinecap="round"/>
          </svg>
          New session
        </button>

        <button className="sb-action-btn" onClick={onSearchOpen}>
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
            <circle cx="5.5" cy="5.5" r="4"
              stroke="currentColor" strokeWidth="1.3"/>
            <path d="M9 9L12 12" stroke="currentColor"
              strokeWidth="1.3" strokeLinecap="round"/>
          </svg>
          Search chats
        </button>

        <button className="sb-action-btn" onClick={onProjectsOpen}>
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
            <rect x="1" y="1" width="5" height="5"
              rx="1.5" stroke="currentColor" strokeWidth="1.3"/>
            <rect x="7" y="1" width="5" height="5"
              rx="1.5" stroke="currentColor" strokeWidth="1.3"/>
            <rect x="1" y="7" width="5" height="5"
              rx="1.5" stroke="currentColor" strokeWidth="1.3"/>
            <rect x="7" y="7" width="5" height="5"
              rx="1.5" stroke="currentColor" strokeWidth="1.3"/>
          </svg>
          Projects
        </button>
      </div>

      <div className="sb-divider" />

      {/* History */}
      <div className="sb-history">
        <span className="sb-section-label">RECENTS</span>
        {sessions.length === 0 ? null : (
          <>
            <HistoryGroup
              label="Today"
              items={today}
              activeId={activeSessionId}
              onSelect={onSelectSession}
              onDelete={onDeleteSession}
            />
            <HistoryGroup
              label="Yesterday"
              items={yesterday}
              activeId={activeSessionId}
              onSelect={onSelectSession}
              onDelete={onDeleteSession}
            />
            <HistoryGroup
              label="Previous"
              items={older}
              activeId={activeSessionId}
              onSelect={onSelectSession}
              onDelete={onDeleteSession}
            />
          </>
        )}
      </div>

      {/* User profile — bottom */}
      <div className="sb-profile">
        <div className="sb-avatar">A</div>
        <div className="sb-user-info">
          <span className="sb-user-name">Afshal</span>
          <span className="sb-user-plan">Free plan</span>
        </div>
      </div>

    </aside>
  )
}

function HistoryGroup({ label, items, activeId, onSelect, onDelete }: any) {
  if (items.length === 0) return null
  return (
    <div className="sb-group">
      <span className="sb-group-label">{label}</span>
      {items.map((s: any) => (
        <div
          key={s.id}
          className={`sb-item ${activeId === s.id ? 'active' : ''}`}
          onClick={() => onSelect(s.id)}
        >
          <span className="sb-item-dot" />
          <span className="sb-item-title">{s.title}</span>
          <button
            className="sb-item-del"
            onClick={e => {
              e.stopPropagation()
              onDelete(s.id)
            }}
          >
            ×
          </button>
        </div>
      ))}
    </div>
  )
}
