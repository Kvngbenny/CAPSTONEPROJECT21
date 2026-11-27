// Course catalog grouped by year so students can select either BIT 1 or BIT 2.
// The course names are kept in human-friendly language to make the search feel natural.
const visualBasicFileLink = "https://1drv.ms/p/c/d79e7848eb2f24c9/IQDonKiDGoH9QYqUjJvwMPrJASyXXSoHhFBv-IJwFAto-VM?e=MNx6Xq";
const javaDevelopmentFileLink = "#";
const discretemathFileLink = "https://1drv.ms/b/c/d79e7848eb2f24c9/IQBGPTWA4bzySodORTKGi1dPAbOeeP1OKF2aKxx3uvtJtQw?e=QJsA5c";
const calculusFileLink = "https://1drv.ms/b/c/d79e7848eb2f24c9/IQClKOZIA1CQRIl2Zt8tkW9nAWy9tr0utfhBo8UU3V50wj8?e=HtILqM";
const probabilityFileLink = "https://1drv.ms/b/c/d79e7848eb2f24c9/IQDdStf7netTRrPuaIAZusp-AXtBxe8beBcQXM-vizozbws?e=hv1BtV";
const communicationFileLink = "https://1drv.ms/b/c/d79e7848eb2f24c9/IQBnbqgqY-ZNSLI-qxuajmYNAQf4N1gLTqPLFfhTjzHfVjg?e=Mpyrtd";
const economicsFileLink = "https://1drv.ms/p/c/d79e7848eb2f24c9/IQD6-OioRrrLQas7pNEeo__QATctEbEYoTmRRUCmJkmouHs?e=cZtSbg";
const databaseConceptsFileLink = "https://1drv.ms/b/c/d79e7848eb2f24c9/IQA0mKZyGFLqTKGhZONvAu8MAbIB13NZ-BNCp6vThJ91ozQ?e=KSK3Df";
const webBasedConceptsFileLink = "https://1drv.ms/b/c/d79e7848eb2f24c9/IQC6TOdN4MLvTq_fE4eVkrlvAfnXoqoRIW2A-6WYGm8ptO0?e=hrLcds";
const systemAnalysisFileLink = "https://1drv.ms/p/c/d79e7848eb2f24c9/IQDxWVeVtj_YSosS-BdJh96eAZo3hl4wzS1295Riwxlu-y0?e=iP0IF9";
const literatureFileLink = "";
const informationTechnologyFileLink = "https://1drv.ms/b/c/d79e7848eb2f24c9/IQD0JEgqeqeBSolZsWBuqKT8AZIfY5FPuorrIReOBsDvh0c?e=CLW3vY";
const structuredProgrammingFileLink = "https://1drv.ms/b/c/d79e7848eb2f24c9/IQCj-rIbEEa3QJ3re54bCxMJARZG5pkQ_J2_0_9_j8BOwEA?e=f0j2JH";
const openSourceFileLink = "https://1drv.ms/p/c/d79e7848eb2f24c9/IQCxGjvpyNUtQoXMlB7nPzFxAUp-SoUeJoY5RXcXDNAvWMY?e=CVa6gp";
const informationSystemsFileLink = "https://1drv.ms/p/c/d79e7848eb2f24c9/IQCMKvkTMW2KRIk833z_VmCWAak2CuBk-jZhJW-KqfUzeUw?e=RhDyNo";

const courseCatalog = {
  BIT1: [
    { code: "BIT152", name: "Introduction to Structured Programming II", fileLink: structuredProgrammingFileLink },
    { code: "BIT158", name: "Introduction To Information Technology II", fileLink: informationTechnologyFileLink },
    { code: "BIT166", name: "Discrete Math", fileLink: discretemathFileLink },
    { code: "MATH162", name: "Calculus II and Mathematics for IT II", fileLink: calculusFileLink },
    { code: "STAT166", name: "Probability and Statistics", fileLink: probabilityFileLink },
    { code: "ENGL158", name: "Communication Skills II", fileLink: communicationFileLink },
    { code: "ECON152", name: "Principles of Economics II", fileLink: economicsFileLink },
  ],

  BIT2: [
    { code: "BIT263", name: "Programming with Visual Basic", fileLink: visualBasicFileLink },
    { code: "BIT297", name: "Database Concepts and Technologies", fileLink: databaseConceptsFileLink },
    { code: "BIT293", name: "Web-Based Concepts and Technology", fileLink: webBasedConceptsFileLink },
    { code: "BIT253", name: "Developmental Systems using Java", fileLink: javaDevelopmentFileLink },
    { code: "BIT261", name: "Information Systems in Organisations", fileLink: informationSystemsFileLink },
    { code: "ENGL263", name: "Literature in English", fileLink: literatureFileLink },
    { code: "BIT255", name: "Open Source Operating Systems", fileLink: openSourceFileLink },
    { code: "BIT291", name: "System Analysis and Design", fileLink: systemAnalysisFileLink }
  ]
};

const yearSelect = document.getElementById("year-select");
const searchInput = document.getElementById("search-input");
const searchButton = document.getElementById("search-button");
const searchQuery = document.getElementById("search-query");
const searchHint = document.getElementById("search-hint");
const searchResults = document.getElementById("search-results");
const courseDetails = document.getElementById("course-details");
const courseCode = document.getElementById("course-code");
const courseName = document.getElementById("course-name");
const courseDescription = document.getElementById("course-description");
const courseLink = document.getElementById("course-link");

function getSelectedCourses() {
  const selectedYear = yearSelect.value;
  return selectedYear ? courseCatalog[selectedYear] : [];
}

function renderResults(results) {
  if (!results.length) {
    searchResults.innerHTML = '<p class="no-results">No matching course was found for this year. Try another code or course title.</p>';
    return;
  }

  searchResults.innerHTML = results
    .map(
      (course) => `
        <button class="result-item" type="button" data-code="${course.code}" data-name="${course.name}">
          <span class="course-code">${course.code}</span>
          <span class="course-name">${course.name}</span>
        </button>
      `
    )
    .join("");

  document.querySelectorAll(".result-item").forEach((item) => {
    item.addEventListener("click", () => {
      openCourse(item.dataset.code, item.dataset.name);
    });
  });
}

function openCourse(code, name) {
  const selectedYear = yearSelect.value;
  const selectedCourse = getSelectedCourses().find(
    (course) => course.code === code && course.name === name
  ) || getSelectedCourses().find((course) => course.code === code);

  if (!selectedCourse || !selectedYear) {
    return;
  }

  courseCode.textContent = selectedCourse.code;
  courseName.textContent = selectedCourse.name;
  courseDescription.textContent = `This ${selectedYear} course is recorded as ${selectedCourse.name}.`;

  if (selectedCourse.fileLink) {
    courseLink.href = selectedCourse.fileLink;
    courseLink.textContent = "Open course resource";
    courseLink.hidden = false;
  } else {
    courseLink.hidden = true;
    courseLink.removeAttribute("href");
  }

  courseDetails.hidden = false;
  courseDetails.scrollIntoView({ behavior: "smooth", block: "start" });
}

function searchMaterials() {
  const selectedYear = yearSelect.value;
  const keyword = searchInput.value.trim().toLowerCase();
  const availableCourses = getSelectedCourses();

  if (!selectedYear) {
    searchHint.hidden = false;
    searchQuery.textContent = "Please select BIT1 or BIT2";
    searchResults.innerHTML = '<p class="no-results">Please choose your BIT level before searching for a course.</p>';
    courseDetails.hidden = true;
    return;
  }

  const filtered = availableCourses.filter((course) => {
    const codeMatch = course.code.toLowerCase().includes(keyword);
    const nameMatch = course.name.toLowerCase().includes(keyword);
    return !keyword || codeMatch || nameMatch;
  });

  searchHint.hidden = false;
  searchQuery.textContent = keyword ? `${selectedYear} — ${searchInput.value.trim()}` : `${selectedYear} — all courses`;
  renderResults(filtered);
}

searchButton.addEventListener("click", searchMaterials);
searchInput.addEventListener("input", searchMaterials);
yearSelect.addEventListener("change", searchMaterials);
searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    searchMaterials();
  }
});

searchMaterials();
alert("BIT253 & ENGL263 RESOURCE COMING SOON")
