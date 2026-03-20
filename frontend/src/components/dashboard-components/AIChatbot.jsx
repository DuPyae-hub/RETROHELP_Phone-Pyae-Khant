import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function AIChatbot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Hello! How can I help today?' },
  ])
  const [q, setQ] = useState('')

  const send = async (e) => {
    e.preventDefault()
    if (!q.trim()) return

    const userText = q
    setQ('')
    setMessages((prev) => [...prev, { from: 'user', text: userText }])

    // Placeholder response for now.
    setTimeout(() => {
      setMessages((prev) => [...prev, { from: 'bot', text: 'This is an AI placeholder response.' }])
    }, 500)
  }

  const MotionDiv = motion.div
  const MotionButton = motion.button

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <AnimatePresence>
        {open ? (
          <MotionDiv
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="w-80 bg-charcoal/95 backdrop-blur-md border border-offwhite/10 rounded-2xl shadow-xl overflow-hidden"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-offwhite/10">
              <div className="text-offwhite font-semibold">AI Chatbot</div>
              <button onClick={() => setOpen(false)} className="text-offwhite/70 hover:text-offwhite text-sm">
                Close
              </button>
            </div>

            <div className="h-52 overflow-auto px-4 py-3 space-y-2">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={m.from === 'bot' ? 'text-offwhite/80 text-sm' : 'text-offwhite text-sm text-right'}
                >
                  <div className={m.from === 'bot' ? '' : 'bg-white/5 border border-offwhite/10 rounded-xl px-3 py-2 inline-block'}>
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={send} className="px-4 py-3 border-t border-offwhite/10">
              <div className="flex gap-2">
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Type your message…"
                  className="flex-1 px-3 py-2 rounded-xl bg-white/5 border border-offwhite/10 text-offwhite placeholder:text-offwhite/40"
                />
                <button type="submit" className="px-4 py-2 rounded-xl bg-subtlered text-offwhite hover:brightness-110">
                  Send
                </button>
              </div>
            </form>
          </MotionDiv>
        ) : (
          <MotionButton
            onClick={() => setOpen(true)}
            initial={{ scale: 0.98, opacity: 0.9 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.05 }}
            className="px-5 py-3 bg-subtlered text-offwhite rounded-full shadow-lg shadow-subtlered/25 border border-offwhite/5"
          >
            Chat
          </MotionButton>
        )}
      </AnimatePresence>
    </div>
  )
}

