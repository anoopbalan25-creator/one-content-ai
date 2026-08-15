import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, Check, Pencil, X } from 'lucide-react'

type WorkspaceProps = {
  onBack: () => void
}

const workspaceSections = [
  'Overview',
  'Audience Ghostwriter',
  'Audience Memory',
  'Evolution',
] as const

type WorkspaceSection = (typeof workspaceSections)[number]
type RecommendationDecision = 'idle' | 'accepted' | 'rejected' | 'updated'

export function Workspace({ onBack }: WorkspaceProps) {
  const [activeSection, setActiveSection] = useState<WorkspaceSection>('Overview')
  const [recommendation, setRecommendation] = useState({
    title: 'Create a practical beginner guide to AI agents.',
    description: 'Growing interest in practical AI workflows makes this the strongest next direction.',
  })
  const [draftRecommendation, setDraftRecommendation] = useState(recommendation)
  const [decision, setDecision] = useState<RecommendationDecision>('idle')
  const [isEditing, setIsEditing] = useState(false)

  const sectionContent: Record<Exclude<WorkspaceSection, 'Overview'>, {
    kicker: string
    title: string
    recommendation: string
    description: string
    cards: Array<{ label: string; value: string; detail: string }>
  }> = {
    'Audience Ghostwriter': {
      kicker: 'AUDIENCE GHOSTWRITER',
      title: 'Write for your audience',
      recommendation: 'Draft a clear, practical opening for beginner builders.',
      description: 'Use the audience signals to shape the hook, structure, and next draft.',
      cards: [
        { label: 'VOICE', value: 'Clear and practical', detail: 'Lead with an approachable explanation.' },
        { label: 'HOOK', value: 'Start with the outcome', detail: 'Show what a beginner can accomplish.' },
        { label: 'STRUCTURE', value: 'Step-by-step', detail: 'Break the workflow into useful actions.' },
        { label: 'NEXT DRAFT', value: 'Tutorial outline', detail: 'Turn the strongest direction into a draft.' },
      ],
    },
    'Audience Memory': {
      kicker: 'AUDIENCE MEMORY',
      title: 'What your audience remembers',
      recommendation: 'Build on the practical lessons that consistently earn engagement.',
      description: 'Memory keeps proven audience preferences available as you plan the next piece.',
      cards: [
        { label: 'TOPIC PATTERN', value: 'Practical AI workflows', detail: 'Actionable topics draw the strongest response.' },
        { label: 'FORMAT', value: 'Beginner tutorials', detail: 'Simple teaching formats outperform the average.' },
        { label: 'AUDIENCE NEED', value: 'A confident first step', detail: 'Readers want clarity before complexity.' },
        { label: 'SAVED SIGNAL', value: 'Concrete examples', detail: 'Examples make new ideas easier to adopt.' },
      ],
    },
    Evolution: {
      kicker: 'EVOLUTION',
      title: 'How your content is evolving',
      recommendation: 'Keep moving from broad interest to focused, useful guidance.',
      description: 'Track the audience patterns that shape stronger content decisions over time.',
      cards: [
        { label: 'EARLY SIGNAL', value: 'AI curiosity', detail: 'Interest is growing across introductory topics.' },
        { label: 'CURRENT FIT', value: 'Practical guidance', detail: 'Useful workflows are the strongest direction.' },
        { label: 'NEXT MOVE', value: 'Hands-on series', detail: 'Expand the winning format with consistent lessons.' },
        { label: 'MOMENTUM', value: '2.4× engagement', detail: 'Beginner tutorials continue to outperform.' },
      ],
    },
  }

  const content = activeSection === 'Overview' ? null : sectionContent[activeSection]

  const startEditing = () => {
    setDraftRecommendation(recommendation)
    setIsEditing(true)
  }

  const saveRecommendation = () => {
    const title = draftRecommendation.title.trim()
    const description = draftRecommendation.description.trim()

    if (!title || !description) return

    setRecommendation({ title, description })
    setIsEditing(false)
    setDecision('updated')
  }

  const cancelEditing = () => {
    setDraftRecommendation(recommendation)
    setIsEditing(false)
  }

  return (
    <motion.main
      className="workspace"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      <aside>
        <button
          className="brand-button workspace-brand-button"
          onClick={onBack}
          aria-label="ONE CONTENT home"
        >
          <img
            src="/one-content-logo.png"
            alt="ONE CONTENT"
            className="workspace-logo"
          />
        </button>

        <span className="workspace-label">WORKSPACE</span>

        {workspaceSections.map((section) => (
          <button
            className={activeSection === section ? 'active' : ''}
            key={section}
            onClick={() => setActiveSection(section)}
          >
            {section}
          </button>
        ))}

        <button className="back" onClick={onBack}>
          <ArrowLeft size={16} />
          Back to Landing
        </button>
      </aside>

      <div className="workspace-main">
        <div className="work-head">
          <div>
            <p className="kicker">{content?.kicker ?? 'OVERVIEW'}</p>
            <h1>{content?.title ?? 'Builder audience'}</h1>
          </div>

          <span className="live">
            <i />
            Intelligence active
          </span>
        </div>

        {activeSection === 'Overview' ? <>
          <motion.section
            className="workspace-recommend"
            layout
            animate={{ opacity: decision === 'rejected' ? 0.82 : 1 }}
            transition={{ duration: 0.2 }}
          >
            <span>RECOMMENDATION</span>

            {isEditing ? <>
              <label htmlFor="recommendation-title" style={{ display: 'block', margin: '18px 0 7px', color: '#d69afb', fontSize: '10px', letterSpacing: '.1em' }}>
                Recommendation title
              </label>
              <input
                id="recommendation-title"
                value={draftRecommendation.title}
                onChange={(event) => setDraftRecommendation({ ...draftRecommendation, title: event.target.value })}
                aria-label="Recommendation title"
                style={{ width: '100%', border: '1px solid #ffffff24', borderRadius: 8, background: '#0c0921', color: '#f7f4ff', padding: '11px 12px', font: 'inherit' }}
              />
              <label htmlFor="recommendation-description" style={{ display: 'block', margin: '14px 0 7px', color: '#d69afb', fontSize: '10px', letterSpacing: '.1em' }}>
                Recommendation description
              </label>
              <textarea
                id="recommendation-description"
                value={draftRecommendation.description}
                onChange={(event) => setDraftRecommendation({ ...draftRecommendation, description: event.target.value })}
                aria-label="Recommendation description"
                rows={3}
                style={{ width: '100%', resize: 'vertical', border: '1px solid #ffffff24', borderRadius: 8, background: '#0c0921', color: '#f7f4ff', padding: '11px 12px', font: 'inherit' }}
              />
            </> : <>
              <h2>{recommendation.title}</h2>
              <p>{recommendation.description}</p>
            </>}

            <AnimatePresence mode="wait">
              {decision !== 'idle' && !isEditing && (
                <motion.p
                  key={decision}
                  role="status"
                  aria-live="polite"
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2 }}
                  style={{ color: decision === 'rejected' ? '#ffaf85' : '#aef2bf', fontWeight: 700 }}
                >
                  {decision === 'accepted' && 'Direction accepted'}
                  {decision === 'rejected' && 'Direction rejected'}
                  {decision === 'updated' && 'Recommendation saved'}
                </motion.p>
              )}
            </AnimatePresence>

            <div>
              {isEditing ? <>
                <button className="primary" type="button" onClick={saveRecommendation}>
                  <Check size={16} />
                  Save
                </button>
                <button className="secondary" type="button" onClick={cancelEditing}>
                  <X size={16} />
                  Cancel
                </button>
              </> : <>
                <button
                  className="primary"
                  type="button"
                  onClick={() => setDecision('accepted')}
                  aria-pressed={decision === 'accepted'}
                >
                  <Check size={16} />
                  {decision === 'accepted' ? 'Direction Accepted' : 'Accept Direction'}
                </button>

                <button
                  className="secondary"
                  type="button"
                  onClick={() => setDecision('rejected')}
                  aria-pressed={decision === 'rejected'}
                >
                  <X size={16} />
                  {decision === 'rejected' ? 'Direction Rejected' : 'Reject'}
                </button>

                <button className="secondary" type="button" onClick={startEditing}>
                  <Pencil size={15} />
                  Edit
                </button>
              </>}
            </div>
          </motion.section>

          <div className="dashboard-grid">
          <article>
            <small>AUDIENCE EVIDENCE</small>
            <strong>27 audience requests</strong>
            <p>
              Requests increasingly focus on practical agent workflows.
            </p>
          </article>

          <article>
            <small>HISTORICAL PERFORMANCE</small>
            <strong>2.4× engagement</strong>
            <p>
              Beginner tutorials outperform the channel average.
            </p>
          </article>

          <article>
            <small>BEST-FIT SEGMENT</small>
            <strong>Beginner builders</strong>
            <p>
              Clear, practical explanations resonate most.
            </p>
          </article>

          <article>
            <small>TITLE OPTIONS</small>
            <strong>
              AI agents: a practical beginner’s guide
            </strong>
            <p>
              CONTENT HOOK · Stop guessing where to start with agents.
            </p>
          </article>
          </div>
        </> : <>
          <section className="workspace-recommend">
            <span>WORKSPACE FOCUS</span>
            <h2>{content!.recommendation}</h2>
            <p>{content!.description}</p>
          </section>

          <div className="dashboard-grid">
            {content!.cards.map((card) => (
              <article key={card.label}>
                <small>{card.label}</small>
                <strong>{card.value}</strong>
                <p>{card.detail}</p>
              </article>
            ))}
          </div>
        </>}
      </div>
    </motion.main>
  )
}
