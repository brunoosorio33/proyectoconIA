import { useEffect, useState } from 'react'

function LoadingScreen({ onFinish }) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setVisible(false)
      window.setTimeout(onFinish, 450)
    }, 3000)

    return () => window.clearTimeout(timeout)
  }, [onFinish])

  return (
    <div
      className={`loading-screen ${visible ? '' : 'loading-screen-exit'}`}
      role="status"
      aria-label="Cargando ARKO"
    >
      <div className="loading-mark" aria-hidden="true">
        <span>A</span>
      </div>
      <p>ARKO</p>
      <div className="loading-track" aria-hidden="true">
        <span />
      </div>
    </div>
  )
}

export default LoadingScreen
