# Submission Guide — Frigga Cloud Labs PM Challenge

**Candidate:** Botta Navya  
**Position:** Product Management Intern  

## 1. Before Submitting to Frigga Cloud Labs

1. **Complete Hands-On Code0 Testing (`documentation/14_Code0_Usage_Reflection.md`):**
   - Launch VS Code and open the **CodeZero** (`frigga.code0`) Activity Bar icon.
   - Sign in with your Frigga account and ensure at least one coding CLI (`claude`, `codex`, `copilot`, or `cursor-agent`) or an OpenRouter key is connected.
   - Run the 5 real scenarios listed in `documentation/14_Code0_Usage_Reflection.md`.
   - Replace every `[TO BE COMPLETED AFTER ACTUAL CODE0 TESTING]` marker with your real prompts, observed outputs, and saved screenshots inside `assets/screenshots/`.
2. **Regenerate the Consolidated PDF (after filling in reflection notes):**
   ```bash
   npm run generate:pdf
   ```
   This updates `submission/FINAL_SUBMISSION.pdf` automatically with your updated reflection section.
3. **Verify Production Build & GitHub Link:**
   - Run `npm run build` to confirm zero build errors.
   - Ensure your public GitHub repository URL is included in your final email/portal submission alongside `submission/FINAL_SUBMISSION.pdf`.

## 2. Included Deliverables Summary
- **Interactive Portal:** `npm run dev` (17 responsive pages).
- **Editable Markdown Suite:** `documentation/01_*.md` through `15_*.md`.
- **Consolidated PDF:** `submission/FINAL_SUBMISSION.pdf`.
- **Submission Checklist:** `submission/FINAL_SUBMISSION_CHECKLIST.md`.
