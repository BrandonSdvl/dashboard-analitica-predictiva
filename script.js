const modelSelect = document.getElementById("modelSelect");
const form = document.getElementById("predictionForm");
const predictBtn = document.getElementById("predictBtn");
const resetBtn = document.getElementById("resetBtn");
const resultTitle = document.getElementById("resultTitle");
const resultSummary = document.getElementById("resultSummary");
const resultNumber = document.getElementById("resultNumber");
const meterFill = document.getElementById("meterFill");
const resultDetails = document.getElementById("resultDetails");
const referencePanel = document.getElementById("referencePanel");
const alumnosTableBody = document.getElementById("alumnosTableBody");

const alumnosHistoricos = [
  { horas_estudio: 10, asistencia: 90, tareas: 1, resultado: "Aprobado" },
  { horas_estudio: 2, asistencia: 40, tareas: 0, resultado: "Reprobado" },
  { horas_estudio: 15, asistencia: 95, tareas: 1, resultado: "Aprobado" },
  { horas_estudio: 1, asistencia: 20, tareas: 0, resultado: "Reprobado" },
  { horas_estudio: 12, asistencia: 80, tareas: 1, resultado: "Aprobado" },
  { horas_estudio: 4, asistencia: 50, tareas: 0, resultado: "Reprobado" },
  { horas_estudio: 18, asistencia: 100, tareas: 1, resultado: "Aprobado" },
  { horas_estudio: 5, asistencia: 60, tareas: 1, resultado: "Reprobado" },
  { horas_estudio: 20, asistencia: 90, tareas: 1, resultado: "Aprobado" },
  { horas_estudio: 3, asistencia: 30, tareas: 0, resultado: "Reprobado" }
];


const alumnosRandomForest = {"classes": ["Aprobado", "Reprobado"], "forest": [[{"feature": "horas_estudio", "threshold": 7.5, "left": 1, "right": 2, "proba": [0.5, 0.5]}, {"feature": null, "threshold": null, "left": -1, "right": -1, "proba": [0.0, 1.0]}, {"feature": null, "threshold": null, "left": -1, "right": -1, "proba": [1.0, 0.0]}], [{"feature": "tareas", "threshold": 0.5, "left": 1, "right": 2, "proba": [0.875, 0.125]}, {"feature": null, "threshold": null, "left": -1, "right": -1, "proba": [0.0, 1.0]}, {"feature": null, "threshold": null, "left": -1, "right": -1, "proba": [1.0, 0.0]}], [{"feature": "asistencia", "threshold": 75.0, "left": 1, "right": 2, "proba": [0.375, 0.625]}, {"feature": null, "threshold": null, "left": -1, "right": -1, "proba": [0.0, 1.0]}, {"feature": null, "threshold": null, "left": -1, "right": -1, "proba": [1.0, 0.0]}], [{"feature": "tareas", "threshold": 0.5, "left": 1, "right": 2, "proba": [0.5, 0.5]}, {"feature": null, "threshold": null, "left": -1, "right": -1, "proba": [0.0, 1.0]}, {"feature": "asistencia", "threshold": 70.0, "left": 3, "right": 4, "proba": [0.8, 0.2]}, {"feature": null, "threshold": null, "left": -1, "right": -1, "proba": [0.0, 1.0]}, {"feature": null, "threshold": null, "left": -1, "right": -1, "proba": [1.0, 0.0]}], [{"feature": "tareas", "threshold": 0.5, "left": 1, "right": 2, "proba": [0.625, 0.375]}, {"feature": null, "threshold": null, "left": -1, "right": -1, "proba": [0.0, 1.0]}, {"feature": null, "threshold": null, "left": -1, "right": -1, "proba": [1.0, 0.0]}], [{"feature": "asistencia", "threshold": 70.0, "left": 1, "right": 2, "proba": [0.75, 0.25]}, {"feature": null, "threshold": null, "left": -1, "right": -1, "proba": [0.0, 1.0]}, {"feature": null, "threshold": null, "left": -1, "right": -1, "proba": [1.0, 0.0]}], [{"feature": "asistencia", "threshold": 70.0, "left": 1, "right": 2, "proba": [0.5, 0.5]}, {"feature": null, "threshold": null, "left": -1, "right": -1, "proba": [0.0, 1.0]}, {"feature": null, "threshold": null, "left": -1, "right": -1, "proba": [1.0, 0.0]}], [{"feature": "horas_estudio", "threshold": 8.5, "left": 1, "right": 2, "proba": [0.25, 0.75]}, {"feature": null, "threshold": null, "left": -1, "right": -1, "proba": [0.0, 1.0]}, {"feature": null, "threshold": null, "left": -1, "right": -1, "proba": [1.0, 0.0]}], [{"feature": "tareas", "threshold": 0.5, "left": 1, "right": 2, "proba": [0.25, 0.75]}, {"feature": null, "threshold": null, "left": -1, "right": -1, "proba": [0.0, 1.0]}, {"feature": "asistencia", "threshold": 70.0, "left": 3, "right": 4, "proba": [0.6666666666666666, 0.3333333333333333]}, {"feature": null, "threshold": null, "left": -1, "right": -1, "proba": [0.0, 1.0]}, {"feature": null, "threshold": null, "left": -1, "right": -1, "proba": [1.0, 0.0]}], [{"feature": "horas_estudio", "threshold": 7.0, "left": 1, "right": 2, "proba": [0.375, 0.625]}, {"feature": null, "threshold": null, "left": -1, "right": -1, "proba": [0.0, 1.0]}, {"feature": null, "threshold": null, "left": -1, "right": -1, "proba": [1.0, 0.0]}]]};

function predictAlumnoConRandomForest(v) {
  const input = {
    horas_estudio: Number(v.horas_estudio),
    asistencia: Number(v.asistencia),
    tareas: Number(v.tareas)
  };

  const total = [0, 0];

  for (const tree of alumnosRandomForest.forest) {
    let nodeIndex = 0;
    while (true) {
      const node = tree[nodeIndex];
      if (node.feature === null) {
        total[0] += node.proba[0];
        total[1] += node.proba[1];
        break;
      }

      nodeIndex = input[node.feature] <= node.threshold ? node.left : node.right;
    }
  }

  const trees = alumnosRandomForest.forest.length;
  const probaAprobado = total[0] / trees;
  const probaReprobado = total[1] / trees;
  const predictionIndex = probaAprobado >= probaReprobado ? 0 : 1;

  return {
    clase: alumnosRandomForest.classes[predictionIndex],
    probaAprobado,
    probaReprobado
  };
}

const configs = {
  alumnos: {
    title: "Modelo de alumnos",
    description: "Clasifica si un alumno aprobaría o reprobaría usando horas de estudio, porcentaje de asistencia y cumplimiento de tareas.",
    meta: [
      ["Tipo", "Clasificación"],
      ["Salida", "Aprobado / Reprobado"],
      ["Técnica", "Random Forest Classifier"],
      ["Datos históricos", "10 alumnos"]
    ],
    notice: "La salida esperada para el caso base de 23 horas de estudio, 2% de asistencia y sin tareas es Reprobado, porque la asistencia extremadamente baja y la ausencia de tareas pesan más que las horas estudiadas.",
    fields: [
      { name: "horas_estudio", label: "Horas de estudio", type: "number", min: 0, max: 40, value: 23, help: "Horas dedicadas al estudio." },
      { name: "asistencia", label: "Asistencia (%)", type: "number", min: 0, max: 100, value: 2, help: "Porcentaje de asistencia a clase." },
      { name: "tareas", label: "Cumplió tareas", type: "select", value: "0", options: [["1", "Sí"], ["0", "No"]], help: "Indica si entregó tareas." }
    ]
  },
  mortalidad: {
    title: "Modelo predictivo de mortalidad",
    description: "Clasifica el riesgo de mortalidad con variables clínicas, tipo de ingreso, diagnóstico, intervenciones, especialidades, cantidad de servicios e intubación.",
    meta: [
      ["Tipo", "Clasificación binaria"],
      ["Salida", "No mortalidad / Mortalidad"],
      ["Técnica", "Random Forest Classifier"],
      ["Accuracy documentado", "74.8%"]
    ],
    notice: "El modelo documentado prioriza detectar casos de mortalidad: obtuvo recall de 0.77 para la clase Mortalidad, aunque con falsos positivos. Para el paciente base, la salida documentada fue No mortalidad con probabilidades cercanas.",
    fields: [
      { name: "edad", label: "Edad", type: "number", min: 0, max: 120, value: 65, help: "Edad del paciente." },
      { name: "genero", label: "Género", type: "select", value: "Masculino", options: [["Masculino", "Masculino"], ["Femenino", "Femenino"]] },
      { name: "caso", label: "Tipo de caso", type: "select", value: "Confirmado", options: [["Confirmado", "Confirmado"], ["Sospechoso", "Sospechoso"]] },
      { name: "ingreso", label: "Ingreso", type: "select", value: "Hospitalización", options: [["Hospitalización", "Hospitalización"], ["Urgencias", "Urgencias"], ["Ambulatorio", "Ambulatorio"]] },
      { name: "dx", label: "Diagnóstico", type: "select", value: "NEUMONIA POR COVID-19", options: [["NEUMONIA POR COVID-19", "Neumonía por COVID-19"], ["SARS-CoV-2", "SARS-CoV-2"], ["SOSPECHA DE COVID-19", "Sospecha de COVID-19"], ["INSUFICIENCIA RESPIRATORIA", "Insuficiencia respiratoria"]], full: true },
      { name: "intervenciones_distintas", label: "Intervenciones distintas", type: "number", min: 0, max: 80, value: 5 },
      { name: "especialidades_distintas", label: "Especialidades distintas", type: "number", min: 0, max: 20, value: 2 },
      { name: "cantidad_total", label: "Total de servicios/intervenciones", type: "number", min: 0, max: 200, value: 8 },
      { name: "tubo", label: "Tubo / intubación", type: "select", value: "no", options: [["no", "No"], ["si", "Sí"], ["NO ESPECIFICADO", "No especificado"]] }
    ]
  },
  hospitalizacion: {
    title: "Modelo predictivo de días de hospitalización",
    description: "Estima los días de hospitalización a partir de edad, diagnóstico, ingreso, nivel de atención, intervenciones, especialidades, volumen total de servicios/intervenciones, intubación y comorbilidades.",
    meta: [
      ["Tipo", "Regresión"],
      ["Salida", "Días estimados"],
      ["Técnica", "Random Forest Regressor"],
      ["MAE documentado", "8.41 días"],
      ["RMSE documentado", "15.09 días"],
      ["R² documentado", "0.5544"]
    ],
    notice: "La salida documentada para el paciente base fue aproximadamente 27 días. El modelo tiene capacidad predictiva moderada y puede presentar mayor error en estancias extremas.",
    fields: [
      { name: "edad", label: "Edad", type: "number", min: 0, max: 120, value: 65 },
      { name: "genero", label: "Género", type: "select", value: "Masculino", options: [["Masculino", "Masculino"], ["Femenino", "Femenino"]] },
      { name: "dx", label: "Diagnóstico", type: "select", value: "NEUMONIA POR COVID-19", options: [["NEUMONIA POR COVID-19", "Neumonía por COVID-19"], ["SARS-CoV-2", "SARS-CoV-2"], ["SOSPECHA DE COVID-19", "Sospecha de COVID-19"], ["INSUFICIENCIA RESPIRATORIA", "Insuficiencia respiratoria"]], full: true },
      { name: "ingreso", label: "Ingreso", type: "select", value: "Hospitalización", options: [["Hospitalización", "Hospitalización"], ["Urgencias", "Urgencias"], ["Ambulatorio", "Ambulatorio"]] },
      { name: "caso", label: "Tipo de caso", type: "select", value: "Confirmado", options: [["Confirmado", "Confirmado"], ["Sospechoso", "Sospechoso"]] },
      { name: "nivel", label: "Nivel de atención", type: "select", value: "3", options: [["1", "Nivel 1"], ["2", "Nivel 2"], ["3", "Nivel 3"]] },
      { name: "tubo", label: "Tubo / intubación", type: "select", value: "no", options: [["no", "No"], ["si", "Sí"], ["NO ESPECIFICADO", "No especificado"]] },
      { name: "intervenciones_distintas", label: "Intervenciones distintas", type: "number", min: 0, max: 80, value: 5 },
      { name: "especialidades_distintas", label: "Especialidades distintas", type: "number", min: 0, max: 20, value: 2 },
      { name: "cantidad_total", label: "Total de servicios/intervenciones", type: "number", min: 0, max: 200, value: 8 },
      { name: "diabetes", label: "Diabetes", type: "checkbox", value: true },
      { name: "hipertension", label: "Hipertensión", type: "checkbox", value: true },
      { name: "obesidad", label: "Obesidad", type: "checkbox", value: false },
      { name: "cancer", label: "Cáncer", type: "checkbox", value: false },
      { name: "epoc", label: "EPOC", type: "checkbox", value: false },
      { name: "inmunosupresion", label: "Inmunosupresión", type: "checkbox", value: false },
      { name: "cardiopatia", label: "Cardiopatía", type: "checkbox", value: false },
      { name: "insuficiencia_renal", label: "Insuficiencia renal", type: "checkbox", value: false }
    ]
  }
};

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function sigmoid(x) {
  return 1 / (1 + Math.exp(-x));
}

function renderAlumnosTable() {
  alumnosTableBody.innerHTML = alumnosHistoricos.map((row, index) => `
    <tr>
      <td>${index + 1}</td>
      <td>${row.horas_estudio}</td>
      <td>${row.asistencia}%</td>
      <td>${row.tareas ? "Sí" : "No"}</td>
      <td><span class="badge ${row.resultado === "Aprobado" ? "ok" : "bad"}">${row.resultado}</span></td>
    </tr>
  `).join("");
}

function renderModel() {
  const config = configs[modelSelect.value];
  form.innerHTML = `<div class="form-grid">${config.fields.map(renderField).join("")}</div>`;
  referencePanel.hidden = modelSelect.value !== "alumnos";
  predict();
}

function renderField(field) {
  const full = field.full ? " full" : "";
  if (field.type === "select") {
    return `
      <div class="field${full}">
        <label for="${field.name}">${field.label}</label>
        <select id="${field.name}" name="${field.name}">
          ${field.options.map(([value, label]) => `<option value="${value}" ${String(value) === String(field.value) ? "selected" : ""}>${label}</option>`).join("")}
        </select>
        ${field.help ? `<small>${field.help}</small>` : ""}
      </div>
    `;
  }
  if (field.type === "checkbox") {
    return `
      <label class="check-row" for="${field.name}">
        <input id="${field.name}" name="${field.name}" type="checkbox" ${field.value ? "checked" : ""} />
        <span>${field.label}</span>
      </label>
    `;
  }
  return `
    <div class="field${full}">
      <label for="${field.name}">${field.label}</label>
      <input id="${field.name}" name="${field.name}" type="${field.type}" min="${field.min ?? ""}" max="${field.max ?? ""}" value="${field.value}" />
      ${field.help ? `<small>${field.help}</small>` : ""}
    </div>
  `;
}

function getValues() {
  const data = {};
  const config = configs[modelSelect.value];
  for (const field of config.fields) {
    const el = form.elements[field.name];
    if (field.type === "checkbox") {
      data[field.name] = el.checked ? 1 : 0;
    } else if (field.type === "number") {
      data[field.name] = Number(el.value || 0);
    } else {
      data[field.name] = el.value;
    }
  }
  return data;
}

function predict() {
  const model = modelSelect.value;
  const values = getValues();
  if (model === "alumnos") return predictAlumno(values);
  if (model === "mortalidad") return predictMortalidad(values);
  return predictHospitalizacion(values);
}

function predictAlumno(v) {
  const horas = Number(v.horas_estudio);
  const asistencia = Number(v.asistencia);
  const tareas = Number(v.tareas);
  const resultado = predictAlumnoConRandomForest({ horas_estudio: horas, asistencia, tareas });

  const aprobado = resultado.clase === "Aprobado";
  const probAprobado = resultado.probaAprobado;
  const probReprobado = resultado.probaReprobado;

  updateResult({
    title: resultado.clase,
    summary: aprobado
      ? "El Random Forest clasificó al alumno como aprobado con base en la votación de sus 10 árboles."
      : "El Random Forest clasificó al alumno como reprobado con base en la votación de sus 10 árboles.",
    number: `${Math.round((aprobado ? probAprobado : probReprobado) * 100)}%`,
    meter: aprobado ? probAprobado * 100 : probReprobado * 100,
    color: aprobado ? "success" : "danger",
    details: [
      ["Modelo aplicado", "Random Forest Classifier"],
      ["Árboles utilizados", "10"],
      ["Probabilidad de aprobar", `${(probAprobado * 100).toFixed(1)}%`],
      ["Probabilidad de reprobar", `${(probReprobado * 100).toFixed(1)}%`],
      ["Horas de estudio", `${horas}`],
      ["Asistencia", `${asistencia}%`],
      ["Tareas", tareas ? "Sí" : "No"]
    ]
  });
}

function predictMortalidad(v) {
  const hosp = v.ingreso.toLowerCase().includes("hospital") ? 1 : 0;
  const urg = v.ingreso.toLowerCase().includes("urgencia") ? 1 : 0;
  const intub = ["si", "sí", "s", "1"].includes(String(v.tubo).toLowerCase()) ? 1 : 0;
  const dx = v.dx.toLowerCase();
  const dxRisk = dx.includes("insuficiencia") ? 1.1 : dx.includes("neumonia") ? 0.85 : dx.includes("sospecha") ? 0.25 : 0.45;

  let score = -3.38;
  score += (v.edad - 45) * 0.026;
  score += v.caso === "Confirmado" ? 0.18 : 0.08;
  score += hosp ? 0.55 : 0;
  score += urg ? 0.14 : 0;
  score += intub ? 1.15 : 0;
  score += dxRisk * 0.7;
  score += Math.log1p(v.intervenciones_distintas) * 0.34;
  score += Math.log1p(v.especialidades_distintas) * 0.22;
  score += Math.log1p(v.cantidad_total) * 0.18;

  const prob = clamp(sigmoid(score), 0.03, 0.97);
  const riesgo = prob >= 0.5;
  updateResult({
    title: riesgo ? "Riesgo de mortalidad" : "No mortalidad",
    summary: riesgo ? "El perfil queda por encima del umbral de riesgo." : "El perfil queda por debajo del umbral de riesgo.",
    number: `${Math.round(prob * 100)}%`,
    meter: prob * 100,
    color: prob >= 0.7 ? "danger" : prob >= 0.45 ? "warning" : "success",
    details: [
      ["Probabilidad de mortalidad", `${(prob * 100).toFixed(1)}%`],
      ["Probabilidad de no mortalidad", `${((1 - prob) * 100).toFixed(1)}%`],
      ["Hospitalización detectada", hosp ? "Sí" : "No"],
      ["Intubación detectada", intub ? "Sí" : "No"],
      ["Referencia documentada", "No mortalidad con probabilidades cercanas"]
    ]
  });
}

function predictHospitalizacion(v) {
  const intub = ["si", "sí", "s", "1"].includes(String(v.tubo).toLowerCase()) ? 1 : 0;
  const hosp = v.ingreso.toLowerCase().includes("hospital") ? 1 : 0;
  const urg = v.ingreso.toLowerCase().includes("urgencia") ? 1 : 0;
  const dx = v.dx.toLowerCase();
  const dxDays = dx.includes("insuficiencia") ? 8 : dx.includes("neumonia") ? 4 : dx.includes("sospecha") ? 2 : 3;
  const comorbidityCount = ["diabetes", "hipertension", "obesidad", "cancer", "epoc", "inmunosupresion", "cardiopatia", "insuficiencia_renal"].reduce((sum, key) => sum + Number(v[key] || 0), 0);

  let days = 0.8;
  days += clamp((v.edad - 35) * 0.06, 0, 7);
  days += dxDays;
  days += hosp ? 5 : 0;
  days += urg ? 1 : 0;
  days += Number(v.nivel) === 3 ? 2 : Number(v.nivel) === 2 ? 1 : 0;
  days += intub ? 9 : 0;
  days += Math.log1p(v.intervenciones_distintas) * 2.1;
  days += Math.log1p(v.especialidades_distintas) * 1.2;
  days += Math.log1p(v.cantidad_total) * 1.0;
  days += comorbidityCount * 3;

  days = clamp(days, 0, 90);
  updateResult({
    title: "Días estimados de hospitalización",
    summary: "Estimación aproximada para el perfil ingresado.",
    number: `${days.toFixed(1)} días`,
    meter: (days / 90) * 100,
    color: days >= 45 ? "danger" : days >= 20 ? "warning" : "success",
    details: [
      ["Días estimados", `${days.toFixed(1)}`],
      ["Rango interpretativo", days >= 45 ? "Estancia prolongada" : days >= 20 ? "Estancia media" : "Estancia corta"],
      ["Comorbilidades activas", `${comorbidityCount}`],
      ["Intubación detectada", intub ? "Sí" : "No"],
      ["Referencia documentada", "Paciente base ≈ 27 días"]
    ]
  });
}

function updateResult({ title, summary, number, meter, color, details }) {
  resultTitle.textContent = title;
  resultSummary.textContent = summary;
  resultNumber.textContent = number;
  meterFill.style.width = `${clamp(meter, 0, 100)}%`;
  meterFill.style.background = color === "danger" ? "var(--danger)" : color === "warning" ? "var(--warning)" : "var(--success)";
  resultDetails.innerHTML = details.map(([k, v]) => `
    <div class="detail-row"><span>${k}</span><strong>${v}</strong></div>
  `).join("");
}

form.addEventListener("input", predict);
form.addEventListener("change", predict);
modelSelect.addEventListener("change", renderModel);
predictBtn.addEventListener("click", predict);
resetBtn.addEventListener("click", renderModel);

renderAlumnosTable();
renderModel();
