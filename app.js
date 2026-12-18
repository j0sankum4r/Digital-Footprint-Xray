(function () {
  const form = document.getElementById("page-form");
  const consent = document.getElementById("consent");
  const checkButton = document.getElementById("check-button");
  const resultPanel = document.getElementById("result-panel");
  const storageKey = "facebook-monetization-submissions";
  const demoStorageKey = "facebook-monetization-demo-submissions";
  const growthStorageKey = "facebook-organic-growth-checklist";
  const demoForm = document.getElementById("demo-form");
  const demoCount = document.getElementById("demo-count");
  const demoLoginButton = document.getElementById("demo-login-open");
  const demoLoginStatus = document.getElementById("demo-login-status");

  demoLoginButton.addEventListener("click", function () {
    const active = demoLoginButton.getAttribute("aria-pressed") === "true";
    demoLoginButton.setAttribute("aria-pressed", active ? "false" : "true");
    demoLoginButton.innerHTML = active ? "Demo Login <b>↗</b>" : "Demo Active <b>✓</b>";
    demoLoginStatus.textContent = active ? "No account required" : "Demo session active";
  });

  consent.addEventListener("change", function () {
    checkButton.disabled = !consent.checked;
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const pageName = document.getElementById("page-name").value.trim();
    const followers = Number(document.getElementById("followers").value);
    const country = document.getElementById("country").value;

    if (!pageName || !Number.isFinite(followers) || followers < 0 || !country) {
      return;
    }

    const milestoneReached = followers >= 3000;
    const resultTitle = milestoneReached ? "মাইলস্টোন পৌঁছেছে" : "আরও তথ্য দরকার";
    const resultText = milestoneReached
      ? "৩,০০০-এর ফলোয়ার মাইলস্টোন পূরণ হয়েছে। তবে এটি কোন feature-এর official approval নয়।"
      : "৩,০০০-এর ফলোয়ার মাইলস্টোন এখনও পূরণ হয়নি। তবুও নির্দিষ্ট format-এর জন্য watch criteria ভিন্ন হতে পারে।";
    const submission = {
      checkedAt: new Date().toISOString(),
      pageName: pageName,
      followers: followers,
      country: country,
      followerMilestoneReached: milestoneReached,
      result: resultTitle,
      note: "General browser-side check only. This is not official Facebook monetization approval.",
      officialDashboard: "https://www.facebook.com/monetization/dashboard/"
    };
    const reports = loadReports();
    reports.push(submission);
    saveReports(reports);

    resultPanel.classList.add("has-result");
    resultPanel.innerHTML =
      '<span class="result-label">General result</span>' +
      '<div class="result-card">' +
      '<div class="score">' + (milestoneReached ? "Pass" : "Review") + "</div>" +
      '<span class="score-label">Follower milestone check</span>' +
      "<h3>" + escapeHtml(pageName) + "</h3>" +
      "<p>" + resultText + "</p>" +
      "<ul>" +
      "<li>Followers: " + followers.toLocaleString("en-US") + "</li>" +
      "<li>Region: " + escapeHtml(country) + "</li>" +
      "<li>Official approval: Dashboard থেকে যাচাই করুন</li>" +
      "</ul>" +
      '<a class="official-link" href="https://www.facebook.com/monetization/dashboard/" target="_blank" rel="noopener noreferrer">' +
      "<span>" + escapeHtml(resultTitle) + "</span><span>Facebook Dashboard ↗</span>" +
      "</a>" +
      '<button class="download-button" type="button" id="download-json">সকল সাবমিশন JSON ডাউনলোড করুন <span>↓</span></button>' +
      "</div>";

    document.getElementById("download-json").addEventListener("click", function () {
      downloadJson(loadReports());
    });
  });

  function loadReports() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
      return Array.isArray(saved) ? saved : [];
    } catch (error) {
      return [];
    }
  }

  function saveReports(reports) {
    try {
      localStorage.setItem(storageKey, JSON.stringify(reports));
    } catch (error) {
      // The browser can still show the current result when storage is unavailable.
    }
  }

  function downloadJson(reports) {
    const reportFile = {
      generatedAt: new Date().toISOString(),
      totalSubmissions: reports.length,
      submissions: reports
    };
    const json = JSON.stringify(reportFile, null, 2);
    const blob = new Blob([json], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "fb-page-growth-bd-submissions.json";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 0);
  }

  function escapeHtml(value) {
    const span = document.createElement("span");
    span.textContent = value;
    return span.innerHTML;
  }

  function loadDemoEntries() {
    try {
      const saved = JSON.parse(localStorage.getItem(demoStorageKey) || "[]");
      return Array.isArray(saved) ? saved : [];
    } catch (error) {
      return [];
    }
  }

  function updateDemoCount() {
    const count = loadDemoEntries().length;
    demoCount.textContent = count + (count === 1 ? " entry" : " entries");
  }

  demoForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const demoName = document.getElementById("demo-name").value.trim();
    const demoNote = document.getElementById("demo-note").value.trim();
    const entries = loadDemoEntries();

    entries.push({
      demoOnly: true,
      checkedAt: new Date().toISOString(),
      demoAccountName: demoName,
      demoNote: demoNote
    });

    localStorage.setItem(demoStorageKey, JSON.stringify(entries));
    demoForm.reset();
    updateDemoCount();
  });

  document.getElementById("download-demo-json").addEventListener("click", function () {
    const entries = loadDemoEntries();
    const blob = new Blob([JSON.stringify({
      demoOnly: true,
      generatedAt: new Date().toISOString(),
      totalEntries: entries.length,
      entries: entries
    }, null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "fb-page-growth-bd-demo.json";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 0);
  });

  document.getElementById("clear-demo-json").addEventListener("click", function () {
    localStorage.removeItem(demoStorageKey);
    updateDemoCount();
  });

  updateDemoCount();
  initGrowthChecklist();
})();

function initGrowthChecklist() {
  const tasks = Array.from(document.querySelectorAll(".growth-task"));
  const percent = document.getElementById("growth-percent");
  const bar = document.getElementById("growth-bar");

  function loadCompleted() {
    try {
      const saved = JSON.parse(localStorage.getItem("facebook-organic-growth-checklist") || "[]");
      return Array.isArray(saved) ? saved : [];
    } catch (error) {
      return [];
    }
  }

  function update() {
    const completed = tasks.filter(function (task) { return task.checked; }).map(function (task) { return task.value; });
    const value = tasks.length ? Math.round(completed.length / tasks.length * 100) : 0;
    percent.textContent = value + "%";
    bar.style.width = value + "%";
    localStorage.setItem("facebook-organic-growth-checklist", JSON.stringify(completed));
  }

  const saved = loadCompleted();
  tasks.forEach(function (task) {
    task.checked = saved.includes(task.value);
    task.addEventListener("change", update);
  });
  update();

  document.getElementById("download-growth-json").addEventListener("click", function () {
    const report = {
      generatedAt: new Date().toISOString(),
      strategy: "organic-facebook-page-growth",
      completedTasks: loadCompleted(),
      progressPercent: Number(percent.textContent.replace("%", "")),
      automaticFollowerGeneration: false,
      officialPromotion: "https://www.facebook.com/adsmanager/"
    };
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "fb-page-growth-bd-growth-checklist.json";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 0);
  });
}
