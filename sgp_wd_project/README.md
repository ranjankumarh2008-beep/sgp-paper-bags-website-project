# Shree Guruprasad Paper Bags LLP - Website Project

A responsive, multi-page business website created as a Web Development final project.

## Pages

- `index.html` - Home page and business overview
- `about.html` - Business introduction and manufacturing approach
- `products.html` - Product range: kraft, white paper, duplex board and luxury art paper bags
- `contact.html` - Contact details and an enquiry form that opens a pre-filled WhatsApp message

## Technology

- HTML5 for page structure and content
- CSS3 for visual design, layouts, responsive behaviour and CSS-made bag illustrations
- Vanilla JavaScript for the mobile navigation and WhatsApp enquiry form
- GitHub Pages for free static website hosting

No front-end framework or paid library is required.

## Run locally

1. Download or extract the project folder.
2. Open `index.html` in a modern browser.
3. Navigate through Home, About, Products and Contact.
4. Test the enquiry form using sample information. It should open WhatsApp with a pre-filled message. It does not submit to a database or send anything automatically.

For a better local development experience, open the folder in Visual Studio Code and use the Live Server extension, or run a simple local server from the project directory:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish with GitHub Pages

1. Create a new **public** GitHub repository named `sgp-paper-bags-website`.
2. Upload all files in this project folder to the repository root. Keep `index.html`, `about.html`, `products.html`, `contact.html`, `styles.css` and `script.js` at the top level.
3. Open the repository's **Settings** tab.
4. Select **Pages** from the sidebar.
5. Under **Build and deployment**, set Source to **Deploy from a branch**.
6. Choose branch `main` and folder `/(root)`, then click **Save**.
7. Wait for the deployment to finish. The Pages screen will show the public site URL. Open it and test all four pages.

GitHub's official documentation: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

For a project repository called `sgp-paper-bags-website`, the expected project URL format is:

`https://YOUR-GITHUB-USERNAME.github.io/sgp-paper-bags-website/`

Replace the placeholder with the actual GitHub username and use the URL shown in repository Settings > Pages.

## Before public submission

- Confirm the business owner / authorised family-business representative has approved the use of the company name, contact details and public business information.
- Reconfirm contact numbers, email, address, business hours, MOQ and capacity figures with the business before final publication.
- Replace any placeholder in the submission PDF with the real GitHub repository URL and live Pages URL.
- Do not describe the WhatsApp form as a database-backed form. It only prepares a message for the visitor to review and send.
- Test at desktop and mobile widths and check every navigation link, phone link, email link, map link and form field.

## Project notes

This is a student redesign/prototype project. The business's current public website is `https://paperbags-sgp.com/`. This static implementation is a separate project build for the assignment; the repository and GitHub Pages URL must point to this exact code once published.
