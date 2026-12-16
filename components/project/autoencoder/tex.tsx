import katex from "katex"
import "katex/dist/katex.min.css"

/** Renders a TeX formula to HTML on the server, so the browser loads no maths script. */
export function Tex({ tex, block = false }: { tex: string; block?: boolean }) {
  const html = katex.renderToString(tex, { displayMode: block, throwOnError: true })
  return <span dangerouslySetInnerHTML={{ __html: html }} />
}
