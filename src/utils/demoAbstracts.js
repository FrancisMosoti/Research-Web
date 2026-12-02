export const demoAdminSessionKey = "tvetcdacc-demo-admin";

const storageKey = "tvetcdacc-demo-abstracts";

const sampleAbstracts = [
  {
    id: "sample-001",
    title: "Industry Partnerships for Competency-Based TVET Curriculum",
    author: "Demo Author One",
    email: "author.one@example.org",
    phone: "+254 700 000 001",
    institution: "Demo Technical Institute",
    city: "Nairobi",
    country: "Kenya",
    category: "Curriculum Development",
    summary:
      "This study examines how structured industry partnerships can inform competency-based curriculum design. It reviews employer consultations and curriculum feedback to identify practical approaches for improving labour-market alignment. Findings highlight the value of recurring collaboration between training institutions and employers.",
    fileName: "industry-partnerships.pdf",
    submittedAt: "2026-11-25T09:30:00.000Z",
    status: "Pending review",
  },
  {
    id: "sample-002",
    title: "Digital Assessment Tools for TVET Certification",
    author: "Demo Author Two",
    email: "author.two@example.org",
    phone: "+254 700 000 002",
    institution: "Demo Skills College",
    city: "Mombasa",
    country: "Kenya",
    category: "Innovation and Digital Transformation",
    summary:
      "The research explores digital tools used to support competency-based assessment and certification. Interviews with instructors and assessors identified opportunities to improve consistency, feedback and access to assessment records. The study recommends piloting accessible tools alongside assessor training.",
    fileName: "digital-assessment.doc",
    submittedAt: "2026-11-27T13:15:00.000Z",
    status: "Under review",
  },
  {
    id: "sample-003",
    title: "Inclusive Entrepreneurship Training in TVET",
    author: "Demo Author Three",
    email: "author.three@example.org",
    phone: "+254 700 000 003",
    institution: "Demo Vocational Centre",
    city: "Kisumu",
    country: "Kenya",
    category: "Inclusive TVET and Entrepreneurship",
    summary:
      "This paper considers approaches to making entrepreneurship training more inclusive for diverse TVET learners. A review of programme activities and learner feedback points to the importance of accessible learning materials, practical projects and local business mentorship.",
    fileName: "",
    submittedAt: "2026-11-29T08:45:00.000Z",
    status: "Pending review",
  },
];

export function getDemoAbstracts() {
  const savedRecords = localStorage.getItem(storageKey);

  if (savedRecords === null) {
    localStorage.setItem(storageKey, JSON.stringify(sampleAbstracts));
    return sampleAbstracts;
  }

  const records = JSON.parse(savedRecords);
  if (!Array.isArray(records)) {
    throw new Error("Saved demo abstracts are not in the expected format.");
  }
  return records;
}

function saveDemoAbstracts(records) {
  localStorage.setItem(storageKey, JSON.stringify(records));
}

export function createDemoAbstract(abstract) {
  const record = {
    ...abstract,
    id: `submission-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    submittedAt: new Date().toISOString(),
    status: "Pending review",
  };
  const records = [record, ...getDemoAbstracts()];
  saveDemoAbstracts(records);
  return records;
}

export function updateDemoAbstract(id, changes) {
  const records = getDemoAbstracts();
  if (!records.some((record) => record.id === id)) {
    throw new Error("The abstract could not be found.");
  }

  const updatedRecords = records.map((record) =>
    record.id === id ? { ...record, ...changes } : record,
  );
  saveDemoAbstracts(updatedRecords);
  return updatedRecords;
}

export function deleteDemoAbstract(id) {
  const records = getDemoAbstracts();
  if (!records.some((record) => record.id === id)) {
    throw new Error("The abstract could not be found.");
  }

  const updatedRecords = records.filter((record) => record.id !== id);
  saveDemoAbstracts(updatedRecords);
  return updatedRecords;
}

function escapeHtml(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function wrapText(value, width = 78) {
  const words = String(value || "").split(/\s+/).filter(Boolean);
  const lines = [];
  let line = "";

  words.forEach((word) => {
    if (line && `${line} ${word}`.length > width) {
      lines.push(line);
      line = word;
    } else {
      line = line ? `${line} ${word}` : word;
    }
  });

  if (line) lines.push(line);
  return lines;
}

function createPdfBlob(record) {
  const lines = [
    ...wrapText(`Abstract: ${record.title}`),
    ...wrapText(`Author: ${record.author}`),
    ...wrapText(`Email: ${record.email}`),
    ...wrapText(
      `Affiliation: ${record.institution}, ${record.city}, ${record.country}`,
    ),
    ...wrapText(`Category: ${record.category}`),
    "",
    "Abstract summary:",
    ...wrapText(record.summary),
  ].slice(0, 42);
  const pdfText = lines
    .map(
      (line, index) =>
        `${index === 0 ? "50 755 Td\n" : "0 -16 Td\n"}(${String(line)
          .replace(/[^\x20-\x7E]/g, "?")
          .replace(/([\\()])/g, "\\$1")}) Tj`,
    )
    .join("\n");
  const stream = `BT\n/F1 11 Tf\n${pdfText}\nET\n`;
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    `<< /Length ${new TextEncoder().encode(stream).length} >>\nstream\n${stream}endstream`,
  ];

  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach((object, index) => {
    offsets.push(new TextEncoder().encode(pdf).length);
    pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
  });

  const crossReferenceOffset = new TextEncoder().encode(pdf).length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  offsets.slice(1).forEach((offset) => {
    pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
  });
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${crossReferenceOffset}\n%%EOF`;
  return new Blob([pdf], { type: "application/pdf" });
}

function createWordBlob(record) {
  const html = `<!doctype html><html><head><meta charset="utf-8"></head><body><h1>${escapeHtml(record.title)}</h1><p><strong>Author:</strong> ${escapeHtml(record.author)}</p><p><strong>Email:</strong> ${escapeHtml(record.email)}</p><p><strong>Affiliation:</strong> ${escapeHtml(record.institution)}, ${escapeHtml(record.city)}, ${escapeHtml(record.country)}</p><p><strong>Category:</strong> ${escapeHtml(record.category)}</p><h2>Abstract summary</h2><p>${escapeHtml(record.summary)}</p></body></html>`;
  return new Blob([html], { type: "application/msword" });
}

export function downloadDemoAbstract(record) {
  const baseName = (record.fileName || "abstract")
    .replace(/\.[^.]+$/, "")
    .replace(/[<>:"/\\|?*\x00-\x1F]/g, "-");
  const isPdf = record.fileName?.toLowerCase().endsWith(".pdf");
  const extension = isPdf ? "pdf" : "doc";
  const blob = isPdf ? createPdfBlob(record) : createWordBlob(record);
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = `${baseName}-demo.${extension}`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
