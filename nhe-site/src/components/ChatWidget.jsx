import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageSquareText, X, Send, Bot } from 'lucide-react'
import { categories, company } from '../data/catalog'

function answerQuery(raw) {
  const q = raw.toLowerCase().trim()

  if (/\b(hi|hello|hey|salam|assalam)\b/.test(q)) {
    return {
      text: `Hi! I'm the NHE assistant. Ask me about any product category or brand — e.g. "do you have Hilti" or "bathroom fittings".`,
    }
  }

  if (/\b(contact|phone|number|call|email|address|location)\b/.test(q)) {
    return {
      text: `You can reach NHE at ${company.contact.mobile} (mobile) or ${company.contact.email}. We're based at ${company.contact.poBox}, ${company.contact.city}.`,
    }
  }

  // brand match
  for (const cat of categories) {
    for (const brand of cat.brands) {
      if (q.includes(brand.name.toLowerCase())) {
        return {
          text: `Yes — we stock ${brand.name} under ${cat.name}. ${brand.note || ''}`.trim(),
          link: { to: `/categories/${cat.id}`, label: `View ${cat.name}` },
        }
      }
    }
  }

  // category match
  for (const cat of categories) {
    const words = cat.name.toLowerCase().split(/[\s&,]+/).filter((w) => w.length > 3)
    if (words.some((w) => q.includes(w))) {
      const brandNames = cat.brands.slice(0, 5).map((b) => b.name).join(', ')
      return {
        text: `Under ${cat.name} we carry: ${brandNames}${cat.brands.length > 5 ? ', and more' : ''}.`,
        link: { to: `/categories/${cat.id}`, label: `View ${cat.name}` },
      }
    }
  }

  return {
    text: `I couldn't find an exact match for that. You can browse all 16 categories, or message our team directly on WhatsApp for a quick answer.`,
    link: { to: '/categories', label: 'Browse all categories' },
  }
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    { from: 'bot', text: `Hi, I'm the NHE assistant. Ask me what we stock — e.g. "Hilti fasteners" or "safety shoes".` },
  ])
  const [input, setInput] = useState('')
  const scrollRef = useRef(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, open])

  const send = (e) => {
    e.preventDefault()
    const text = input.trim()
    if (!text) return
    const answer = answerQuery(text)
    setMessages((m) => [...m, { from: 'user', text }, { from: 'bot', ...answer }])
    setInput('')
  }

  return (
    <>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Close chat assistant' : 'Open chat assistant'}
        className="fixed bottom-6 left-6 z-40 flex items-center justify-center w-14 h-14 rounded-full bg-navy text-white shadow-lg hover:bg-signal hover:scale-110 hover:shadow-xl transition-all duration-200"
      >
        {open ? <X size={24} /> : <MessageSquareText size={24} />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 left-6 z-40 w-[92vw] max-w-sm h-[28rem] bg-white border border-line shadow-2xl flex flex-col overflow-hidden"
          >
            <div className="bg-navy text-white px-4 py-3 flex items-center gap-2">
              <Bot size={18} />
              <div>
                <div className="text-sm font-semibold leading-tight">NHE Assistant</div>
                <div className="text-[11px] text-white/60 leading-tight">Answers from our product catalog</div>
              </div>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-3 space-y-3 bg-steelLight/30">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[85%] text-sm px-3 py-2 leading-relaxed ${
                      m.from === 'user' ? 'bg-navy text-white' : 'bg-white border border-line text-ink'
                    }`}
                  >
                    {m.text}
                    {m.link && (
                      <Link
                        to={m.link.to}
                        onClick={() => setOpen(false)}
                        className="mt-1.5 block text-xs font-medium text-signal hover:underline"
                      >
                        {m.link.label} →
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={send} className="flex items-center gap-2 border-t border-line p-3">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about a brand or product..."
                className="flex-1 border border-line px-3 py-2 text-sm focus:outline-none focus:border-navy transition-colors"
              />
              <button
                type="submit"
                aria-label="Send"
                className="flex items-center justify-center w-9 h-9 bg-navy text-white hover:bg-signal transition-colors shrink-0"
              >
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
