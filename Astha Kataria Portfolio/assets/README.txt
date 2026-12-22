RESUME ASSET PLACEHOLDER
========================

To enable direct PDF downloads from every "Download Resume" button on the portfolio:

1. Copy your latest resume PDF into this folder with the exact filename:
   assets/Astha_Kataria_Resume.pdf

2. Open `script.js` and change:
   available: false
   to:
   available: true
   inside `RESUME_CONFIG` at the top of the file.

Note: PDF is recommended over .doc/.docx for consistent formatting across desktop, mobile, and recruiter ATS viewers.
Until the file is added, the Download Resume buttons display an informational dialog with an email request option so visitors never hit a broken 404 link.
