import { useEffect, useState } from 'react'
import App from '../App.jsx'
import LoadingScreen from './LoadingScreen.jsx'

function Root() {
  const initialPath = window.location.pathname.replace(/\/$/, '')
  const isPrivateRoute = initialPath === '/products' || initialPath === '/api/products'
  const [loaded, setLoaded] = useState(isPrivateRoute)

  useEffect(() => {
    const previousRestoration = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'

    if (!isPrivateRoute) {
      window.history.replaceState({}, '', '/')
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    document.documentElement.scrollTop = 0
    document.body.scrollTop = 0

    return () => {
      window.history.scrollRestoration = previousRestoration
    }
  }, [isPrivateRoute])

  function finishLoading() {
    setLoaded(true)

    window.requestAnimationFrame(() => {
      if (!isPrivateRoute) {
        window.history.replaceState({}, '', '/')
      }
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
      document.documentElement.scrollTop = 0
      document.body.scrollTop = 0

      window.setTimeout(() => {
        if (!isPrivateRoute) {
          window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
        }
      }, 50)
    })
  }

  return (
    <>
      {!loaded && <LoadingScreen onFinish={finishLoading} />}
      <div className={loaded ? 'app-ready' : 'app-loading'}>
        <App />
      </div>
    </>
  )
}

export default Root
