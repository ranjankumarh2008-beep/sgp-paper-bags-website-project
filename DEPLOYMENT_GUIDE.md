# GitHub Pages Deployment Guide

This project is structured for GitHub Pages deployment from the repository root. No source files need to be renamed or moved inside a nested folder.

## Upload

1. Create or open the public GitHub repository that will host the project.
2. Extract this ZIP file.
3. Upload all files and folders inside the extracted project folder directly into the repository's root directory. Do not upload the ZIP as a single file and do not place the files inside another nested folder.
4. Commit the uploaded files to the `main` branch.

The repository root should contain `index.html`, `about.html`, `products.html`, `contact.html`, `styles.css` and `script.js`.

## Enable GitHub Pages

1. Open repository **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch `main` and folder `/(root)`.
4. Save the settings.
5. Wait for the deployment workflow to complete successfully.
6. Open the Pages URL shown by GitHub and test each page.

## Expected files at repository root

```text
index.html
about.html
products.html
contact.html
styles.css
script.js
.nojekyll
README.md
BUSINESS_REQUIREMENTS_AND_OWNER_PERMISSION.md
OWNER_CONSULTATION_SUMMARY.md
WIREFRAME.md
TESTING_RECORD.md
DEPLOYMENT_GUIDE.md
```

## Final hosting smoke test

Open Home, About, Products and Contact. Follow all navigation links. Test the product enquiry links. Submit sample details in the Contact form and verify that WhatsApp opens with a prepared message; do not send the test message. Confirm that the layout and navigation work on a mobile-sized screen.

GitHub's official guide: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site
