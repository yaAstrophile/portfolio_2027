# MD Rakibul Haque — 2027 edition · editable one-page portfolio

A responsive single-page portfolio built with plain HTML, CSS and JavaScript. You own and can edit every source file. No paid website builder or framework is required. It can be hosted free on GitHub Pages.

## Project files

- `index.html` — page content, section order, headings, links and image locations
- `css/style.css` — all styling, responsive layout, animations and the central colour palette
- `js/site.js` — certificate list/gallery, lightbox, mobile navigation and scroll animations
- `assets/images/` — your hero and optional About-section photos
- `assets/certificates/` — certificate image files
- `assets/documents/cv.pdf` — your downloadable CV

## 1. Change the website colours

Open `css/style.css`. At the very top, find `YOUR WEBSITE COLOUR PALETTE`. Change only these four values:

```css
--palette-black:#020403;
--palette-brown:#5F2E1B;
--palette-teal:#1A2324;
--palette-charcoal:#141413;
```

Use the `#RRGGBB` format. The website uses these variables for its dark surfaces, text, highlights and buttons. The `--accent-gradient` line controls the gradient. You can change its direction and colour stops too. Save the file and refresh the browser to see the result.

## 2. Add or replace your photos

**Hero photo**
1. Choose a professional portrait.
2. Copy it into `assets/images/`.
3. Rename it exactly `hero-photo.jpg`.
4. The hero section will display it automatically in a circular crop; no code change is needed. The frame is styled in `.portrait` in `css/style.css`.

**Optional About photo**
1. Copy another image into `assets/images/`.
2. Name it `about-photo.jpg`.
3. The photo appears above the Profile Snapshot panel. If the file is absent, that image area stays hidden.

If your photo is PNG, either convert it to JPG or edit the relevant `src` path in `index.html` to match its filename and extension.

## 3. Add or replace certificates

1. Put the certificate image in `assets/certificates/`.
2. Open `js/site.js` and find the `certificateData` array at the top.
3. Each certificate is one object. Update its `title`, `issuer`, `date`, `type` and `image` fields.
4. The `image` value must match the path and filename, for example `assets/certificates/plc-hmi-training.jpg`.
5. To add a new certificate, copy one object, paste it as a new item in the array, and edit its details. Keep commas between objects.
6. To temporarily hide a certificate, remove its object from the array.

The gallery and enlarged lightbox are generated automatically from this list. Use JPG or PNG images. The editable list begins near the top of `js/site.js` under `CERTIFICATE / COURSE GALLERY — EDIT THIS LIST`. Remove an entry to remove that certificate from the website; add an entry to add a new course or certificate. For privacy, redact personal identifiers from certificates before publishing. The IELTS certificate is intentionally not displayed until you add a redacted image.

## 4. Add your CV PDF

1. Copy your final PDF CV into `assets/documents/`.
2. Name it exactly `cv.pdf`.
3. The Download CV button is already connected to that path.
4. If you use another filename, open `index.html`, search for `assets/documents/cv.pdf`, and replace it with your filename.

You can replace the PDF at any time; keep the same filename and the button does not need editing.

## 5. Change email or LinkedIn

Open `index.html` and search for `rakibul.haque.3112@gmail.com` to change the email address. Search for `https://www.linkedin.com/in/rakibul-haque-erar/` to change the LinkedIn URL. The contact section has separate Email and LinkedIn buttons.

## 6. Edit your website content

Open `index.html` in VS Code. You can edit the text inside headings, paragraphs, list items and links. Each major section has an `id`, such as `about`, `experience`, `education`, `certificates`, `publications`, `skills` and `contact`. Avoid deleting the `id` values unless you also update the navigation links.

To change publication titles or links, edit the Publications section in `index.html`. To change skills, edit the tags in the Skills section.

## 7. Preview locally

1. Extract the ZIP file.
2. Open the extracted `rakibul-onepage-portfolio` folder in Visual Studio Code.
3. Install the **Live Server** extension.
4. Right-click `index.html` and choose **Open with Live Server**.
5. After each edit, save the file and refresh the browser if it does not update automatically.

You can also run `python -m http.server 8000` from the project folder and open `http://localhost:8000`.

## 8. Publish with GitHub Pages

1. Back up your current repository before replacing anything.
2. Upload the contents of this project folder to the root of your GitHub repository (the `index.html` file should be at the repository root).
3. Open the repository's **Settings → Pages**.
4. Under Build and deployment, select **Deploy from a branch**.
5. Choose branch `main` and folder `/(root)`, then Save.
6. GitHub Pages will publish the site at `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.

## Animation and dependencies

The page uses GSAP, ScrollTrigger and Lenis from public CDNs, with CSS-based effects and a reduced-motion fallback. The HTML, CSS, JavaScript and all content remain yours to edit. The page still has basic reveal behaviour if the animation libraries are unavailable.

## Before going public

- Add your own hero photo and CV PDF.
- Replace certificate placeholders with your own image scans.
- Add only redacted certificates where personal identifiers appear.
- Check every publication title, year and IEEE Xplore URL.
- Test the site on desktop and mobile.
