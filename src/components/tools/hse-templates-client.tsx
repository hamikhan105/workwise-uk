"use client";

import React, { useState } from "react";
import { Download, Printer } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TemplateItem {
  id: string;
  title: string;
  category: string;
  content: string;
}

const TEMPLATES: TemplateItem[] = [
  {
    id: "tbt",
    title: "Daily Toolbox Talk (TBT) Briefing & Attendance Sheet",
    category: "Pre-Shift Safety",
    content: `# DAILY TOOLBOX TALK (TBT) RECORD
Project / Site Name: ___________________________   Date: ____ / ____ / 202__
Contractor / Subcontractor: ____________________   Location / Zone: ________________
Briefing Conducted By (Name & Title): _____________________________________________
Topic Discussed: __________________________________________________________________

KEY HAZARDS & CONTROLS BRIEFED:
1. Primary Task Hazard: ___________________________________________________________
2. Required PPE & Permit(s): ______________________________________________________
3. Emergency Assembly Point & First Aider: ________________________________________
4. Stop Work Authority Reminder: Every worker has the authority and duty to stop unsafe work.

ATTENDANCE REGISTER:
| # | Full Name | Trade / Role | ID / Badge No. | Signature |
|---|-----------|--------------|----------------|-----------|
| 1 |           |              |                |           |
| 2 |           |              |                |           |
| 3 |           |              |                |           |
| 4 |           |              |                |           |
| 5 |           |              |                |           |

Supervisor Sign-Off: __________________________   HSE Review: _____________________`,
  },
  {
    id: "ptw",
    title: "Permit to Work (PTW) Pre-Issue Checklist",
    category: "High-Risk Authorization",
    content: `# PERMIT TO WORK (PTW) AUTHORIZATION SHEET
Permit Type: [ ] Hot Work  [ ] Confined Space  [ ] Excavation  [ ] Working at Height  [ ] Electrical LOTO
Permit No.: PTW-________   Valid From: ____________   Valid To: ____________ (Max 1 Shift)
Exact Work Location & Equipment Tag: ______________________________________________
Performing Authority (Receiver): __________________   Area Authority (Issuer): _______________

PRE-WORK VERIFICATION CHECKLIST:
[ ] Task-specific JSA / Risk Assessment attached and briefed to crew
[ ] LOTO / Mechanical / Electrical isolations verified and zero-energy tested
[ ] Calibrated 4-Gas Test completed (O2: ____% | LEL: ____% | H2S: ____ppm | CO: ____ppm)
[ ] Fire extinguisher, fire blanket & dedicated Fire Watcher stationed (Hot Work)
[ ] Exclusion zone barricaded & SIMOPS conflicts cleared with adjacent crews
[ ] Emergency rescue plan & standby equipment verified

CLOSE-OUT & HANDBACK:
[ ] Work completed / suspended safely   [ ] Area clean & fire watch completed (min 30–60 min)
Issuer Signature: ________________________   Receiver Signature: ________________________`,
  },
  {
    id: "jsa",
    title: "Job Safety Analysis (JSA) Worksheet",
    category: "Hazard Control",
    content: `# JOB SAFETY ANALYSIS (JSA) WORKSHEET
Job / Task Title: ________________________________   Date: ____ / ____ / 202__
Location: ________________________________________   Prepared By: ____________________
Required PPE: [ ] Hard Hat  [ ] Safety Boots  [ ] Hi-Vis  [ ] Glasses  [ ] Gloves  [ ] Harness

| Step # | Sequence of Basic Job Steps | Potential Hazards | Recommended Controls (Hierarchy of Controls) | Responsible Person |
|--------|-----------------------------|-------------------|----------------------------------------------|--------------------|
| 1      |                             |                   |                                              |                    |
| 2      |                             |                   |                                              |                    |
| 3      |                             |                   |                                              |                    |
| 4      |                             |                   |                                              |                    |

Reviewed & Approved By (HSE Engineer): ____________________  Date: _______________`,
  },
  {
    id: "incident",
    title: "Incident & Near-Miss Investigation Report",
    category: "ISO 45001 Clause 10.2",
    content: `# INCIDENT / NEAR-MISS INVESTIGATION REPORT
Report Ref.: INC-________   Date & Time of Event: _________________________________
Classification: [ ] Near Miss  [ ] First Aid  [ ] Medical Treatment  [ ] LTI  [ ] Property Damage  [ ] Environmental
Location / Site Zone: _____________________________________________________________

1. FACTUAL DESCRIPTION OF WHAT HAPPENED:
___________________________________________________________________________________

2. IMMEDIATE CONTAINMENT ACTIONS TAKEN:
___________________________________________________________________________________

3. ROOT CAUSE ANALYSIS (5-Whys):
- Immediate Cause (Unsafe Act / Condition): _______________________________________
- Underlying / System Root Cause: _________________________________________________

4. CORRECTIVE & PREVENTIVE ACTIONS (CAPA):
| Action Item | Owner | Target Date | Verification Evidence | Status |
|-------------|-------|-------------|-----------------------|--------|
| 1.          |       |             |                       | Open   |
| 2.          |       |             |                       | Open   |

Investigator Signature: _______________________   HSE Manager Approval: _______________`,
  },
  {
    id: "rams",
    title: "Method Statement (RAMS) Structure Outline",
    category: "Client Submission",
    content: `# RISK ASSESSMENT & METHOD STATEMENT (RAMS) OUTLINE
Document No.: RAMS-________   Rev.: 00   Project: _________________________________

1. PURPOSE & SCOPE OF WORK
   - Define exact work package, drawings referenced, and site boundaries.
2. APPLICABLE STANDARDS & REGULATIONS
   - Reference local GCC authority codes (OSHAD / QCS / Aramco CSM / Civil Defence) & ISO 45001.
3. ROLES, RESPONSIBILITIES & COMPETENCY
   - Project Manager, Site Engineer, Lifting Supervisor, HSE Officer, Trained Operatives.
4. PLANT, EQUIPMENT & MATERIALS
   - Attach valid third-party inspection & calibration certificates + SDS/COSHH sheets.
5. STEP-BY-STEP SAFE WORK METHODOLOGY
   - Mobilization → Permit verification → Execution sequence → Inspection hold points → Housekeeping.
6. EMERGENCY RESPONSE & RESCUE PLAN
   - Nearest clinic/hospital, site emergency contact, muster point, spill kit, rescue team.
7. ATTACHMENTS
   - Task-specific 5×5 Risk Assessment, Lift Plan (if applicable), Training Certificates.`,
  },
];

export function HseTemplatesClient() {
  const [selectedId, setSelectedId] = useState(TEMPLATES[0].id);
  const current = TEMPLATES.find((t) => t.id === selectedId) ?? TEMPLATES[0];
  const [editableText, setEditableText] = useState(current.content);

  const handleSelect = (item: TemplateItem) => {
    setSelectedId(item.id);
    setEditableText(item.content);
  };

  const handleDownload = () => {
    const blob = new Blob([editableText], { type: "text/markdown;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `gulf-opportunities-${current.id}-template.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <aside className="no-print space-y-2 lg:col-span-4">
        {TEMPLATES.map((tpl) => (
          <button
            key={tpl.id}
            type="button"
            onClick={() => handleSelect(tpl)}
            className={`w-full rounded-md border p-4 text-left transition-colors ${
              tpl.id === selectedId
                ? "border-maroon bg-maroon text-white shadow-sm"
                : "border-maroon/25 bg-maroon-light/60 text-maroon hover:border-maroon hover:bg-maroon/10 dark:border-maroon-soft/35 dark:bg-maroon/20 dark:text-[#F9D6DD]"
            }`}
          >
            <p
              className={`font-mono text-[10px] uppercase tracking-wider ${
                tpl.id === selectedId ? "text-white/80" : "text-maroon/80 dark:text-[#F9D6DD]/80"
              }`}
            >
              {tpl.category}
            </p>
            <p className="mt-1 text-sm font-semibold">{tpl.title}</p>
          </button>
        ))}
      </aside>

      <section className="space-y-4 rounded-md border border-hairline/20 bg-surface p-6 lg:col-span-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline/15 pb-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
              {current.category} · Free Open Template
            </p>
            <h2 className="mt-1 text-xl font-semibold text-ink">{current.title}</h2>
          </div>
          <div className="no-print flex gap-2">
            <Button type="button" variant="outline" size="sm" onClick={handleDownload}>
              <Download className="h-3.5 w-3.5" aria-hidden="true" /> Download (.md)
            </Button>
            <Button type="button" variant="primary" size="sm" onClick={() => window.print()}>
              <Printer className="h-3.5 w-3.5" aria-hidden="true" /> Print / Save PDF
            </Button>
          </div>
        </div>

        <label htmlFor="template-editor" className="no-print block text-xs text-ink-muted">
          Customize project name, dates, and items directly below before printing or downloading:
        </label>
        <textarea
          id="template-editor"
          rows={22}
          value={editableText}
          onChange={(e) => setEditableText(e.target.value)}
          className="cv-print-sheet w-full rounded border border-hairline/25 bg-canvas p-4 font-mono text-xs leading-relaxed text-ink"
        />
      </section>
    </div>
  );
}
