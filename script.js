const defaultLeads = [
    {
      name: "John Smith",
      company: "TechNova",
      email: "john@technova.com",
      status: "Qualified"
    },
    {
      name: "Sarah Jones",
      company: "CloudSync",
      email: "sarah@cloudsync.com",
      status: "Closed Won"
    },
    {
      name: "Mike Brown",
      company: "BrightWorks",
      email: "mike@brightworks.com",
      status: "Contacted"
    },
    {
      name: "Lisa Green",
      company: "DataPulse",
      email: "lisa@datapulse.com",
      status: "Closed Lost"
    }
  ];
  
  let leads = JSON.parse(localStorage.getItem("leads")) || defaultLeads;
  let editingIndex = null;
  
  const leadTable = document.querySelector("#leadTable");
  
  const leadName = document.querySelector("#leadName");
  const leadCompany = document.querySelector("#leadCompany");
  const leadEmail = document.querySelector("#leadEmail");
  const leadStatus = document.querySelector("#leadStatus");
  const leadSubmitBtn = document.querySelector("#leadSubmitBtn");
  
  const searchInput = document.querySelector("#searchInput");
  const statusFilter = document.querySelector("#statusFilter");
  const sortAZBtn = document.querySelector("#sortAZBtn");
  const sortZABtn = document.querySelector("#sortZABtn");
  
  const totalLeads = document.querySelector("#totalLeads");
  const qualifiedLeads = document.querySelector("#qualifiedLeads");
  const closedWon = document.querySelector("#closedWon");
  const closedLost = document.querySelector("#closedLost");
  
  const newStage = document.querySelector("#newStage");
  const contactedStage = document.querySelector("#contactedStage");
  const qualifiedStage = document.querySelector("#qualifiedStage");
  const proposalStage = document.querySelector("#proposalStage");
  const wonStage = document.querySelector("#wonStage");
  
  const themeToggle = document.querySelector("#themeToggle");
  const resetBtn = document.querySelector("#resetBtn");
  const exportBtn = document.querySelector("#exportBtn");
  
  function saveLeads() {
    localStorage.setItem("leads", JSON.stringify(leads));
  }
  
  function renderLeads() {
    leadTable.innerHTML = "";
  
    const searchTerm = searchInput.value.toLowerCase();
    const selectedStatus = statusFilter.value;
  
    leads.forEach((lead, index) => {
      const matchesSearch =
        lead.name.toLowerCase().includes(searchTerm) ||
        lead.company.toLowerCase().includes(searchTerm) ||
        lead.email.toLowerCase().includes(searchTerm);
  
      const matchesStatus =
        selectedStatus === "All" ||
        lead.status === selectedStatus;
  
      if (matchesSearch && matchesStatus) {
        leadTable.innerHTML += `
          <tr>
            <td>${lead.name}</td>
            <td>${lead.company}</td>
            <td>${lead.email}</td>
            <td>${lead.status}</td>
            <td>
              <button onclick="editLead(${index})">Edit</button>
              <button onclick="deleteLead(${index})">Delete</button>
            </td>
          </tr>
        `;
      }
    });
  
    updateStats();
    updatePipelineCounts();
  }
  
  function updateStats() {
    totalLeads.textContent = leads.length;
  
    qualifiedLeads.textContent =
      leads.filter(lead => lead.status === "Qualified").length;
  
    closedWon.textContent =
      leads.filter(lead => lead.status === "Closed Won").length;
  
    closedLost.textContent =
      leads.filter(lead => lead.status === "Closed Lost").length;
  }
  
  function updatePipelineCounts() {
    const newCount = leads.filter(lead => lead.status === "New").length;
    const contactedCount = leads.filter(lead => lead.status === "Contacted").length;
    const qualifiedCount = leads.filter(lead => lead.status === "Qualified").length;
    const proposalCount = leads.filter(lead => lead.status === "Proposal Sent").length;
    const wonCount = leads.filter(lead => lead.status === "Closed Won").length;
  
    newStage.textContent = `New: ${newCount}`;
    contactedStage.textContent = `Contacted: ${contactedCount}`;
    qualifiedStage.textContent = `Qualified: ${qualifiedCount}`;
    proposalStage.textContent = `Proposal: ${proposalCount}`;
    wonStage.textContent = `Won: ${wonCount}`;
  }
  
  function clearForm() {
    leadName.value = "";
    leadCompany.value = "";
    leadEmail.value = "";
    leadStatus.value = "New";
  }
  
  function addOrUpdateLead() {
    const leadData = {
      name: leadName.value.trim(),
      company: leadCompany.value.trim(),
      email: leadEmail.value.trim(),
      status: leadStatus.value
    };
  
    if (!leadData.name || !leadData.company || !leadData.email) {
      alert("Please fill out all fields.");
      return;
    }
  
    if (editingIndex === null) {
      leads.push(leadData);
    } else {
      leads[editingIndex] = leadData;
      editingIndex = null;
      leadSubmitBtn.textContent = "Add Lead";
    }
  
    saveLeads();
    renderLeads();
    clearForm();
  }
  
  function editLead(index) {
    const lead = leads[index];
  
    leadName.value = lead.name;
    leadCompany.value = lead.company;
    leadEmail.value = lead.email;
    leadStatus.value = lead.status;
  
    editingIndex = index;
    leadSubmitBtn.textContent = "Update Lead";
  }
  
  function deleteLead(index) {
    const confirmed = confirm(
      "Are you sure you want to delete this lead?"
    );
  
    if (!confirmed) return;
  
    leads.splice(index, 1);
  
    saveLeads();
    renderLeads();
  }
  
  function resetDemoData() {
    const confirmed = confirm(
      "Reset all lead data back to the original demo data?"
    );
  
    if (!confirmed) return;
  
    localStorage.removeItem("leads");
  
    leads = [...defaultLeads];
    editingIndex = null;
  
    clearForm();
    leadSubmitBtn.textContent = "Add Lead";
  
    saveLeads();
    renderLeads();
  
    alert("Demo data restored!");
  }
  
  function sortAZ() {
    leads.sort((a, b) => {
      return a.name.localeCompare(b.name);
    });
  
    saveLeads();
    renderLeads();
  }
  
  function sortZA() {
    leads.sort((a, b) => {
      return b.name.localeCompare(a.name);
    });
  
    saveLeads();
    renderLeads();
  }
  
  function exportLeads() {
    let csvContent = "Name,Company,Email,Status\n";
  
    leads.forEach((lead) => {
      csvContent += `${lead.name},${lead.company},${lead.email},${lead.status}\n`;
    });
  
    const blob = new Blob([csvContent], {
      type: "text/csv"
    });
  
    const url = URL.createObjectURL(blob);
  
    const downloadLink = document.createElement("a");
    downloadLink.href = url;
    downloadLink.download = "crm-leads.csv";
  
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
  
    URL.revokeObjectURL(url);
  }
  
  function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
  
    if (document.body.classList.contains("dark-mode")) {
      themeToggle.textContent = "Light Mode";
      localStorage.setItem("crmTheme", "dark");
    } else {
      themeToggle.textContent = "Dark Mode";
      localStorage.setItem("crmTheme", "light");
    }
  }
  
  function loadTheme() {
    const savedTheme = localStorage.getItem("crmTheme");
  
    if (savedTheme === "dark") {
      document.body.classList.add("dark-mode");
      themeToggle.textContent = "Light Mode";
    }
  }
  
  leadSubmitBtn.addEventListener("click", addOrUpdateLead);
  themeToggle.addEventListener("click", toggleDarkMode);
  resetBtn.addEventListener("click", resetDemoData);
  exportBtn.addEventListener("click", exportLeads);
  sortAZBtn.addEventListener("click", sortAZ);
  sortZABtn.addEventListener("click", sortZA);
  
  searchInput.addEventListener("input", renderLeads);
  statusFilter.addEventListener("change", renderLeads);
  
  loadTheme();
  renderLeads();