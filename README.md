# מפות ורעיונות לטיולים

אפליקציית ווב סטטית (HTML/CSS/JS, ללא תלויות) להצגת מסלולי טיול על **מפה אמיתית** של ישראל (Leaflet + OpenStreetMap) עם סינון, חיפוש ואורך מסלול בקילומטרים.

## הפעלה מקומית

```bash
npm start          # http://localhost:4173
# או
python -m http.server 8000
```

## תכונות

- בחירת סוג: פארק / אטרקציה / מסלול (צ'יפים)
- סינון לפי אזור, רמת קושי ומשך
- חיפוש חופשי
- מפה אמיתית (Leaflet) עם מסלול מודגש, נקודות ממוספרות ותוויות
- אורך המסלול בקילומטרים מחושב אוטומטית לפי מרחק גיאוגרפי (Haversine)
- קואורדינטות אמיתיות של נקודות (lat, lng) — יש להחליף בנתוני התוכן האמיתיים

## מבנה

- `index.html` — מבנה הדף
- `styles.css` — עיצוב, כולל תמיכה ב-RTL
- `app.js` — נתוני דמה, סינון, מפה ופרטים
- `vendor/leaflet/` — ספריית Leaflet (מקומית, ללא CDN)
- `scripts/check.js` — בדיקות תקינות ל-CI
- `scripts/build.js` — העתקת האתר ל-`dist/`
- `.github/workflows/ci.yml` — בדיקה ובנייה בכל push/PR
- `.github/workflows/deploy.yml` — פרסום אוטומטי ל-GitHub Pages

## CI/CD

```bash
npm test        # בדיקות תקינות
npm run build   # בנייה ל-dist/
```

### פרסום ל-GitHub Pages (חד־פעמי)

1. צרו ריפו ריק ב-GitHub (למשל בשם `trip-maps`).
2. חברו אותו ופרסמו:

```bash
git remote add origin https://github.com/<USERNAME>/<REPO>.git
git push -u origin main
```

3. ב-GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. לאחר ה-push הראשון, ה-workflow `Deploy to GitHub Pages` יבנה ויפרסם את `dist/` אוטומטית.
   הכתובת תהיה: `https://<USERNAME>.github.io/<REPO>/`

## הערה

כל הטקסטים בפרויקט הם טקסטי דוגמה (placeholders). יש להחליף אותם בתוכן האמיתי.
