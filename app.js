// Constantes y datos simulados

const INSTITUTION_CODE = "LITTLE2025";

let currentUser = null;
let currentRole = null; // Padre, Docente, Salud, Admin, Cafeteria
let currentParentStudentId = null;
let currentTeacherStudentId = null;
let currentAdminTab = "schoolControl";
let currentCafeteriaDay = "monday";
let teacherListenersInitialized = false;

// Usuarios demo (uno por rol principal)
const users = [
  {
    id: 1,
    name: "Padre Demo",
    email: "demo.padre@littlebees.com",
    password: "1234",
    role: "Padre",
    childrenIds: [1, 2]
  },
  {
    id: 2,
    name: "Docente Demo",
    email: "demo.docente@littlebees.com",
    password: "1234",
    role: "Docente"
  },
  {
    id: 3,
    name: "Admin Demo",
    email: "demo.admin@littlebees.com",
    password: "1234",
    role: "Admin"
  },
  {
    id: 4,
    name: "Cafeteria Demo",
    email: "demo.cafeteria@littlebees.com",
    password: "1234",
    role: "Cafeteria"
  }
];

// Alumnos simulados
const students = [
  { id: 1, name: "Ana Lopez", group: "Maternal A" },
  { id: 2, name: "Luis Martinez", group: "Maternal A" },
  { id: 3, name: "Sofia Hernandez", group: "Preescolar B" },
  { id: 4, name: "Diego Garcia", group: "Preescolar B" }
];

// Timeline por alumno
const eventsByStudent = {
  1: [
    {
      type: "arrival",
      time: "08:05",
      by: "Docente Demo",
      source: "school",
      description: "Llegada registrada en puerta principal"
    },
    {
      type: "food",
      time: "09:30",
      by: "Docente Demo",
      foodType: "Desayuno",
      foodAmount: "Comio todo",
      notes: "Buen apetito",
      description: "Desayuno"
    }
  ],
  2: [],
  3: [],
  4: []
};

// Calificaciones
let grades = [
  { studentId: 1, subject: "Matematicas", score: 9.5 },
  { studentId: 1, subject: "Lenguaje", score: 9.0 },
  { studentId: 2, subject: "Matematicas", score: 8.5 },
  { studentId: 3, subject: "Matematicas", score: 9.0 }
];

// Faltas (por periodo)
let absences = [
  { studentId: 1, period: "Nov 2025", count: 1 },
  { studentId: 2, period: "Nov 2025", count: 0 },
  { studentId: 3, period: "Nov 2025", count: 2 },
  { studentId: 4, period: "Nov 2025", count: 0 }
];

const currentPeriod = "Nov 2025";

// Pagos colegiatura
let tuitionPayments = [
  { id: 1, studentId: 1, month: "Octubre", amount: 2500, status: "Pagado" },
  { id: 2, studentId: 1, month: "Noviembre", amount: 2500, status: "Pendiente" },
  { id: 3, studentId: 2, month: "Noviembre", amount: 2500, status: "Pagado" },
  { id: 4, studentId: 3, month: "Noviembre", amount: 2500, status: "Pendiente" }
];

// Pagos cafeteria por alumno
let cafeteriaPayments = [
  {
    id: 1,
    studentId: 1,
    date: "2025-11-20",
    item: "Comida del dia",
    amount: 60,
    status: "Pendiente"
  },
  {
    id: 2,
    studentId: 1,
    date: "2025-11-19",
    item: "Desayuno",
    amount: 40,
    status: "Pagado"
  },
  {
    id: 3,
    studentId: 2,
    date: "2025-11-20",
    item: "Merienda",
    amount: 25,
    status: "Pendiente"
  }
];

// Menu cafeteria por dia
let cafeteriaMenu = {
  monday: {
    label: "Lunes",
    text: "Pasta con salsa de tomate, ensalada y agua de jamaica."
  },
  tuesday: {
    label: "Martes",
    text: "Pollo al horno con arroz, verduras al vapor y agua natural."
  },
  wednesday: {
    label: "Miercoles",
    text: "Sopa de verduras, quesadillas y agua de limon."
  },
  thursday: {
    label: "Jueves",
    text: "Carne guisada con papas y agua de naranja."
  },
  friday: {
    label: "Viernes",
    text: "Filete de pescado empanizado con arroz y agua de horchata."
  }
};

// Eventos escolares
const schoolEvents = [
  {
    id: 1,
    title: "Festival de otono",
    date: "2025-11-30",
    description: "Presentaciones de los grupos de preescolar y maternal, convivencia familiar.",
    groups: "Todos los grupos"
  },
  {
    id: 2,
    title: "Junta informativa",
    date: "2025-12-05",
    description: "Reunion con padres para revisar avance academico y adaptacion.",
    groups: "Maternal A y B"
  },
  {
    id: 3,
    title: "Simulacro de emergencia",
    date: "2025-12-10",
    description: "Ensayo de evacuacion y protocolos de seguridad.",
    groups: "Todos los grupos"
  }
];

// Utilidades

function getStudentById(id) {
  return students.find((s) => s.id === id);
}

function getStudentName(id) {
  const s = getStudentById(id);
  return s ? s.name : "Alumno";
}

function getStudentGroupLabel(student) {
  return student && student.group ? student.group : "";
}

function formatTimeNow() {
  const now = new Date();
  return now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function createElement(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}

// Seleccion de elementos principales

const authSection = document.getElementById("authSection");
const parentDashboard = document.getElementById("parentDashboard");
const teacherDashboard = document.getElementById("teacherDashboard");
const adminDashboard = document.getElementById("adminDashboard");
const cafeteriaDashboard = document.getElementById("cafeteriaDashboard");

const currentRoleLabel = document.getElementById("currentRoleLabel");
const currentUserLabel = document.getElementById("currentUserLabel");
const logoutBtn = document.getElementById("logoutBtn");

// Auth tabs
const loginTab = document.getElementById("loginTab");
const registerTab = document.getElementById("registerTab");
const loginPanel = document.getElementById("loginPanel");
const registerPanel = document.getElementById("registerPanel");

// Login form
const loginForm = document.getElementById("loginForm");
const loginEmailInput = document.getElementById("loginEmail");
const loginPasswordInput = document.getElementById("loginPassword");
const loginRoleSelect = document.getElementById("loginRole");
const loginError = document.getElementById("loginError");

// Register form
const registerForm = document.getElementById("registerForm");
const regNameInput = document.getElementById("regName");
const regEmailInput = document.getElementById("regEmail");
const regPasswordInput = document.getElementById("regPassword");
const regRoleSelect = document.getElementById("regRole");
const regInstitutionInput = document.getElementById("regInstitution");
const registerError = document.getElementById("registerError");
const registerSuccess = document.getElementById("registerSuccess");

// Parent elements
const parentChildrenList = document.getElementById("parentChildrenList");
const parentNoStudent = document.getElementById("parentNoStudent");
const parentStudentArea = document.getElementById("parentStudentArea");
const parentStudentName = document.getElementById("parentStudentName");
const parentStudentGroup = document.getElementById("parentStudentGroup");
const parentStudentAvatar = document.getElementById("parentStudentAvatar");
const parentTimeline = document.getElementById("parentTimeline");
const parentGradesTableBody = document.querySelector("#parentGradesTable tbody");
const parentAbsencesCount = document.getElementById("parentAbsencesCount");
const parentTuitionTableBody = document.querySelector("#parentTuitionTable tbody");
const parentCafeteriaTableBody = document.querySelector("#parentCafeteriaTable tbody");
const parentTabButtons = document.querySelectorAll(".pill-tab[data-parent-tab]");
const parentTabPanels = document.querySelectorAll(".parent-tab");

// Symptom form
const symptomForm = document.getElementById("symptomForm");
const symptomNotesInput = document.getElementById("symptomNotes");
const symptomFileInput = document.getElementById("symptomFile");
const symptomFileName = document.getElementById("symptomFileName");
const symptomMessage = document.getElementById("symptomMessage");

// Teacher elements
const teacherStudentsList = document.getElementById("teacherStudentsList");
const teacherNoStudent = document.getElementById("teacherNoStudent");
const teacherStudentArea = document.getElementById("teacherStudentArea");
const teacherStudentName = document.getElementById("teacherStudentName");
const teacherStudentGroup = document.getElementById("teacherStudentGroup");
const teacherStudentAvatar = document.getElementById("teacherStudentAvatar");
const teacherTimeline = document.getElementById("teacherTimeline");
const teacherAbsencesCount = document.getElementById("teacherAbsencesCount");

const btnArrival = document.getElementById("btnArrival");
const btnDeparture = document.getElementById("btnDeparture");

const sleepForm = document.getElementById("sleepForm");
const sleepStartInput = document.getElementById("sleepStart");
const sleepEndInput = document.getElementById("sleepEnd");
const sleepQualitySelect = document.getElementById("sleepQuality");

const foodForm = document.getElementById("foodForm");
const foodTypeSelect = document.getElementById("foodType");
const foodAmountSelect = document.getElementById("foodAmount");
const foodNotesInput = document.getElementById("foodNotes");

const incidentForm = document.getElementById("incidentForm");
const incidentTypeSelect = document.getElementById("incidentType");
const incidentDescriptionInput = document.getElementById("incidentDescription");
const incidentFileInput = document.getElementById("incidentFile");
const incidentFileName = document.getElementById("incidentFileName");

const gradeForm = document.getElementById("gradeForm");
const gradeSubjectInput = document.getElementById("gradeSubject");
const gradeScoreInput = document.getElementById("gradeScore");
const btnAddAbsence = document.getElementById("btnAddAbsence");

// Admin elements
const adminSchoolControlTableBody = document.getElementById("adminSchoolControlTableBody");
const adminStudentsTableBody = document.getElementById("adminStudentsTableBody");
const adminGradesTableBody = document.getElementById("adminGradesTableBody");
const adminAbsencesTableBody = document.getElementById("adminAbsencesTableBody");
const adminTuitionTableBody = document.getElementById("adminTuitionTableBody");
const adminCafeteriaMenuTableBody = document.querySelector(
  "#adminCafeteriaMenuTable tbody"
);
const adminCafeteriaPaymentsTableBody = document.getElementById(
  "adminCafeteriaPaymentsTableBody"
);
const adminEventsList = document.getElementById("adminEventsList");
const adminMenuButtons = document.querySelectorAll(
  ".menu-item[data-admin-tab]"
);

// Finance elements
const financeTuitionPaid = document.getElementById("financeTuitionPaid");
const financeTuitionPending = document.getElementById("financeTuitionPending");
const financeCafPaid = document.getElementById("financeCafPaid");
const financeCafPending = document.getElementById("financeCafPending");
const financeTuitionTableBody = document.getElementById("financeTuitionTableBody");
const financeCafTableBody = document.getElementById("financeCafTableBody");

// Cafeteria elements
const cafeteriaMenuForm = document.getElementById("cafeteriaMenuForm");
const cafeteriaDaySelect = document.getElementById("cafeteriaDaySelect");
const cafeteriaMenuText = document.getElementById("cafeteriaMenuText");
const cafeteriaMenuMessage = document.getElementById("cafeteriaMenuMessage");
const cafeteriaMenuOverviewTableBody = document.querySelector(
  "#cafeteriaMenuOverviewTable tbody"
);

// Cambio de tabs auth

loginTab.addEventListener("click", () => {
  loginTab.classList.add("active");
  registerTab.classList.remove("active");
  loginPanel.classList.add("active");
  registerPanel.classList.remove("active");
});

registerTab.addEventListener("click", () => {
  registerTab.classList.add("active");
  loginTab.classList.remove("active");
  registerPanel.classList.add("active");
  loginPanel.classList.remove("active");
});

// Tabs padre

parentTabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const tab = btn.dataset.parentTab;
    if (!tab) return;
    showParentTab(tab);
  });
});

function showParentTab(tab) {
  parentTabButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.parentTab === tab);
  });
  parentTabPanels.forEach((panel) => {
    panel.classList.toggle("active", panel.id === "parentTab-" + tab);
  });
}

// Registro

registerForm.addEventListener("submit", (e) => {
  e.preventDefault();
  registerError.classList.add("hidden");
  registerSuccess.classList.add("hidden");

  const name = regNameInput.value.trim();
  const email = regEmailInput.value.trim().toLowerCase();
  const password = regPasswordInput.value.trim();
  const role = regRoleSelect.value;
  const institutionCode = regInstitutionInput.value.trim();

  if (!name || !email || !password || !role || !institutionCode) {
    registerError.textContent = "Completa todos los campos.";
    registerError.classList.remove("hidden");
    return;
  }

  if (institutionCode !== INSTITUTION_CODE) {
    registerError.textContent =
      "Codigo de institucion incorrecto. Solo usuarios con codigo valido pueden registrarse.";
    registerError.classList.remove("hidden");
    return;
  }

  const existing = users.find((u) => u.email === email);
  if (existing) {
    registerError.textContent =
      "Ya existe una cuenta registrada con este correo.";
    registerError.classList.remove("hidden");
    return;
  }

  const newUser = {
    id: users.length + 1,
    name,
    email,
    password,
    role,
    childrenIds: role === "Padre" ? [] : undefined
  };
  users.push(newUser);

  registerSuccess.textContent =
    "Cuenta creada correctamente. Ahora puedes iniciar sesion.";
  registerSuccess.classList.remove("hidden");
  registerForm.reset();
});

// Login

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  loginError.classList.add("hidden");

  const email = loginEmailInput.value.trim().toLowerCase();
  const password = loginPasswordInput.value.trim();
  const role = loginRoleSelect.value;

  if (!email || !password || !role) {
    loginError.textContent = "Completa correo, contrasena y rol.";
    loginError.classList.remove("hidden");
    return;
  }

  const user = users.find(
    (u) => u.email === email && u.password === password && u.role === role
  );

  if (!user) {
    loginError.textContent =
      "Credenciales no validas para el rol seleccionado. Revisa datos o usa usuario demo.";
    loginError.classList.remove("hidden");
    return;
  }

  currentUser = user;
  currentRole = user.role;
  currentParentStudentId = null;
  currentTeacherStudentId = null;

  updateTopbarForSession();
  showDashboardForRole();
});

// Logout

logoutBtn.addEventListener("click", () => {
  currentUser = null;
  currentRole = null;
  currentParentStudentId = null;
  currentTeacherStudentId = null;
  currentAdminTab = "schoolControl";
  currentCafeteriaDay = "monday";

  authSection.classList.remove("hidden");
  parentDashboard.classList.add("hidden");
  teacherDashboard.classList.add("hidden");
  adminDashboard.classList.add("hidden");
  cafeteriaDashboard.classList.add("hidden");

  currentRoleLabel.textContent = "";
  currentUserLabel.textContent = "";
  logoutBtn.classList.add("hidden");
});

// Topbar

function updateTopbarForSession() {
  if (!currentUser) return;
  authSection.classList.add("hidden");
  logoutBtn.classList.remove("hidden");

  let roleLabel = "";
  if (currentRole === "Padre") roleLabel = "Rol: Padre / Tutor";
  else if (currentRole === "Docente") roleLabel = "Rol: Docente / Cuidador";
  else if (currentRole === "Salud") roleLabel = "Rol: Salud escolar";
  else if (currentRole === "Admin") roleLabel = "Rol: Administracion";
  else if (currentRole === "Cafeteria") roleLabel = "Rol: Cafeteria";

  currentRoleLabel.textContent = roleLabel;
  currentUserLabel.textContent = currentUser.name;
}

// Seleccion de dashboard segun rol

function showDashboardForRole() {
  parentDashboard.classList.add("hidden");
  teacherDashboard.classList.add("hidden");
  adminDashboard.classList.add("hidden");
  cafeteriaDashboard.classList.add("hidden");

  if (!currentUser) return;

  if (currentRole === "Padre") {
    parentDashboard.classList.remove("hidden");
    initParentDashboard();
  } else if (currentRole === "Docente" || currentRole === "Salud") {
    teacherDashboard.classList.remove("hidden");
    initTeacherDashboard();
  } else if (currentRole === "Admin") {
    adminDashboard.classList.remove("hidden");
    initAdminDashboard();
  } else if (currentRole === "Cafeteria") {
    cafeteriaDashboard.classList.remove("hidden");
    initCafeteriaDashboard();
  }
}

// ---------------------------
// Dashboard Padre
// ---------------------------

function initParentDashboard() {
  parentChildrenList.innerHTML = "";
  const childrenIds = currentUser.childrenIds || [];
  if (!childrenIds.length) {
    parentNoStudent.classList.remove("hidden");
    parentStudentArea.classList.add("hidden");
    return;
  }

  parentNoStudent.classList.add("hidden");
  parentStudentArea.classList.remove("hidden");

  childrenIds.forEach((id) => {
    const student = getStudentById(id);
    if (!student) return;

    const item = document.createElement("div");
    item.className = "card-item";
    item.dataset.studentId = String(id);

    const main = createElement("div", "card-item-main");
    const avatar = createElement(
      "div",
      "avatar-circle",
      student.name.slice(0, 1)
    );
    const textBox = createElement("div", "card-item-text");
    textBox.appendChild(createElement("div", "", student.name));
    textBox.appendChild(createElement("small", "", getStudentGroupLabel(student)));
    main.appendChild(avatar);
    main.appendChild(textBox);

    const arrow = createElement("span", "", ">");
    item.appendChild(main);
    item.appendChild(arrow);

    item.addEventListener("click", () => {
      currentParentStudentId = id;
      updateParentChildrenSelection();
      renderParentStudentData();
    });

    parentChildrenList.appendChild(item);
  });

  currentParentStudentId = currentParentStudentId || childrenIds[0];
  updateParentChildrenSelection();
  renderParentStudentData();
}

function updateParentChildrenSelection() {
  const items = parentChildrenList.querySelectorAll(".card-item");
  items.forEach((el) => {
    const sid = parseInt(el.dataset.studentId, 10);
    if (sid === currentParentStudentId) el.classList.add("active");
    else el.classList.remove("active");
  });
}

function renderParentStudentData() {
  const student = getStudentById(currentParentStudentId);
  if (!student) return;

  parentStudentName.textContent = student.name;
  parentStudentGroup.textContent = getStudentGroupLabel(student);
  parentStudentAvatar.textContent = student.name.slice(0, 1).toUpperCase();

  renderTimeline(parentTimeline, currentParentStudentId);
  renderParentSummary(currentParentStudentId);
  showParentTab("daily");
}

function renderParentSummary(studentId) {
  parentGradesTableBody.innerHTML = "";
  const studentGrades = grades.filter((g) => g.studentId === studentId);
  studentGrades.forEach((g) => {
    const tr = document.createElement("tr");
    tr.appendChild(createElement("td", "", g.subject));
    tr.appendChild(createElement("td", "", g.score.toString()));
    parentGradesTableBody.appendChild(tr);
  });

  const abs = absences.find(
    (a) => a.studentId === studentId && a.period === currentPeriod
  );
  parentAbsencesCount.textContent = abs ? abs.count.toString() : "0";

  parentTuitionTableBody.innerHTML = "";
  const tuitions = tuitionPayments.filter((t) => t.studentId === studentId);
  tuitions.forEach((t) => {
    const tr = document.createElement("tr");
    tr.appendChild(createElement("td", "", t.month));
    tr.appendChild(createElement("td", "", "$" + t.amount));
    const tdStatus = document.createElement("td");
    const badge = document.createElement("span");
    badge.className =
      "badge " + (t.status === "Pagado" ? "badge-paid" : "badge-pending");
    badge.textContent = t.status;
    tdStatus.appendChild(badge);
    tr.appendChild(tdStatus);
    parentTuitionTableBody.appendChild(tr);
  });

  parentCafeteriaTableBody.innerHTML = "";
  const caf = cafeteriaPayments.filter((c) => c.studentId === studentId);
  caf.forEach((c) => {
    const tr = document.createElement("tr");
    tr.appendChild(createElement("td", "", c.date));
    tr.appendChild(createElement("td", "", c.item));
    tr.appendChild(createElement("td", "", "$" + c.amount));
    const tdStatus = document.createElement("td");
    const badge = document.createElement("span");
    badge.className =
      "badge " + (c.status === "Pagado" ? "badge-paid" : "badge-pending");
    badge.textContent = c.status;
    tdStatus.appendChild(badge);
    tr.appendChild(tdStatus);
    parentCafeteriaTableBody.appendChild(tr);
  });
}

// Enviar reporte de sintomas

if (symptomForm) {
  symptomFileInput.addEventListener("change", () => {
    symptomFileName.textContent = symptomFileInput.files[0]
      ? symptomFileInput.files[0].name
      : "";
  });

  symptomForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!currentParentStudentId) return;

    const selected = Array.from(
      symptomForm.querySelectorAll("input[name='symptom']:checked")
    ).map((c) => c.value);

    const notes = symptomNotesInput.value.trim();
    const file = symptomFileInput.files[0];
    const fileName = file ? file.name : "";

    const event = {
      type: "symptom",
      time: formatTimeNow(),
      by: currentUser ? currentUser.name : "Padre",
      symptoms: selected,
      notes,
      fileName,
      source: "home",
      description: "Reporte de sintomas previo a llegada"
    };

    if (!eventsByStudent[currentParentStudentId]) {
      eventsByStudent[currentParentStudentId] = [];
    }
    eventsByStudent[currentParentStudentId].unshift(event);

    renderTimeline(parentTimeline, currentParentStudentId);

    symptomForm.reset();
    symptomFileName.textContent = "";
    symptomMessage.classList.remove("hidden");
    setTimeout(() => symptomMessage.classList.add("hidden"), 2000);
  });
}

// ---------------------------
// Dashboard Docente / Salud
// ---------------------------

function initTeacherDashboard() {
  renderTeacherStudentsList();

  if (!teacherListenersInitialized) {
    teacherListenersInitialized = true;

    if (btnArrival) {
      btnArrival.onclick = () => {
        if (!currentTeacherStudentId) return;
        addStudentEvent(currentTeacherStudentId, {
          type: "arrival",
          time: formatTimeNow(),
          by: currentUser ? currentUser.name : "Docente",
          source: "school",
          description: "Llegada registrada por docente"
        });
      };
    }

    if (btnDeparture) {
      btnDeparture.onclick = () => {
        if (!currentTeacherStudentId) return;
        addStudentEvent(currentTeacherStudentId, {
          type: "departure",
          time: formatTimeNow(),
          by: currentUser ? currentUser.name : "Docente",
          source: "school",
          description: "Salida registrada por docente"
        });
      };
    }

    if (sleepForm) {
      sleepForm.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!currentTeacherStudentId) return;
        const start = sleepStartInput.value;
        const end = sleepEndInput.value;
        const quality = sleepQualitySelect.value;

        addStudentEvent(currentTeacherStudentId, {
          type: "sleep",
          time: formatTimeNow(),
          by: currentUser ? currentUser.name : "Docente",
          sleepStart: start,
          sleepEnd: end,
          sleepQuality: quality,
          description: "Registro de sueno"
        });

        sleepForm.reset();
      });
    }

    if (foodForm) {
      foodForm.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!currentTeacherStudentId) return;
        const foodType = foodTypeSelect.value;
        const amount = foodAmountSelect.value;
        const notes = foodNotesInput.value.trim();

        addStudentEvent(currentTeacherStudentId, {
          type: "food",
          time: formatTimeNow(),
          by: currentUser ? currentUser.name : "Docente",
          foodType,
          foodAmount: amount,
          notes,
          description: "Registro de alimentacion"
        });

        foodForm.reset();
      });
    }

    if (incidentForm) {
      incidentFileInput.addEventListener("change", () => {
        incidentFileName.textContent = incidentFileInput.files[0]
          ? incidentFileInput.files[0].name
          : "";
      });

      incidentForm.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!currentTeacherStudentId) return;

        const type = incidentTypeSelect.value;
        const desc = incidentDescriptionInput.value.trim();
        const file = incidentFileInput.files[0];
        const fileName = file ? file.name : "";

        addStudentEvent(currentTeacherStudentId, {
          type: "incident",
          time: formatTimeNow(),
          by: currentUser ? currentUser.name : "Docente",
          incidentType: type,
          description: desc || "Incidente registrado",
          fileName
        });

        incidentForm.reset();
        incidentFileName.textContent = "";
      });
    }

    if (gradeForm) {
      gradeForm.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!currentTeacherStudentId) return;

        const subject = gradeSubjectInput.value.trim();
        const score = parseFloat(gradeScoreInput.value);

        if (!subject || isNaN(score)) {
          alert("Indica materia y calificacion numerica.");
          return;
        }

        const existing = grades.find(
          (g) => g.studentId === currentTeacherStudentId && g.subject === subject
        );
        if (existing) {
          existing.score = score;
        } else {
          grades.push({
            studentId: currentTeacherStudentId,
            subject,
            score
          });
        }

        renderTeacherStudent();

        if (
          currentRole === "Padre" &&
          currentParentStudentId === currentTeacherStudentId
        ) {
          renderParentSummary(currentTeacherStudentId);
        }

        gradeForm.reset();
        alert("Calificacion guardada.");
      });
    }

    if (btnAddAbsence) {
      btnAddAbsence.addEventListener("click", () => {
        if (!currentTeacherStudentId) return;
        let record = absences.find(
          (a) =>
            a.studentId === currentTeacherStudentId && a.period === currentPeriod
        );
        if (!record) {
          record = {
            studentId: currentTeacherStudentId,
            period: currentPeriod,
            count: 0
          };
          absences.push(record);
        }
        record.count += 1;
        teacherAbsencesCount.textContent = record.count.toString();

        if (
          currentRole === "Padre" &&
          currentParentStudentId === currentTeacherStudentId
        ) {
          renderParentSummary(currentTeacherStudentId);
        }
        renderAdminAbsences();
        renderAdminFinance();
      });
    }
  }
}

function renderTeacherStudentsList() {
  teacherStudentsList.innerHTML = "";
  teacherNoStudent.classList.remove("hidden");
  teacherStudentArea.classList.add("hidden");

  students.forEach((student) => {
    const item = document.createElement("div");
    item.className = "card-item";
    item.dataset.studentId = String(student.id);

    const main = createElement("div", "card-item-main");
    const avatar = createElement(
      "div",
      "avatar-circle",
      student.name.slice(0, 1)
    );
    const textBox = createElement("div", "card-item-text");
    textBox.appendChild(createElement("div", "", student.name));
    textBox.appendChild(createElement("small", "", getStudentGroupLabel(student)));
    main.appendChild(avatar);
    main.appendChild(textBox);

    const arrow = createElement("span", "", ">");
    item.appendChild(main);
    item.appendChild(arrow);

    item.addEventListener("click", () => {
      currentTeacherStudentId = student.id;
      updateTeacherStudentsSelection();
      renderTeacherStudent();
    });

    teacherStudentsList.appendChild(item);
  });
}

function updateTeacherStudentsSelection() {
  const items = teacherStudentsList.querySelectorAll(".card-item");
  items.forEach((el) => {
    const sid = parseInt(el.dataset.studentId, 10);
    if (sid === currentTeacherStudentId) el.classList.add("active");
    else el.classList.remove("active");
  });
}

function renderTeacherStudent() {
  if (!currentTeacherStudentId) return;
  const student = getStudentById(currentTeacherStudentId);
  if (!student) return;

  teacherNoStudent.classList.add("hidden");
  teacherStudentArea.classList.remove("hidden");

  teacherStudentName.textContent = student.name;
  teacherStudentGroup.textContent = getStudentGroupLabel(student);
  teacherStudentAvatar.textContent = student.name.slice(0, 1).toUpperCase();

  renderTimeline(teacherTimeline, currentTeacherStudentId);

  const abs = absences.find(
    (a) =>
      a.studentId === currentTeacherStudentId && a.period === currentPeriod
  );
  teacherAbsencesCount.textContent = abs ? abs.count.toString() : "0";
}

// Agregar evento

function addStudentEvent(studentId, event) {
  if (!eventsByStudent[studentId]) {
    eventsByStudent[studentId] = [];
  }
  eventsByStudent[studentId].unshift(event);

  if (currentTeacherStudentId === studentId) {
    renderTimeline(teacherTimeline, studentId);
  }
  if (currentParentStudentId === studentId) {
    renderTimeline(parentTimeline, studentId);
  }
}

// Timeline generico

function renderTimeline(container, studentId) {
  container.innerHTML = "";
  const events = eventsByStudent[studentId] || [];

  if (!events.length) {
    const empty = createElement(
      "p",
      "hint-text",
      "Sin eventos registrados para este alumno."
    );
    container.appendChild(empty);
    return;
  }

  events.forEach((ev) => {
    const item = createElement("div", "timeline-item");
    const dot = createElement("div", "timeline-dot");
    const content = createElement("div", "timeline-content");

    const title = createElement("div", "timeline-title");
    let titleText = "";
    if (ev.type === "arrival") titleText = "Llegada";
    else if (ev.type === "departure") titleText = "Salida";
    else if (ev.type === "sleep") titleText = "Sueno";
    else if (ev.type === "food") titleText = "Alimentacion";
    else if (ev.type === "incident") titleText = "Incidente";
    else if (ev.type === "symptom") titleText = "Reporte de sintomas";
    else titleText = "Evento";

    title.textContent = titleText;

    const meta = createElement(
      "div",
      "timeline-meta",
      (ev.time || "") + (ev.by ? " · " + ev.by : "")
    );

    const extra = createElement("div", "timeline-extra");

    if (ev.type === "sleep") {
      extra.textContent =
        "Inicio: " +
        (ev.sleepStart || "-") +
        " | Fin: " +
        (ev.sleepEnd || "-") +
        " | Calidad: " +
        (ev.sleepQuality || "-");
    } else if (ev.type === "food") {
      extra.textContent =
        (ev.foodType || "") +
        " · " +
        (ev.foodAmount || "") +
        (ev.notes ? " · " + ev.notes : "");
    } else if (ev.type === "incident") {
      extra.textContent =
        (ev.incidentType ? "Tipo: " + ev.incidentType + " · " : "") +
        (ev.description || "");
      if (ev.fileName) {
        extra.textContent += " · Foto: " + ev.fileName;
      }
    } else if (ev.type === "symptom") {
      let text = "";
      if (ev.symptoms && ev.symptoms.length) {
        text += "Sintomas: " + ev.symptoms.join(", ");
      }
      if (ev.notes) {
        text += (text ? " · " : "") + "Notas: " + ev.notes;
      }
      if (ev.fileName) {
        text += (text ? " · " : "") + "Foto: " + ev.fileName;
      }
      extra.textContent = text;
    } else {
      extra.textContent = ev.description || "";
    }

    content.appendChild(title);
    content.appendChild(meta);
    if (extra.textContent) content.appendChild(extra);

    item.appendChild(dot);
    item.appendChild(content);

    container.appendChild(item);
  });
}

// ---------------------------
// Dashboard Admin
// ---------------------------

function initAdminDashboard() {
  currentAdminTab = "schoolControl";
  adminMenuButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.adminTab === currentAdminTab);
  });
  showAdminTab("schoolControl");

  adminMenuButtons.forEach((btn) => {
    btn.onclick = () => {
      const tab = btn.dataset.adminTab;
      if (!tab) return;
      showAdminTab(tab);
    };
  });

  renderAdminSchoolControl();
  renderAdminStudents();
  renderAdminGrades();
  renderAdminAbsences();
  renderAdminTuition();
  renderAdminCafeteria();
  renderAdminEvents();
  renderAdminFinance();
}

// Tabs admin

function showAdminTab(tab) {
  currentAdminTab = tab;
  const tabs = document.querySelectorAll(".admin-tab");
  tabs.forEach((el) => el.classList.remove("active"));

  const target = document.getElementById("adminTab-" + tab);
  if (target) target.classList.add("active");

  adminMenuButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.adminTab === tab);
  });
}

// Control escolar

function renderAdminSchoolControl() {
  if (!adminSchoolControlTableBody) return;
  adminSchoolControlTableBody.innerHTML = "";

  const parentUsers = users.filter((u) => u.role === "Padre");

  students.forEach((s) => {
    const tr = document.createElement("tr");

    tr.appendChild(createElement("td", "", s.name));
    tr.appendChild(createElement("td", "", getStudentGroupLabel(s)));

    const tdSelect = document.createElement("td");
    const select = document.createElement("select");
    const optNone = document.createElement("option");
    optNone.value = "";
    optNone.textContent = "Sin asignar";
    select.appendChild(optNone);

    let currentParent = null;
    parentUsers.forEach((p) => {
      if (Array.isArray(p.childrenIds) && p.childrenIds.includes(s.id)) {
        currentParent = p;
      }
      const opt = document.createElement("option");
      opt.value = String(p.id);
      opt.textContent = p.name;
      select.appendChild(opt);
    });

    if (currentParent) {
      select.value = String(currentParent.id);
    } else {
      select.value = "";
    }

    tdSelect.appendChild(select);
    tr.appendChild(tdSelect);

    const tdAction = document.createElement("td");
    const btn = createElement("button", "btn btn-secondary", "Asignar");
    btn.style.fontSize = "0.75rem";
    btn.addEventListener("click", () => {
      const selectedId = select.value ? parseInt(select.value, 10) : null;

      parentUsers.forEach((p) => {
        if (!Array.isArray(p.childrenIds)) p.childrenIds = [];
        const idx = p.childrenIds.indexOf(s.id);
        if (idx !== -1) {
          p.childrenIds.splice(idx, 1);
        }
      });

      if (selectedId) {
        const parent = parentUsers.find((p) => p.id === selectedId);
        if (parent) {
          if (!Array.isArray(parent.childrenIds)) parent.childrenIds = [];
          if (!parent.childrenIds.includes(s.id)) {
            parent.childrenIds.push(s.id);
          }
        }
      }

      renderAdminSchoolControl();
      if (currentUser && currentUser.role === "Padre") {
        initParentDashboard();
      }
    });

    tdAction.appendChild(btn);
    tr.appendChild(tdAction);

    adminSchoolControlTableBody.appendChild(tr);
  });
}

// Alumnos (edicion grado/grupo)

function renderAdminStudents() {
  adminStudentsTableBody.innerHTML = "";
  students.forEach((s) => {
    const tr = document.createElement("tr");
    tr.appendChild(createElement("td", "", s.name));

    const tdGroup = createElement("td", "", getStudentGroupLabel(s));
    tr.appendChild(tdGroup);

    const tdEdit = document.createElement("td");
    const btnEdit = createElement(
      "button",
      "btn btn-secondary",
      "Cambiar grado/grupo"
    );
    btnEdit.style.fontSize = "0.75rem";
    btnEdit.addEventListener("click", () => {
      const newValue = prompt(
        "Escribe el nuevo grado y grupo (ej. Maternal A):",
        s.group
      );
      if (newValue && newValue.trim()) {
        s.group = newValue.trim();
        renderAdminStudents();
        renderAdminSchoolControl();
        if (currentRole === "Docente" || currentRole === "Salud") {
          renderTeacherStudentsList();
          if (currentTeacherStudentId === s.id) {
            renderTeacherStudent();
          }
        }
        if (currentRole === "Padre") {
          initParentDashboard();
        }
      }
    });
    tdEdit.appendChild(btnEdit);
    tr.appendChild(tdEdit);

    const tdDetail = document.createElement("td");
    const btn = createElement("button", "btn btn-secondary", "Ver");
    btn.style.fontSize = "0.8rem";
    btn.addEventListener("click", () => {
      alert(
        "Detalle basico de alumno:\n\nNombre: " +
          s.name +
          "\nGrado/Grupo: " +
          getStudentGroupLabel(s) +
          "\n\nEn un sistema real se mostraria un perfil mas completo."
      );
    });
    tdDetail.appendChild(btn);
    tr.appendChild(tdDetail);

    adminStudentsTableBody.appendChild(tr);
  });
}

// Calificaciones admin

function renderAdminGrades() {
  adminGradesTableBody.innerHTML = "";
  grades.forEach((g) => {
    const tr = document.createElement("tr");
    tr.appendChild(createElement("td", "", getStudentName(g.studentId)));
    tr.appendChild(createElement("td", "", g.subject));
    tr.appendChild(createElement("td", "", g.score.toString()));
    adminGradesTableBody.appendChild(tr);
  });
}

// Faltas admin

function renderAdminAbsences() {
  adminAbsencesTableBody.innerHTML = "";
  absences.forEach((a) => {
    const tr = document.createElement("tr");
    tr.appendChild(createElement("td", "", getStudentName(a.studentId)));
    tr.appendChild(createElement("td", "", a.period));
    tr.appendChild(createElement("td", "", a.count.toString()));
    adminAbsencesTableBody.appendChild(tr);
  });
}

// Colegiatura admin

function renderAdminTuition() {
  adminTuitionTableBody.innerHTML = "";
  tuitionPayments.forEach((t) => {
    const tr = document.createElement("tr");
    tr.appendChild(createElement("td", "", getStudentName(t.studentId)));
    tr.appendChild(createElement("td", "", t.month));
    tr.appendChild(createElement("td", "", "$" + t.amount));
    const tdStatus = document.createElement("td");
    const badge = document.createElement("span");
    badge.className =
      "badge " + (t.status === "Pagado" ? "badge-paid" : "badge-pending");
    badge.textContent = t.status;
    tdStatus.appendChild(badge);
    tr.appendChild(tdStatus);

    const tdAction = document.createElement("td");
    const btn = createElement(
      "button",
      "btn btn-secondary",
      t.status === "Pagado" ? "Marcar pendiente" : "Marcar pagado"
    );
    btn.style.fontSize = "0.75rem";
    btn.addEventListener("click", () => {
      t.status = t.status === "Pagado" ? "Pendiente" : "Pagado";
      renderAdminTuition();
      renderAdminFinance();
      if (currentRole === "Padre" && currentParentStudentId === t.studentId) {
        renderParentSummary(t.studentId);
      }
    });
    tdAction.appendChild(btn);
    tr.appendChild(tdAction);

    adminTuitionTableBody.appendChild(tr);
  });
}

// Cafeteria admin

function renderAdminCafeteria() {
  adminCafeteriaMenuTableBody.innerHTML = "";
  Object.keys(cafeteriaMenu).forEach((key) => {
    const info = cafeteriaMenu[key];
    const tr = document.createElement("tr");
    tr.appendChild(createElement("td", "", info.label));
    tr.appendChild(createElement("td", "", info.text || ""));
    adminCafeteriaMenuTableBody.appendChild(tr);
  });

  adminCafeteriaPaymentsTableBody.innerHTML = "";
  cafeteriaPayments.forEach((p) => {
    const tr = document.createElement("tr");
    tr.appendChild(createElement("td", "", getStudentName(p.studentId)));
    tr.appendChild(createElement("td", "", p.date));
    tr.appendChild(createElement("td", "", p.item));
    tr.appendChild(createElement("td", "", "$" + p.amount));

    const tdStatus = document.createElement("td");
    const badge = document.createElement("span");
    badge.className =
      "badge " + (p.status === "Pagado" ? "badge-paid" : "badge-pending");
    badge.textContent = p.status;
    tdStatus.appendChild(badge);
    tr.appendChild(tdStatus);

    const tdAction = document.createElement("td");
    const btn = createElement(
      "button",
      "btn btn-secondary",
      p.status === "Pagado" ? "Marcar pendiente" : "Marcar pagado"
    );
    btn.style.fontSize = "0.75rem";
    btn.addEventListener("click", () => {
      p.status = p.status === "Pagado" ? "Pendiente" : "Pagado";
      renderAdminCafeteria();
      renderAdminFinance();
      if (
        currentRole === "Padre" &&
        currentParentStudentId === p.studentId
      ) {
        renderParentSummary(p.studentId);
      }
    });
    tdAction.appendChild(btn);
    tr.appendChild(tdAction);

    adminCafeteriaPaymentsTableBody.appendChild(tr);
  });
}

// Finanzas admin

function renderAdminFinance() {
  if (
    !financeTuitionPaid ||
    !financeTuitionPending ||
    !financeCafPaid ||
    !financeCafPending
  ) {
    return;
  }

  let tuitionPaid = 0;
  let tuitionPending = 0;
  tuitionPayments.forEach((t) => {
    if (t.status === "Pagado") tuitionPaid += t.amount;
    else tuitionPending += t.amount;
  });
  financeTuitionPaid.textContent = "$" + tuitionPaid;
  financeTuitionPending.textContent = "$" + tuitionPending;

  let cafPaid = 0;
  let cafPending = 0;
  cafeteriaPayments.forEach((p) => {
    if (p.status === "Pagado") cafPaid += p.amount;
    else cafPending += p.amount;
  });
  financeCafPaid.textContent = "$" + cafPaid;
  financeCafPending.textContent = "$" + cafPending;

  financeTuitionTableBody.innerHTML = "";
  tuitionPayments.forEach((t) => {
    const tr = document.createElement("tr");
    tr.appendChild(createElement("td", "", getStudentName(t.studentId)));
    tr.appendChild(createElement("td", "", t.month));
    tr.appendChild(createElement("td", "", "$" + t.amount));
    const tdStatus = document.createElement("td");
    const badge = document.createElement("span");
    badge.className =
      "badge " + (t.status === "Pagado" ? "badge-paid" : "badge-pending");
    badge.textContent = t.status;
    tdStatus.appendChild(badge);
    tr.appendChild(tdStatus);
    financeTuitionTableBody.appendChild(tr);
  });

  financeCafTableBody.innerHTML = "";
  cafeteriaPayments.forEach((p) => {
    const tr = document.createElement("tr");
    tr.appendChild(createElement("td", "", getStudentName(p.studentId)));
    tr.appendChild(createElement("td", "", p.date));
    tr.appendChild(createElement("td", "", p.item));
    tr.appendChild(createElement("td", "", "$" + p.amount));
    const tdStatus = document.createElement("td");
    const badge = document.createElement("span");
    badge.className =
      "badge " + (p.status === "Pagado" ? "badge-paid" : "badge-pending");
    badge.textContent = p.status;
    tdStatus.appendChild(badge);
    tr.appendChild(tdStatus);
    financeCafTableBody.appendChild(tr);
  });
}

// Eventos admin

function renderAdminEvents() {
  adminEventsList.innerHTML = "";
  schoolEvents.forEach((ev) => {
    const card = createElement("div", "event-card");
    const title = createElement("div", "timeline-title", ev.title);
    const meta = createElement(
      "div",
      "event-meta",
      "Fecha: " + ev.date + " · Grupos: " + ev.groups
    );
    const desc = createElement("div", "", ev.description);
    card.appendChild(title);
    card.appendChild(meta);
    card.appendChild(desc);
    adminEventsList.appendChild(card);
  });
}

// ---------------------------
// Dashboard Cafeteria
// ---------------------------

function initCafeteriaDashboard() {
  currentCafeteriaDay = cafeteriaDaySelect.value || "monday";
  loadCafeteriaDay(currentCafeteriaDay);
  renderCafeteriaOverview();

  cafeteriaDaySelect.addEventListener("change", () => {
    currentCafeteriaDay = cafeteriaDaySelect.value;
    loadCafeteriaDay(currentCafeteriaDay);
  });

  cafeteriaMenuForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const key = cafeteriaDaySelect.value;
    const info = cafeteriaMenu[key];
    if (!info) return;
    info.text = cafeteriaMenuText.value.trim();
    cafeteriaMenuMessage.classList.remove("hidden");
    setTimeout(() => cafeteriaMenuMessage.classList.add("hidden"), 2000);
    renderCafeteriaOverview();
    renderAdminCafeteria();
    renderAdminFinance();
  });
}

function loadCafeteriaDay(key) {
  const info = cafeteriaMenu[key];
  if (!info) return;
  cafeteriaMenuText.value = info.text || "";
}

function renderCafeteriaOverview() {
  cafeteriaMenuOverviewTableBody.innerHTML = "";
  Object.keys(cafeteriaMenu).forEach((key) => {
    const info = cafeteriaMenu[key];
    const tr = document.createElement("tr");
    tr.appendChild(createElement("td", "", info.label));
    tr.appendChild(createElement("td", "", info.text || ""));
    cafeteriaMenuOverviewTableBody.appendChild(tr);
  });
}

// Inicializacion

document.addEventListener("DOMContentLoaded", () => {
  // La app inicia en pantalla de login
});
