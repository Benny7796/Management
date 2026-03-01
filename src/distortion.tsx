import './distort.css'

function First(){
    return(<>
    <section className="first">
    <header>
        <h3>Ongoing projects</h3>
        <i className="fa-solid fa-border-all"></i>
    </header>
    <h5>Sales trend</h5>
    <h3>68.5%</h3>
    <h5>Compared to last month</h5>
    <img src="https://upload.wikimedia.org/wikipedia/commons/7/7d/Standing_wave_2.gif" 
        alt="Graph"/>
    <ul className="firstList">
        <li><h5>Finance</h5><h5>%48.900</h5></li>
        <li><h5>Design Reviews</h5><h5>%15.200</h5></li>
        <li><h5>Other</h5><h5>%00.00</h5></li>
    </ul>
    </section>
    </>)
}

function Second(){
  return(
    <>
    <section className="second">
        <header>
            <i></i>
            <h3>File Preview</h3>
        </header>
        <div className="secsBody">
        <h5>Viltrimites Scope.mp4</h5>
        <span className='underLine'><h5>2.5GB Distortion</h5></span>
        <div className='secsFoot'>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBv7kDJ5IpcYQRARgiJ0yHeUXMxy9nz0GZig&s" alt="" />
            <h5>Martia Adams</h5>
        </div>
            </div>
    </section>
    </>)}

function Distortion(){
    return(<>
    <section className="distort">
        <First />
        <Second />
    </section>

    </>)
}
export default Distortion;