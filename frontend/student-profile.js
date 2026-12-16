
(function () {
    "use strict";

    function initializeProfile() {
        const profile = document.querySelector(".profile");

        if (!profile || document.getElementById("studentProfileModal")) {
            return;
        }

        const savedName = localStorage.getItem("sortifyStudentName") || "Student";

        const style = document.createElement("style");

        style.textContent = `
            .profile {
                cursor: pointer;
                transition: .2s ease;
            }

            .profile:hover {
                transform: translateY(-2px);
                opacity: .85;
            }

            #studentProfileModal {
                position: fixed;
                inset: 0;
                z-index: 99999;
                display: none;
                align-items: center;
                justify-content: center;
                padding: 20px;
                background: rgba(3, 7, 20, .78);
                backdrop-filter: blur(7px);
            }

            #studentProfileModal.show {
                display: flex;
            }

            .student-modal-card {
                width: 100%;
                max-width: 440px;
                padding: 27px;
                border: 1px solid rgba(139,125,255,.3);
                border-radius: 22px;
                background: #151f35;
                color: #f4f5ff;
                box-shadow: 0 20px 60px rgba(0,0,0,.4);
                animation: profilePop .25s ease;
            }

            @keyframes profilePop {
                from {
                    opacity: 0;
                    transform: translateY(15px) scale(.97);
                }
                to {
                    opacity: 1;
                    transform: translateY(0) scale(1);
                }
            }

            .student-modal-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 22px;
            }

            .student-modal-header h2 {
                margin: 0;
                font-size: 21px;
            }

            #closeStudentProfile {
                width: 35px;
                height: 35px;
                border: 0;
                border-radius: 9px;
                background: #273653;
                color: white;
                font-size: 21px;
                cursor: pointer;
            }

            .student-profile-avatar {
                width: 85px;
                height: 85px;
                margin: 0 auto 13px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 50%;
                background: linear-gradient(135deg,#9b8cff,#6250db);
                color: white;
                font-size: 35px;
                font-weight: 800;
                box-shadow: 0 8px 25px rgba(121,103,255,.3);
            }

            .student-profile-info {
                text-align: center;
                margin-bottom: 23px;
            }

            .student-profile-info h3 {
                margin: 0 0 5px;
                font-size: 21px;
            }

            .student-profile-info p {
                margin: 0;
                color: #aab5d0;
                font-size: 13px;
            }

            .student-profile-form label {
                display: block;
                margin-bottom: 8px;
                color: #b9c3dc;
                font-size: 13px;
                font-weight: 600;
            }

            .student-profile-form input {
                width: 100%;
                padding: 12px;
                margin-bottom: 17px;
                border: 1px solid #354263;
                border-radius: 9px;
                outline: none;
                background: #1b2943;
                color: white;
                font-size: 14px;
            }

            .student-profile-stats {
                display: grid;
                grid-template-columns: repeat(3,1fr);
                gap: 9px;
                margin: 18px 0;
            }

            .student-profile-stat {
                padding: 13px 7px;
                border-radius: 11px;
                background: #1c2943;
                text-align: center;
            }

            .student-profile-stat strong {
                display: block;
                font-size: 19px;
                color: #a99aff;
                margin-bottom: 5px;
            }

            .student-profile-stat span {
                color: #aab5d0;
                font-size: 10px;
            }

            #saveStudentProfile {
                width: 100%;
                padding: 12px;
                border: 0;
                border-radius: 10px;
                background: linear-gradient(135deg,#7967ff,#6250db);
                color: white;
                font-weight: 700;
                cursor: pointer;
            }

            #profileSaveMessage {
                min-height: 17px;
                margin: 10px 0 0;
                text-align: center;
                color: #65dca5;
                font-size: 12px;
            }

            @media(max-width:480px) {
                .student-modal-card {
                    padding: 20px;
                }
            }
        `;

        document.head.appendChild(style);

        const modal = document.createElement("div");
        modal.id = "studentProfileModal";

        modal.innerHTML = `
            <div class="student-modal-card">

                <div class="student-modal-header">
                    <h2>My Student Profile</h2>
                    <button id="closeStudentProfile" aria-label="Close">×</button>
                </div>

                <div class="student-profile-info">
                    <div class="student-profile-avatar" id="profileAvatar">
                        S
                    </div>
                    <h3 id="profileDisplayName"></h3>
                    <p>Algorithm Explorer</p>
                </div>

                <div class="student-profile-form">
                    <label for="profileNameInput">Student Name</label>
                    <input
                        type="text"
                        id="profileNameInput"
                        maxlength="30"
                        placeholder="Enter your name"
                    >
                </div>

                <div class="student-profile-stats">
                    <div class="student-profile-stat">
                        <strong id="profileAlgorithms">5</strong>
                        <span>Algorithms</span>
                    </div>

                    <div class="student-profile-stat">
                        <strong id="profileComparisons">0</strong>
                        <span>Comparisons</span>
                    </div>

                    <div class="student-profile-stat">
                        <strong id="profileSwaps">0</strong>
                        <span>Swaps</span>
                    </div>
                </div>

                <button id="saveStudentProfile">
                    Save Profile
                </button>

                <p id="profileSaveMessage"></p>

            </div>
        `;

        document.body.appendChild(modal);

        const nameInput = document.getElementById("profileNameInput");
        const displayName = document.getElementById("profileDisplayName");
        const avatar = document.getElementById("profileAvatar");

        function updateProfile() {
            const name = localStorage.getItem("sortifyStudentName") || "Student";

            displayName.textContent = name;
            avatar.textContent = name.charAt(0).toUpperCase();
            nameInput.value = name;

            const comparisons =
                document.getElementById("comparisonCount");

            const swaps =
                document.getElementById("swapCount");

            document.getElementById("profileComparisons").textContent =
                comparisons ? comparisons.textContent : "0";

            document.getElementById("profileSwaps").textContent =
                swaps ? swaps.textContent : "0";

            const sidebarName = profile.querySelector("h4");

            if (sidebarName) {
                sidebarName.textContent = name;
            }

            const sidebarAvatar = profile.querySelector(".avatar");

            if (sidebarAvatar) {
                sidebarAvatar.textContent = name.charAt(0).toUpperCase();
            }
        }

        function openProfile() {
            updateProfile();
            modal.classList.add("show");
        }

        function closeProfile() {
            modal.classList.remove("show");
        }

        profile.addEventListener("click", openProfile);

        profile.setAttribute("role", "button");
        profile.setAttribute("tabindex", "0");
        profile.setAttribute("aria-label", "Open student profile");

        profile.addEventListener("keydown", function (event) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openProfile();
            }
        });

        document.getElementById("closeStudentProfile")
            .addEventListener("click", closeProfile);

        modal.addEventListener("click", function (event) {
            if (event.target === modal) {
                closeProfile();
            }
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") {
                closeProfile();
            }
        });

        nameInput.addEventListener("input", function () {
            const name = nameInput.value.trim() || "Student";

            displayName.textContent = name;
            avatar.textContent = name.charAt(0).toUpperCase();
        });

        document.getElementById("saveStudentProfile")
            .addEventListener("click", function () {
                const name = nameInput.value.trim();

                if (!name) {
                    document.getElementById("profileSaveMessage")
                        .textContent = "Please enter your name.";
                    return;
                }

                localStorage.setItem("sortifyStudentName", name);

                updateProfile();

                document.getElementById("profileSaveMessage")
                    .textContent = "✓ Profile saved successfully!";
            });

        updateProfile();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initializeProfile);
    } else {
        initializeProfile();
    }
})();
