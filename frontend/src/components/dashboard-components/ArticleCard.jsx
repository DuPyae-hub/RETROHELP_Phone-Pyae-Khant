import { motion } from 'framer-motion'

export default function ArticleCard({ title, excerpt, category }) {
  const MotionDiv = motion.div

  return (
    <MotionDiv
      whileHover={{ y: -4 }}
      className="bg-white/5 border border-offwhite/10 rounded-2xl p-4 h-full"
    >
      <div className="text-xs text-offwhite/70">{category || 'Resource'}</div>
      <div className="text-offwhite font-semibold mt-2 leading-snug">{title}</div>
      <div className="text-offwhite/80 text-sm mt-2 leading-relaxed overflow-hidden" style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical' }}>
        {excerpt}
      </div>
    </MotionDiv>
  )
}

