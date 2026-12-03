import { logoutUser , onAuthReady} from '/src/authentication.js';



let currentUser = null;

class SiteNavbar extends HTMLElement {
    constructor() {
        super();
        this.renderNavbar();
        this.renderAuthControls(); 
    }

    renderNavbar() {
        this.innerHTML = `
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
        `;
    }
    renderAuthControls() {
        const authControls = this.querySelector('#authControls'); // Find #authControls inside this navbar
        const ownerName = this.querySelector('.owner-name');

        // Invisible placeholder prevents layout shifting while Firebase checks login status
        authControls.innerHTML = `<div class="btn btn-outline-dark" style="visibility: hidden; min-width: 80px;">Log out</div>`;

        // Pass a callback that runs when Firebase reports the login status
        onAuthReady(function(user) { // Receives the user object (or null)

            if (user) { // User is logged in
                authControls.innerHTML = `<button class="btn btn-outline-light" id="signOutBtn" type="button" style="min-width: 80px;">Log out</button>`;
                ownerName.textContent = user.displayName || user.email;
                const signOutBtn = authControls.querySelector('#signOutBtn');
                signOutBtn.addEventListener('click', logoutUser); // Callback: runs when Log out is clicked

            } else { // User is NOT logged in, and gets redirected to login page if user clicks the login button

                ownerName.textContent = '';
                currentUser = null;
                authControls.innerHTML = `<a class="btn btn-outline-light" id="loginBtn" href="/login.html" style="min-width: 80px;">Log in</a>`;
            }
        });
    }

}

customElements.define('site-navbar', SiteNavbar);