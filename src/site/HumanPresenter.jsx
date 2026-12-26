const POSES = {
  neutral: { leftArm: 'M80 78 L63 103 L57 132', rightArm: 'M120 78 L137 103 L143 132', leftLeg: 'M91 119 L86 153 L82 190', rightLeg: 'M109 119 L114 153 L118 190' },
  explain: { leftArm: 'M80 78 L61 100 L50 83', rightArm: 'M120 78 L143 93 L160 73', leftLeg: 'M91 119 L86 153 L82 190', rightLeg: 'M109 119 L114 153 L118 190' },
  frame: { leftArm: 'M80 78 L55 88 L49 115', rightArm: 'M120 78 L145 88 L151 115', leftLeg: 'M91 119 L86 153 L82 190', rightLeg: 'M109 119 L114 153 L118 190' },
  think: { leftArm: 'M80 78 L64 103 L88 73', rightArm: 'M120 78 L137 103 L143 132', leftLeg: 'M91 119 L86 153 L82 190', rightLeg: 'M109 119 L114 153 L118 190' },
}

function FigurePose({ pose, className = '' }) {
  const shape = POSES[pose]
  return (
    <svg className={`presenter-figure ${className}`} viewBox="0 0 200 210" role="presentation" aria-hidden="true">
      <g className="presenter-construction"><path d="M100 12V198M52 78H148M69 119H131M82 190H118" /><circle cx="100" cy="43" r="19" /><path d="M88 62 Q100 68 112 62" /></g>
      <g className="presenter-body"><path d="M80 70 Q100 62 120 70 L128 116 Q100 128 72 116Z" /><path d={shape.leftArm} /><path d={shape.rightArm} /><path d={shape.leftLeg} /><path d={shape.rightLeg} /><path d="M88 69 Q100 75 112 69" /></g>
      <g className="presenter-joints">{[[80,78],[120,78],[91,119],[109,119],[63,103],[137,103]].map(([x,y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="2.8" />)}</g>
    </svg>
  )
}

export function HumanPresenter({ pose = 'neutral', label = 'Human presenter line drawing' }) {
  return <figure className="human-presenter" aria-label={label}><FigurePose pose={POSES[pose] ? pose : 'neutral'} /><figcaption className="presenter-caption">Gesture study / 01</figcaption></figure>
}

export function PresenterMotionStudy() {
  return (
    <section className="motion-study" id="motion-study" aria-labelledby="motion-study-title">
      <div className="page motion-study-grid">
        <div className="motion-study-copy"><p className="eyebrow"><span className="eyebrow-index">00</span><span>Visual system</span></p><h2 id="motion-study-title">Ideas move better when you can see their shape.</h2><p>A line becomes a person, a gesture becomes an explanation, and the explanation becomes a system. The drawing stays quiet; the work stays central.</p><ol className="gesture-legend"><li><span>01</span> Explain</li><li><span>02</span> Frame</li><li><span>03</span> Think</li></ol></div>
        <div className="motion-study-stage"><div className="presenter-pose presenter-pose--one"><FigurePose pose="explain" /></div><div className="presenter-pose presenter-pose--two"><FigurePose pose="frame" /></div><div className="presenter-pose presenter-pose--three"><FigurePose pose="think" /></div><div className="presenter-stage-axis" aria-hidden="true"><span>gesture</span><span>structure</span><span>clarity</span></div><SeatedCompanionBot /></div>
      </div>
    </section>
  )
}

export function SeatedCompanionBot() {
  return <svg className="companion-bot" viewBox="0 0 120 110" role="presentation" aria-hidden="true" focusable="false"><g className="bot-lines"><path d="M60 10V20M55 10H65" /><rect x="38" y="20" width="44" height="34" rx="12" /><circle cx="51" cy="36" r="2.5" /><circle cx="69" cy="36" r="2.5" /><path d="M52 46Q60 50 68 46M43 57L38 73L49 78M77 57L82 73L71 78" /><path d="M45 56Q60 62 75 56L78 78H42Z" /><path d="M46 78L39 91H57L60 79M74 78L81 91H63L60 79" /><path d="M40 92H57M63 92H80" /></g><circle className="bot-status" cx="60" cy="27" r="1.7" /></svg>
}