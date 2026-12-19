import katex from "katex"
import "katex/dist/katex.min.css"

export function Tex({ tex, block = false }: { tex: string; block?: boolean }) {
  const html = katex.renderToString(tex, { displayMode: block, trust: false })
  return <span dangerouslySetInnerHTML={{ __html: html }} />
}
