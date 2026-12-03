
import './App.css'

function App() {

    return (
        <main>
            <section class="hero">
                <div class="wrap">
                    <div>
                        <h1>Collaborate. Share. Track tasks.</h1>
                        <p>Plan the work, hand it out and see what's done, all in one place your whole team can open.</p>
                        <div class="actions">
                            <a class="btn" href="index.html">Get started</a>
                            <a class="btn ghost" href="#features">See how it works</a>
                        </div>
                    </div>
        
                    <div class="board" aria-hidden="true">
                        <h3>This week</h3>
                        <div class="task done"><i></i>Draft project brief <b>AO</b></div>
                        <div class="task"><i></i>Review designs with the team <b>TM</b></div>
                        <div class="task"><i></i>Share the launch checklist <b>JK</b></div>
                    </div>
                </div>
            </section>
        
            <section class="features" id="features">
                <div class="wrap">
                    <article class="feature">
                        <h2>Collaborate</h2>
                        <p>Work on the same tasks at the same time, with everyone seeing the latest changes.</p>
                    </article>
                    <article class="feature">
                        <h2>Share</h2>
                        <p>Send a project to a teammate or a client with one link. You choose who can edit.</p>
                    </article>
                    <article class="feature">
                        <h2>Track tasks</h2>
                        <p>See what's open, who owns it and what's finished, without asking for updates.</p>
                    </article>
                </div>
            </section>
        
            <section class="cta">
                <div class="wrap">
                    <div class="box">
                        <h2>Ready to get your team on the same page?</h2>
                        <a class="btn" href="index.html">Create your account</a>
                    </div>
                </div>
            </section>
        </main>
    
    )
}

export default App
