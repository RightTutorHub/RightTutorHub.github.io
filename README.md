# RIGHT TUTOR HUB - Indore (Static website template)

यह एक simple static website template है जिसे आप GitHub Pages पर host कर सकते हैं और Google Forms के ज़रिये contacts collect कर सकते हैं.

## फाइलें
- `index.html` — मुख्य पेज (Google Form embed के लिए placeholder दिया गया है)
- `styles.css` — styling
- `script.js` — एक छोटा client-side script (tutor applications localStorage में save करता है)
- `README.md` — यह निर्देश

## Step-by-step (Hindi) — GitHub Pages पर site live करना
1. अपने GitHub account में लॉगिन करिये.
2. नया repository बनाइये — नाम सुझावा: `righttutorhub-indore` या `RIGHT-TUTOR-HUB`.
3. लोकल मशीन पर repo clone करिए या GitHub web UI से **Add file → Upload files** करके ऊपर वाली फाइले upload कर दीजिये.
4. `index.html` root में होना चाहिए।
5. GitHub repo settings → Pages सेक्शन में जाएँ:
   - Branch: `main` (या `gh-pages`) और folder: `/ (root)` चुनें।
   - Save करें — कुछ सेकंड में आपकी site `https://<your-username>.github.io/<repo-name>/` पर live हो जाएगी।
6. Custom domain: यदि आपके पास `righttutorhub.com` है तो DNS में `A` या `CNAME` रिकॉर्ड GitHub Pages के instructions के अनुसार सेट करें। (README में GitHub का guide follow करें)

## Google Forms / Contacts collection (recommended)
1. Google Forms बनाइए — fields: Name, Phone, Role (Parent/Tutor), Subject, City, Message।
2. Responses → Create Spreadsheet पर क्लिक करके Google Sheets में responses भेजें।
3. Form → Send → Embed (<> ) → iframe code copy करें और `index.html` में iframe src को बदलें (इसे पहले placeholder के साथ रखा गया है).
4. अब जब parents या tutors फॉर्म भरेंगे, सभी responses Google Sheets में दिखेंगे — जिसे आप training/demo scheduling के लिए use कर सकते हैं.

## आगे की सलाह
- यदि आप direct contact list वेबसाइट पर दिखाना चाहते हैं, तो small backend चाहिए (Google Apps Script + Sheets API या Firebase).
- Tutor verification / demo scheduling के लिए आप Google Calendar integration या Calendly का उपयोग कर सकते हैं.
- SEO के लिए: GitHub Pages site को Google Search Console में add करें और sitemap submit करें.

---

**Astrology note:** आपने कहा "as per my astrology" — site name और repository name में आपने `RIGHT TUTOR HUB, INDORE` specifically use करने के लिए कहा है; GitHub repository names case-insensitive होते हैं, लेकिन display name (README, site header) में capitalized `RIGHT TUTOR HUB, INDORE` लिखा हुआ है.

If you want, I can:
- generate a ready-to-upload zip with these files (provided here),
- or produce a simple backend example (Google Apps Script) that pipes form submissions to a simple admin view.

