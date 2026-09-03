# Portfolio Setup Guide

## Getting Started

You're almost there! Here are the final touches to personalize your portfolio.

---

## 1. Add Your Professional Photo

### Step 1: Prepare Your Image
- Get a professional headshot/portrait (recommended: 500x600px or larger)
- Save it as `favour.jpg` or `favour.png` in a new `assets/` folder
- Create the folder: `portfolio/assets/`

### Step 2: Enable the Photo in HTML
In `index.html`, find the portrait section (around line 42):

```html
<!-- Current code with SVG placeholder -->
<svg class="portrait-art" viewBox="0 0 400 500" ...>
  ...
</svg>
```

Replace it with:
```html
<img src="assets/favour.jpg" alt="Favour Atane" class="portrait-art">
```

The styling is already set up to work with both the SVG and an image.

---

## 2. Add Your Resume Download

### Step 1: Prepare Your Resume
- Create a PDF of your resume
- Name it `resume-favour-atane.pdf` or similar
- Place it in: `portfolio/assets/resume.pdf`

### Step 2: Update the Download Link
In `index.html`, find the resume button in the footer (around line 260):

```html
<a href="https://example.com/resume-favour-atane.pdf" class="btn solid" target="_blank">Download my résumé (PDF)</a>
```

Replace `https://example.com/resume-favour-atane.pdf` with your actual URL or local path:

**Option A: Local file**
```html
<a href="assets/resume.pdf" class="btn solid" download>Download my résumé (PDF)</a>
```

**Option B: GitHub/External URL**
```html
<a href="https://raw.githubusercontent.com/Favour-Atane/portfolio/main/assets/resume.pdf" class="btn solid" target="_blank">Download my résumé (PDF)</a>
```

---

## 3. (Optional) Add Your Tech Stack Section

The reference portfolio includes a visible "STACK" section. To add this to your home page, add this section after the "How I work" section:

```html
<section class="wrap">
  <div class="section-head">
    <h2>Stack</h2>
  </div>
  <div class="stack-grid">
    <span>Python</span>
    <span>SQL</span>
    <span>Snowflake</span>
    <span>Power BI</span>
    <span>dbt</span>
    <span>n8n</span>
    <span>LangGraph</span>
    <span>FastAPI</span>
    <!-- Add more as needed -->
  </div>
</section>
```

Then add this CSS to `styles.css`:

```css
.stack-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 12px;
  font-family: var(--mono);
  font-size: 14px;
}

.stack-grid span {
  padding: 8px 12px;
  border: 1px solid var(--line);
  border-radius: 4px;
  background: var(--paper-raised);
  text-align: center;
  color: var(--muted);
}
```

---

## 4. (Optional) Add a Blog/Writing Section

If you want to add a blog or writing section like the reference portfolio, create a new page `blog.html` and add a link in the navigation.

---

## 5. File Structure (Current)

```
portfolio/
├── index.html
├── ai-automation.html
├── analytics.html
├── styles.css
├── script.js
├── README.md
├── SETUP_GUIDE.md (this file)
└── assets/
    ├── favour.jpg (add your photo)
    └── resume.pdf (add your resume)
```

---

## 6. Preview Locally

To test your changes locally:

```bash
cd portfolio
python -m http.server 8000
# Then open: http://localhost:8000
```

Or simply open `index.html` in your browser (some features like resume download may require a server).

---

## 7. Key Improvements Made

✅ **Humanized copy** - Removed emdashes and formal tone  
✅ **Beautiful contact section** - Added visual cards for each contact method  
✅ **Resume download ready** - Just add your PDF file  
✅ **Photo-ready** - Placeholder set up, swap SVG for your image  
✅ **Mobile responsive** - All new sections work on mobile  
✅ **Accessible** - Proper semantic HTML and ARIA labels  

---

## 8. Customization Tips

### Change the accent color
Edit `styles.css` and modify the color variables:
```css
:root {
  --teal: #1F6E62;  /* Change this */
  --amber: #B97A2E; /* Or this */
}
```

### Adjust spacing/padding
Look for `padding` and `gap` values in the contact and footer sections.

### Modify contact methods
Edit the `contact-grid` in the footer to add/remove/reorder contact cards.

---

## Questions?

If you need to adjust anything further, reference the inline CSS classes:
- `.contact-section` - Main contact wrapper
- `.contact-grid` - The 4-column layout
- `.contact-card` - Individual contact option
- `.resume-section` - Resume download section
- `.contact-footer` - The entire footer area

Good luck with your portfolio! 🚀
