import{o as e,q as l}from"./app-BBIkrMWq.js";class s extends HTMLElement{constructor(){super(),this.renderNavbar(),this.renderAuthControls()}renderNavbar(){this.innerHTML=`
            <nav class="navbar navbar-expand-lg fixed-top" style="background-color: #fd7e14;" data-bs-theme="dark">
                <div class="container-fluid">
                    <a class="navbar-brand" href="/challenge.html">
                        <img alt="Image" src="/images/challengeIcon.png" width=50px>
                        ChallengeAssistance
                    </a>
                    
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent"
                        aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>

                    <div class="collapse navbar-collapse" id="navbarSupportedContent">
                        <div class="d-flex align-items-center gap-2">
                            <span class="navbar-text text-white">Account: <span class="owner-name fw-bold"></span></span>
                            <div id="authControls" class="auth-controls d-flex align-items-center gap-2 my-2 my-lg-0"></div>
                        </div>

                        <div class="navbar-nav ms-auto d-flex align-items-center gap-3">
                            <a class="btn btn-outline-light" href="/makeChallenge.html">Add Challenge</a>
                            <a class="btn btn-outline-light" href="/profile.html">Profile</a>
                        </div>
                    </div>
                </div>
            </nav>
        `}renderAuthControls(){const t=this.querySelector("#authControls"),a=this.querySelector(".owner-name");t.innerHTML='<div class="btn btn-outline-dark" style="visibility: hidden; min-width: 80px;">Log out</div>',e(function(n){n?(t.innerHTML='<button class="btn btn-outline-light" id="signOutBtn" type="button" style="min-width: 80px;">Log out</button>',a.textContent=n.displayName||n.email,t.querySelector("#signOutBtn").addEventListener("click",l)):(a.textContent="",t.innerHTML='<a class="btn btn-outline-light" id="loginBtn" href="/login.html" style="min-width: 80px;">Log in</a>')})}}customElements.define("site-navbar",s);
