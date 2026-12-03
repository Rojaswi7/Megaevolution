// Video Editing Studio visual: raw footage → a human editor → the finished post.
// Stock stills and a stock portrait stand in until real clips and a real editor photo are supplied.
import { Arrow, Icon } from '../Icon'

export default function EditorFlow() {
  return (
    <ol className="hm-flow" aria-label="How it works: your raw footage goes to a human editor, who sends back a finished post">
      <li className="hm-flow__step">
        <div className="hm-flow__clip hm-flow__clip--raw">
          <img src="/sample/c13.jpg" alt="" loading="lazy" decoding="async" />
          <span className="hm-flow__rec"><i />REC 01:12</span>
        </div>
        <p><b>Your raw footage</b></p>
      </li>
      <li className="hm-flow__arrow" aria-hidden="true"><Arrow size={18} /></li>
      <li className="hm-flow__step">
        <div className="hm-flow__desk">
          {/* TODO: real photo of one of our editors */}
          <img className="hm-flow__face" src="/sample/p4.jpg" alt="" loading="lazy" decoding="async" />
          <span className="hm-flow__role"><Icon name="user" size={13} />Your editor</span>
          <div className="hm-flow__timeline" aria-hidden="true">
            <span><i /><i /><i /><i /></span>
            <span><i /><i /></span>
            <em />
          </div>
        </div>
        <p><b>A human editor</b></p>
      </li>
      <li className="hm-flow__arrow" aria-hidden="true"><Arrow size={18} /></li>
      <li className="hm-flow__step">
        <div className="hm-flow__clip">
          <img src="/sample/c13.jpg" alt="" loading="lazy" decoding="async" />
          <span className="hm-flow__hook">Wait for the last one</span>
          <span className="hm-flow__cap">three picks I would buy again</span>
        </div>
        <p><b>Ready to post</b></p>
      </li>
    </ol>
  )
}
