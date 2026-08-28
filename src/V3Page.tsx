import { useLayoutEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import App from "./App"
import { V2HorizontalHero } from "./V2Page"

function V3HeroPortal({ root }: { root: HTMLDivElement | null }) {
  const [target, setTarget] = useState<HTMLElement | null>(null)

  useLayoutEffect(() => {
    if (!root) return
    let mount: HTMLDivElement | null = null

    const sync = () => {
      const collection = root.querySelector("#collection")
      const homeMain = collection?.closest("main")
      if (!homeMain) {
        mount?.remove()
        mount = null
        setTarget(null)
        return
      }
      if (mount?.parentElement === homeMain) return
      mount?.remove()
      mount = document.createElement("div")
      mount.dataset.v3Hero = "true"
      homeMain.prepend(mount)
      setTarget(mount)
    }

    sync()
    const observer = new MutationObserver(sync)
    observer.observe(root, { childList: true, subtree: true })
    return () => {
      observer.disconnect()
      mount?.remove()
    }
  }, [root])

  return target
    ? createPortal(<V2HorizontalHero textPanel={false} localImages />, target)
    : null
}

export default function V3Page() {
  const rootRef = useRef<HTMLDivElement>(null)
  const [root, setRoot] = useState<HTMLDivElement | null>(null)

  useLayoutEffect(() => setRoot(rootRef.current), [])

  return (
    <div ref={rootRef}>
      <App />
      <V3HeroPortal root={root} />
    </div>
  )
}
