let jobs = JSON.parse(localStorage.getItem("jobs")) || [];

function addJob() {
  let company = document.getElementById("company").value;
  let role = document.getElementById("role").value;
  let status = document.getElementById("status").value;

  if (company === "" || role === "") {
    alert("Please enter all details");
    return;
  }

  let job = { company, role, status };
  jobs.push(job);

  localStorage.setItem("jobs", JSON.stringify(jobs));

  displayJobs();

  // clear inputs
  document.getElementById("company").value = "";
  document.getElementById("role").value = "";
}

function displayJobs() {
  let jobList = document.getElementById("jobList");
  jobList.innerHTML = "";

  jobs.forEach((job, index) => {
    let color = "blue";
    if (job.status === "Interview") color = "orange";
    if (job.status === "Rejected") color = "red";

    jobList.innerHTML += `
      <div class="job">
        <h3>${job.company}</h3>
        <p>${job.role}</p>
        <p class="status" style="color:${color}">${job.status}</p>
        <button onclick="deleteJob(${index})">Delete</button>
      </div>
    `;
  });
}

function deleteJob(index) {
  jobs.splice(index, 1);
  localStorage.setItem("jobs", JSON.stringify(jobs));
  displayJobs();
}

// load data on start
displayJobs();