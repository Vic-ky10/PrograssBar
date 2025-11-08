import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './App'
import Weather from './components/Conditional-rendering.jsx/Weather'
import Apps from './components/Conditional-rendering.jsx/UserStatus'
import Day from './components/Day'
import Stylecard from './components/Stylecard'
import Appss from './components/Button'
import State from './State/State'
import Movie from './State/State-Object'
import States from './State/States'
import Intial from './State/Ex-1'
import RandomNumber from './State/RandomNumber'
import Example from './State/Example'
import Todo from './State/Todo'
import Profile from './Profile'
import Timer from './State/UseState'
import Practise from './UseEffect/Practise'
import BasicEffects from './UseEffect/BasicEffects'
import CounterEffect from './UseEffect/CounterEffect'
import FetchDataEffects from './UseEffect/FetchDataEffects'
import ProgressBar from './ProgressBar'
import Lifting from './Day-11/Lifting-State'








createRoot(document.getElementById('root')).render(
  <StrictMode>


{/* <RandomNumber /> */}
{/* <Example /> */}

{/* <Todo /> */}

{/* <Profile /> */}
{/* <Timer /> */}
{/* < Practise /> */}
{/* < BasicEffects />
<CounterEffect />
<FetchDataEffects /> */}

< ProgressBar />
{/* < Lifting /> */}
  </StrictMode>,
)
