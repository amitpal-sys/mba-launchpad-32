# Tab 3: Learning Hub (Moodle) — Scope, Pages, and Hour Estimates

This document translates the Tab 3 "Learning Hub" spec into Moodle implementation components:
- What is prebuilt vs customizable vs custom-build
- What pages/screens are needed (learner + admin)
- Minimum/typical estimates in **hours**

## Assumptions (for estimates)
- 1 experienced Moodle developer using AI assistance for code scaffolding and documentation (still requires real QA).
- Moodle already installed and accessible; media storage/CDN decisions available.
- Target UX matches the spec: cards, modals, toasts, progress visuals.
- Recommendation logic is **rule-based** (not analytics/ML/AI) unless explicitly stated.
- "Learning time" can be either:
  - **Demo/Static** (shown value), or
  - **Computed** (approximate via logs/SCORM/xAPI; more work)

---

## 1) Feature coverage (prebuilt vs customizable vs custom)

Legend:
- **Core**: Moodle core feature
- **Customizable**: theme/config + small glue code (theme JS/CSS, blocks, minor local plugin)
- **Custom**: dedicated plugin(s) and significant logic

| Feature | Core | Customizable | Custom | Notes |
|---|:---:|:---:|:---:|---|
| Tabs header navigation |  | ✅ |  | Theme templates or a local plugin page |
| Fade animation when switching tabs |  | ✅ |  | Theme JS/CSS |
| Toast notifications (top-right, slide-in, 3s dismiss) | ⚠️ | ✅ |  | Core notifications exist; exact toast UX is theme JS |
| Bell click → toast “You have 3 new updates” | ⚠️ | ✅ |  | Can be demo toast or tied to real notification count |
| Avatar click → toast “Profile settings” | ⚠️ | ✅ |  | Typically you keep core menu; toast is demo UX |
| Modals: X close + overlay click-to-close | ⚠️ | ✅ |  | Reuse Moodle modal patterns; customize |
| Video Bytes card grid + duration badge + hover overlay |  | ✅ |  | Needs a data model for videos + durations |
| Video card click → modal player |  | ✅ | ⚠️ | Theme JS works; a dedicated library plugin is cleaner for scale/search |
| Video modal: play/pause, seek, time display |  | ✅ |  | HTML5 video + custom controls |
| Audio Bytes card grid + duration + hover |  | ✅ |  | Needs audio data model + durations |
| Audio card click → modal player |  | ✅ | ⚠️ | Theme JS works; plugin cleaner for scale |
| Audio waveform visualization (animated, pauses on pause) |  | ⚠️ | ✅ | Typically requires waveform JS library + integration |
| Personalized stats cards |  | ✅ |  | Usually a dashboard **block** or local plugin page |
| Modules completed count | ✅ | ✅ |  | From activity/course completion |
| Learning time (hours) |  | ⚠️ | ✅ | Accurate time is hard; logs/SCORM/xAPI approaches |
| CME credits totals |  | ✅ | ⚠️ | Custom fields + aggregation; auditable CME rules are custom |
| Certifications count | ⚠️ | ✅ | ⚠️ | Badges core; certificates often via plugin; display is custom |
| Goal progress bar (animated) |  | ✅ | ⚠️ | If calculated from plan/program, complexity increases |
| Milestones list (✓ / upcoming) | ⚠️ | ✅ | ⚠️ | UI custom; can map to completion/competency/program state |
| Module cards status + progress % | ⚠️ | ✅ | ⚠️ | Depends on how modules are modeled (course vs section vs program) |
| Recommended cards UI (progress ring, CME badge) |  | ✅ |  | UI is easy once data exists |
| Recommendations logic (rule-based) |  | ✅ | ⚠️ | Role/cohort/department rules; curated lists |
| Module modal (objectives, checklist, buttons) | ⚠️ | ⚠️ | ✅ | Exact UX (modal + checklist mapping + actions) usually needs plugin glue |
| Continue learning deep link | ⚠️ | ⚠️ | ✅ | “Next incomplete activity” often needs custom logic |
| Add to plan (one-click UX) | ⚠️ | ⚠️ | ✅ | Core plans exist; this UX typically needs a custom page/API |
| Evidence transparency (citations + GRADE cards) |  |  | ✅ | Custom activity/plugin + governance |
| Workflow integrations (ONTOP/Newbornwhocc/POCQI) |  | ⚠️ | ✅ | SSO/LTI/APIs; depends on external systems |

---

## 2) Required pages/screens to implement this cleanly

### Learner-facing pages/screens (recommended)
1. **Learning Hub landing (Tab 3)**
   - Contains: Video Bytes, Audio Bytes, Personalized Plan summary, Recommended for You.
2. **All Videos (listing)**
   - Filter/search/sort; shows all video bytes; optional tags (sepsis/resp/nutrition).
3. **All Audio (listing)**
   - Filter/search/sort; shows all audio bytes; optional tags.
4. **All Recommendations (listing)**
   - Expanded list; filter by specialty/role; show progress/CME/duration.
5. **My Learning Plan (detail)**
   - Milestones timeline; module cards; goal progress; “add/remove module” actions.
6. **Module detail page (non-modal fallback)**
   - Required for accessibility and deep links (mobile, sharing links).
7. **CME transcript page**
   - Earned credits; downloadable certificate/summary export (if needed).
8. **Certifications/Badges page**
   - Earned badges/certificates; next requirements.

### Admin-facing pages/screens (recommended)
1. **Video Bytes admin**
   - Create/edit video items (title, description, duration, URL/file, tags, visibility).
2. **Audio Bytes admin**
   - Create/edit audio items (same fields); waveform settings (optional).
3. **Module metadata admin**
   - Duration, CME credits, objectives, topics checklist definitions, tags.
4. **Recommendation rules admin**
   - Rule builder (cohort/role/department/completion-based) and priority ordering.
5. **Goal/Milestone configuration**
   - Define quarterly goals, milestone mapping to modules/completions.
6. **Reporting admin**
   - Completion reports; CME totals; learning time calculation method + parameters.
7. **Integration settings**
   - SSO/LTI/API keys; webhooks; audit logging.

> Note: Some of these pages can be implemented as Moodle **Blocks** and **Reports** instead of full pages, but pages are usually clearer for a “Hub” product UX.

---

## 3) Hours estimate (by major task + included sub-tasks)

Ranges shown as **minimum → typical** hours.

| Major task | What falls inside | Hours (min → typical) |
|---|---|---:|
| 1) Learning Hub UI foundation | Tabs + fade, toast system, modal base, responsive layout | 12 → 20 |
| 2) Video Bytes | Card grid + hover + duration badge, video modal player (play/seek/time), “View all” toast, sample 4 videos | 18 → 30 |
| 3) Audio Bytes (basic) | Card grid + hover + duration, audio modal (play/seek/time), “View all” toast, sample 4 audios | 14 → 24 |
| 4) Audio waveform (advanced) | Waveform viz + pause/seek sync + fallback | 16 → 32 |
| 5) Personalized Learning Plan (UI + basic metrics) | Stats cards UI, goal bar (animated), milestones UI, module cards with % | 24 → 44 |
| 6) Recommended for You (rule-based) + Module modal | Rec cards + progress ring + CME badge, module modal (objectives, checklist UI), view-all toast, rule engine | 28 → 56 |
| 7) Actions (minimum) | Start/Continue (simple routing), Add to plan (simple/save/enroll), permissions | 12 → 24 |
| 8) Data model + admin setup | Custom fields, tagging, content entry workflow, basic admin screens/config | 8 → 16 |
| 9) QA + accessibility (minimum) | Mobile + major browsers, keyboard/modal focus, media edge cases | 16 → 32 |
| 10) Deployment + docs | Install/upgrade notes, admin guide, handover | 6 → 12 |

### Totals (AI-assisted)
- **Minimum total (WITH waveform)**: **170 hours**
- **Typical total (WITH waveform)**: **322 hours**
- **Minimum total (WITHOUT waveform)**: **154 hours**
- **Typical total (WITHOUT waveform)**: **290 hours**

---

## 4) Optional “Phase 2/3” items (hours)

| Optional capability | When you need it | Hours (min → typical) |
|---|---|---:|
| Computed learning time (8.5 hrs as real metric) | If you need defensible “time spent learning” | 24 → 80 |
| Auditable CME accounting (rules + exports) | If CME must be audit-ready | 60 → 140 |
| Evidence transparency (citations + GRADE cards) | If AI responses require structured citations + quality | 80 → 220 |
| Analytics/AI recommendations | If “Recommended for you” must be ML/AI-driven | 80 → 280 |
| External workflow integrations | If you must connect ONTOP/Newbornwhocc/POCQI | 80 → 320 |

---

## 5) Downloadables included in this folder
- This Markdown file (human-readable)
- A CSV version of the major-task estimate table (for Excel/Sheets)

