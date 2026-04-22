import { useState } from 'react'
import Landing from './views/Landing'
import JournalApp from './views/JournalApp'

export default function App() {
  const [view, setView] = useState('landing')

  if (view === 'app') return <JournalApp onBack={() => setView('landing')} />
  return <Landing onLaunch={() => setView('app')} />
}
