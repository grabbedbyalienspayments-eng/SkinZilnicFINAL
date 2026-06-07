import React from 'react'
import { getHistory } from './storage.js'
import { ROUTINES, DAYS } from './routines.js'

function countSteps(routine, log) {
  const amTotal = routine.am.length
  const pmTotal = routine.pm.length
  const amDone = Object.values(log.am || {}).filter(Boolean).length
  const pmDone = Object.values(log.pm || {}).filter(Boolean).length
  return { total: amTotal + pmTotal, done: amDone + pmDone }
}

export default function History({ onClose }) {
  const history = getHistory(30)

  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(42,31,20,0.4)',
      zIndex: 100, display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
    }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{
        background: 'var(--surface)', borderRadius: '20px 20px 0 0',
        width: '100%', maxWidth: 480, maxHeight: '80vh', overflowY: 'auto',
        padding: '24px 20px 40px',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <h2 style={{ fontSize: 22 }}>Istoric</h2>
          <button onClick={onClose} style={{
            width: 32, height: 32, borderRadius: '50%',
            background: 'var(--surface-alt)', fontSize: 18, color: 'var(--text-muted)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>×</button>
        </div>

        {history.length === 0 && (
          <p style={{ color: 'var(--text-muted)', fontSize: 14, textAlign: 'center', padding: '40px 0' }}>
            Nu există date încă. Începe azi!
          </p>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {history.map(({ dateKey, date, log }) => {
            const dow = date.getDay()
            const routine = ROUTINES[dow]
            const stats = countSteps(routine, log)
            const pct = stats.total ? Math.round((stats.done / stats.total) * 100) : 0
            const dateLabel = date.toLocaleDateString('ro-RO', { weekday: 'long', day: 'numeric', month: 'long' })

            return (
              <div key={dateKey} style={{
                background: 'var(--cream)', borderRadius: 'var(--radius)',
                padding: '14px 16px', border: '1px solid var(--border)',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 500 }}>{dateLabel}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
                      {stats.done}/{stats.total} pași completați
                    </div>
                  </div>
                  <div style={{
                    fontSize: 15, fontWeight: 500,
                    color: pct === 100 ? 'var(--success)' : pct > 50 ? 'var(--warm-dark)' : 'var(--text-muted)',
                  }}>{pct}%</div>
                </div>
                <div style={{ height: 4, borderRadius: 4, background: 'var(--surface-alt)', marginTop: 10, overflow: 'hidden' }}>
                  <div style={{
                    width: `${pct}%`, height: '100%',
                    background: pct === 100 ? 'var(--success)' : 'var(--warm)',
                    borderRadius: 4,
                  }} />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
