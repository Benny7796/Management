import { useState } from 'react'
import './App.css'
import NavPan from './components/NavPan'
import ProjFiles from './components/ProjFiles'
import Distortion from './distortion'
import TeamPanel from './TeamPanel'
import Header from './components/Header'





function App() {
const [activeTimeframe, setActiveTimeframe] = useState('Day');

//timeline ruler
const timelineStart = 0;
const timelineEnd = 8;
const duration = timelineEnd - timelineStart;

//task 1: Design
const startVal1 = 1;
const endVal1 = 3;
const taskDuration1 = endVal1 - startVal1;
const taskDurationPercentage1 = (taskDuration1 / duration) * 100;
const taskStartPercentage1 = ((startVal1 / duration) * 100) + 4;

//task 2: Mobile Apps
const startVal2 = 2;
const endVal2 = 6;
const taskDuration2 = endVal2 - startVal2;
const taskDurationPercentage2 = (taskDuration2 / duration) * 100;
const taskStartPercentage2 = ((startVal2 / duration) * 100) + 4;

//task 3: Photography
const startVal3 = 3;
const endVal3 = 7;
const taskDuration3 = endVal3 - startVal3;
const taskDurationPercentage3 = (taskDuration3 / duration) * 100;
const taskStartPercentage3 = ((startVal3 / duration) * 100) + 4;

//task 4: Wireframes
const startVal4 = 4;
const endVal4 = 6;
const taskDuration4 = endVal4 - startVal4;
const taskDurationPercentage4 = (taskDuration4 / duration) * 100;
const taskStartPercentage4 = ((startVal4 / duration) * 100) + 4;

//task 5: Team Management
const startVal5 = 5;
const endVal5 = 7;
const taskDuration5 = endVal5 - startVal5;
const taskDurationPercentage5 = (taskDuration5 / duration) * 100;
const taskStartPercentage5 = ((startVal5 / duration) * 100) + 4;


  return (
    <> 
    <main className="mainBody">
    <NavPan/>
    <div className="bdy">
      <Header/>
      <section className="upperBody">
    <section className="topSec">

    <h1>Management</h1>
    <div className="secLine">
      <u>
        <h3>{new Date().toISOString().split("T")[0]}</h3>
            <div className="timeFrame">
              <ul>
                <li className={activeTimeframe === 'Day' ? 'active' : ''} onClick={() => setActiveTimeframe('Day')}>Day</li>
                <li className={activeTimeframe === 'Week' ? 'active' : ''} onClick={() => setActiveTimeframe('Week')}>Week</li>
                <li className={activeTimeframe === 'Month' ? 'active' : ''} onClick={() => setActiveTimeframe('Month')}>Month</li>
                <li className={activeTimeframe === 'Year' ? 'active' : ''} onClick={() => setActiveTimeframe('Year')}>Year</li>
              </ul>
            </div>
      </u>
    </div>

    <section className="GranttChart">
      <div className="entities">
        <ul className='granttList'>
          <li>Design</li>
          <li>Mobile Apps</li>
          <li>Photography</li>
          <li>Wireframes</li>
          <li>Team Management</li>
          <li></li>
        </ul>
      </div>

      <div className="timeScale">
        <ul className='granttList'>
          <li className='blackBlox'><div style={{left: `${taskStartPercentage1}%`, width: `${taskDurationPercentage1}%`}}></div></li>
          <li className='blackBlox'><div style={{left: `${taskStartPercentage2}%`, width: `${taskDurationPercentage2}%`}}></div></li>
          <li className='blackBlox'><div style={{left: `${taskStartPercentage3}%`, width: `${taskDurationPercentage3}%`}}></div></li>
          <li className='blackBlox'><div style={{left: `${taskStartPercentage4}%`, width: `${taskDurationPercentage4}%`}}></div></li>
          <li className='blackBlox'><div style={{left: `${taskStartPercentage5}%`, width: `${taskDurationPercentage5}%`}}></div></li>
          <li>
            <div className='Scales'>
              <h4>1PM</h4>
              <h4>2PM</h4>
              <h4>3PM</h4>
              <h4>4PM</h4>
              <h4>5PM</h4>
              <h4>6PM</h4>
              <h4>7PM</h4>
              <h4>8PM</h4>
            </div>
          </li>
        </ul>
      </div>
    </section>

    </section>
    <Distortion/>
      </section>

    <section className="lowerBody">
    <ProjFiles/>
    <TeamPanel/>
    </section>
    </div>
    </main>
    </>
      
  )
}


export default App ;