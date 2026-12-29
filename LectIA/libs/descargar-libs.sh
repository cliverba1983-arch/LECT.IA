#!/bin/sh
cd "$(dirname "$0")"
curl -fLO https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.10.377/pdf.min.js
curl -fLO https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.10.377/pdf.worker.min.js
curl -fLO https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.4.2/mammoth.browser.min.js
curl -fLO https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js
curl -fLo tesseract.min.js https://cdn.jsdelivr.net/npm/tesseract.js@4.1.4/dist/tesseract.min.js
