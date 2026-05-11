let correctUsername = "student";

function clearFields() {
    document.getElementById("username").value = "";
    document.getElementById("password").value = "";
}

function displaySubjects() {

    let container = document.getElementById("subjectsContainer");

    container.innerHTML = "";

    for(let i = 0; i < subjects.length; i++) {

        let progressValue = (i + 1) * 10;

        container.innerHTML += `
            <div class="col-md-4 mb-4">
                <div class="card subject-card shadow-sm">
                    <div class="card-body">
                        <h5>${subjects[i]}</h5>
                        <p>School Year: 2025-2026</p>

                        <div class="progress">
                            <div class="progress-bar bg-success"
                                 style="width:${progressValue}%">
                            </div>
                        </div>

                        <p class="mt-2">Progress: ${progressValue}%</p>

                        <button class="btn btn-success btn-sm"
                        onclick="openNotebook('${subjects[i]}')">
                        Open Notebook
                        </button>
                    </div>
                </div>
            </div>
        `;
    }
}


function openNotebook(subjectName) {
    window.alert("Opening " + subjectName + " notebook.");
}


function logout() {

    document.getElementById("dashboardSection").classList.add("d-none");

    document.getElementById("loginSection").classList.remove("d-none");

    clearFields();

    window.alert("You have logged out.");
}