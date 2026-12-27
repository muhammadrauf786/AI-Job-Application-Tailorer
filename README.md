# AI Job Application Tailorer: Resume Gap Sketch, Honest Limits

A Manifest V3 Chrome extension sketch: a saved master resume is compared with text extracted from the active tab, and a language model suggests three missing keywords and three tailored bullet points. A tailoring tool you can trust with a real application is not yet built.

Write-up with honest limits: https://muhammadrauf.com/ai-job-application-tailorer-resume-gap-analysis/

## Honest scope first

This is an educational sketch. Read this before using it on a real application. Never submit experience you do not have.

- Extraction tries four generic selectors, then falls back to the whole visible page, trimmed to the first 2000 words. The first match can be a company blurb or related card, and the fallback can spend its budget on navigation before the requirements appear. No preview, manual selection, title, company, or role record.
- LinkedIn and Indeed are named in the old README, but no selector is tested against either and there are no fixtures. Job board markup changes often.
- The master resume and API key are stored plain in extension local storage and written back into the popup. No validation, clear, export, version, or delete control. Saving empty fields still shows Saved.
- Save Settings and Analyze are separate. Analysis reads stored values, so unsaved edits to the resume or key are silently ignored while the new text sits on screen.
- The full resume and extracted page text are sent together to a third party model. No contact redaction, skills only mode, length limit, token estimate, cost display, timeout, or cancel control.
- The prompt asks for three missing keywords and three bullets. Nothing maps a bullet to quoted resume evidence, and have it, touched it, and lack it are never separated. Invented metrics and skills are unchecked. There is no ATS score, keyword state list, or synonym handling.
- The reply is free text inserted into the popup as raw HTML, and error messages get the same treatment. Job description text can steer the model, and markup can render in the popup.
- No copy button, save per job, history, diff, or export. Close the popup and the analysis is gone. Repeated clicks repeat the full send and cost.
- The manifest declares no host permission for the model endpoint, injection errors are never checked, and restricted pages fail into the same could not extract message. Older hardcoded model, response shape trusted, duplicate listeners can accumulate.
- Dummy eleven byte icon, no tests.
- Good points: activeTab and scripting mean a page is read only on click, a visible hallucination warning in the popup, a two thousand word trim, a missing settings error, and a disabled button while analysing.

## Installation

```bash
git clone https://github.com/muhammadrauf786/AI-Job-Application-Tailorer.git
cd AI-Job-Application-Tailorer
# Open the extensions page in Chrome, enable Developer mode,
# choose Load unpacked, and select this folder.
```

## Usage

Save a valid key and master resume first, open a posting, then click Analyze JD and Suggest Tweaks. Verify every suggested bullet against your real experience before using it. Treat the extracted text and the bullets as unproven until you have checked both.

## Testing

No tests exist in this repository. No browser, extension, job board, or model was run in the 27 December 2026 check. This README is based on a static trace of the committed source.

## Build order

1. Preview extracted job text, allow manual selection.
2. Show exactly what will be sent before sending.
3. Map every bullet to quoted resume evidence.
4. Separate have it, partial, and missing skills.
5. Warn on unsaved edits, validate empty settings.
6. Render answers as text, never raw HTML.
7. Declare host permission, check injection errors.
8. Copy button, save per job, history and diff.
9. Redact contact details, cap resume length, show cost.
10. Real icon and tests for extraction and stale settings.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Evidence before bullets, always.

## License

MIT, see [LICENSE](LICENSE).
