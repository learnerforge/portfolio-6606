const POSES = {
  neutral: {
    leftArm: [[91, 104], [70, 142], [67, 183]],
    rightArm: [[149, 104], [170, 142], [173, 183]],
    leftLeg: [[105, 190], [99, 244], [91, 291]],
    rightLeg: [[135, 190], [141, 244], [149, 291]],
    leftHand: 'M67 183l-7 9m7-9-1 11m1-11 5 9',
    rightHand: 'M173 183l7 9m-7-9 1 11m-1-11-5 9',
  },
  explain: {
    leftArm: [[91, 104], [67, 136], [51, 116]],
    rightArm: [[149, 104], [178, 130], [199, 105]],
    leftLeg: [[105, 190], [99, 244], [91, 291]],
    rightLeg: [[135, 190], [141, 244], [149, 291]],
    leftHand: 'M51 116l-10-3m10 3-5-9m5 9 2-10',
    rightHand: 'M199 105l8-8m-8 8 10 1m-10-1 1-9',
  },
  frame: {
    leftArm: [[91, 104], [58, 125], [48, 164]],
    rightArm: [[149, 104], [182, 125], [192, 164]],
    leftLeg: [[105, 190], [99, 244], [91, 291]],
    rightLeg: [[135, 190], [141, 244], [149, 291]],
    leftHand: 'M48 164l-7 7m7-7 1 10m-1-10 7 7',
    rightHand: 'M192 164l7 7m-7-7-1 10m1-10-7 7',
  },
  think: {
    leftArm: [[91, 104], [72, 144], [91, 81]],
    rightArm: [[149, 104], [170, 142], [173, 183]],
    leftLeg: [[105, 190], [99, 244], [91, 291]],
    rightLeg: [[135, 190], [141, 244], [149, 291]],
    leftHand: 'M91 81l-8-7m8 7 1-11m-1 11 8-6',
    rightHand: 'M173 183l7 9m-7-9 1 11m-1-11-5 9',
  },
}

const pointPath = (points) => points.map(([x, y], index) => `${index ? 'L' : 'M'} ${x} ${y}`).join(' ')

function FigurePose({ pose = 'neutral', className = '' }) {
  const shape = POSES[pose] ?? POSES.neutral
  const joints = [...shape.leftArm, ...shape.rightArm, ...shape.leftLeg, ...shape.rightLeg]
  return (
    <svg className={`presenter-figure ${className}`} viewBox="0 0 240 320" role="presentation" aria-hidden="true" focusable="false">
      <g className="presenter-construction">
        <path d="M120 18V304M38 104H202M68 190H172M82 292H158" />
        <ellipse cx="120" cy="61" rx="24" ry="29" />
        <path d="M109 89V101M131 89V101M91 104Q120 94 149 104M105 190H135" />
      </g>
      <g className="presenter-body">
        <path className="presenter-head" d="M98 55Q98 31 120 31Q142 31 142 55L139 72Q135 91 120 94Q105 91 101 72Z" />
        <path className="presenter-neck" d="M110 91V105M130 91V105" />
        <path className="presenter-torso" d="M91 105Q120 95 149 105L158 177Q160 188 147 192Q120 201 93 192Q80 188 82 177Z" />
        <path d="M91 112Q120 126 149 112" />
        <path d={pointPath(shape.leftArm)} />
        <path d={pointPath(shape.rightArm)} />
        <path d={pointPath(shape.leftLeg)} />
        <path d={pointPath(shape.rightLeg)} />
        <path d={shape.leftHand} />
        <path d={shape.rightHand} />
        <path d="M91 291l-8 9h22l-14-9M149 291l-4 9h22l-18-9" />
      </g>
      <g className="presenter-joints">
        {[[120, 104], [120, 190], ...joints].map(([x, y], index) => <circle key={index} cx={x} cy={y} r="3.1" />)}
      </g>
      <g className="presenter-face"><path d="M111 61h2m14 0h2M115 76q5 4 10 0" /></g>
    </svg>
  )
}

export function HumanPresenter({ pose = 'neutral', label = 'Human presenter line drawing' }) {
  return (
    <figure className="human-presenter" aria-label={label}>
      <FigurePose pose={pose} />
      <figcaption className="presenter-caption">Gesture study / {pose}</figcaption>
    </figure>
  )
}


function NetworkPose() {
  return (
    <svg className="presenter-figure network-pose-art" viewBox="0 0 240 320" role="presentation" aria-hidden="true" focusable="false">
      <g className="network-pose-lines">
        <path d="M120 61 83 111 58 166 91 238 120 278 151 238 182 166 157 111Z" />
        <path d="M83 111 157 111M58 166H182M91 238H151M83 111 182 166M157 111 58 166M91 238 182 166M151 238 58 166M120 61V278M83 111 151 238M157 111 91 238" />
      </g>
      <g className="network-pose-nodes">
        {[[120,61],[83,111],[157,111],[58,166],[182,166],[91,238],[151,238],[120,278]].map(([x,y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="5" />)}
      </g>
    </svg>
  )
}

export function PresenterMotionStudy() {
  return (
    <section className="motion-study" id="motion-study" aria-labelledby="motion-study-title">
      <div className="page motion-study-grid">
        <div className="motion-study-copy">
          <p className="eyebrow"><span className="eyebrow-index">00</span><span>Visual system</span></p>
          <h2 id="motion-study-title">Ideas move better when you can see their shape.</h2>
          <p>A line becomes a person, a gesture becomes an explanation, and the explanation becomes a system. The drawing stays quiet; the work stays central.</p>
          <ol className="gesture-legend" aria-label="Presenter gesture sequence">
            <li><span>01</span> Explain</li><li><span>02</span> Frame</li><li><span>03</span> Think</li>
          </ol>
        </div>
        <div className="motion-study-stage" aria-label="Scroll through three presenter gestures">
          <div className="presenter-pose presenter-pose--one"><FigurePose pose="explain" /></div>
          <div className="presenter-pose presenter-pose--two"><FigurePose pose="frame" /></div>
          <div className="presenter-pose presenter-pose--three"><FigurePose pose="think" /></div>
          <div className="presenter-pose presenter-pose--four"><NetworkPose /></div>
          <div className="presenter-stage-axis" aria-hidden="true"><span>gesture</span><span>structure</span><span>network</span></div>
          <SeatedCompanionBot />
        </div>
      </div>
    </section>
  )
}

export function SeatedCompanionBot() {
  return (
    <svg className="companion-bot" viewBox="0 0 140 150" role="presentation" aria-hidden="true" focusable="false">
      <g className="bot-lines">
        <path d="M70 10v12m-6-6h12" />
        <rect x="45" y="24" width="50" height="42" rx="13" />
        <path d="M57 44h1m24 0h1M60 55q10 6 20 0" />
        <path d="M51 68q19 10 38 0l5 36H46Z" />
        <path d="M49 77 31 93l9 13 12-7M91 77l18 16-9 13-12-7" />
        <path d="M52 103 44 126h24l2-22M88 103l8 23H72l-2-22" />
        <path d="M40 127h30m0 0h30" />
        <path d="M50 68 39 79m51-11 11 11" />
      </g>
      <circle className="bot-status" cx="70" cy="31" r="2" />
    </svg>
  )
}
