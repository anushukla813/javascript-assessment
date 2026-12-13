const employees = [
    {name: "Anu",department:"Engineering", position:"Backend Developer"},
    {name: "Shivam", department: "Marketing", position:"Marketing officer"},
    {name: "Nusair" ,department: "Engineering", position: "Frontend Developer"},
    {name: "Samra", department: "Human Resources", position: "HR"}
]


const searchInput = document.getElementById("searchInput");
const departmentFilter = document.getElementById("departmentFilter");
const employeeList = document.getElementById("employeeList");
const employeeCount = document.getElementById("employeeCount");
const noResults = document.getElementById("noResults");

function fillDepartmentOptions() {
    const departments = [];

    for(let i=0; i<employees.length; i++){
        if(!departments.includes(employees[i].department)){
            departments.push(employees[i].department);
        }
    }

    for(let i=0; i<departments.length; i++){
        const option = document.createElement("option");
        option.value = departments[i];
        option.textContent = departments[i];
        departmentFilter.appendChild
        (option);
    }
}

function createCard(employee) {
  const card = document.createElement("div");
  card.className = "card";

  const name = document.createElement("h3");
  name.textContent = employee.name;

  const department = document.createElement("p");
  department.textContent = "Department: " + employee.department;

  const position = document.createElement("p");
  position.textContent = "Position: " + employee.position;

  card.appendChild(name);
  card.appendChild(department);
  card.appendChild(position);

  return card;
}

function displayEmployees(list) {
  employeeList.innerHTML = "";

  for (let i = 0; i < list.length; i++) {
    employeeList.appendChild(createCard(list[i]));
  }

  employeeCount.textContent =
    "Total employees: " + employees.length + " | Showing: " + list.length;

  if (list.length === 0) {
    noResults.classList.remove("hidden");
  } else {
    noResults.classList.add("hidden");
  }
}

function filterEmployees() {
  const searchText = searchInput.value.trim().toLowerCase();
  const selectedDepartment = departmentFilter.value;

  const results = [];

  for (let i = 0; i < employees.length; i++) {
    const employee = employees[i];

    const matchesName = employee.name.toLowerCase().includes(searchText);
    const matchesDepartment =
      selectedDepartment === "all" || employee.department === selectedDepartment;

    if (matchesName && matchesDepartment) {
      results.push(employee);
    }
  }

  displayEmployees(results);
}

searchInput.addEventListener("input", filterEmployees);
departmentFilter.addEventListener("change", filterEmployees);

fillDepartmentOptions();
displayEmployees(employees);