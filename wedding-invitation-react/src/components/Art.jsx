import { floraSvg, panelSvg } from '../art'

export const Flora = ({ flip }) => (
  <svg className={flip ? 'flora flip' : 'flora'} viewBox="0 0 400 150" aria-hidden="true" dangerouslySetInnerHTML={{ __html: floraSvg }} />
)
export const Panel = () => (
  <svg viewBox="0 0 240 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true" dangerouslySetInnerHTML={{ __html: panelSvg }} />
)
