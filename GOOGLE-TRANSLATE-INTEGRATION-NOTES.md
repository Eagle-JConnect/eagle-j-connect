# Google Translate helper integration

- Added `google-translate.js` to all 28 HTML pages.
- The floating helper lets a visitor choose a target language, opens Google's official Translate website flow, and copies the current page URL for pasting into the Websites tab.
- This is intentionally not the retired embedded `translate_a/element.js` Website Translator widget.
- The helper does not change the site's built-in English / Haitian Creole / French / Spanish selector or rewrite site content.
- Google says website translation is not supported in every region. The visitor may need to open the Websites tab and paste the copied page URL manually.
- This helper was syntax-checked and verified present on all 28 pages. A live browser test and Google-side translation test were not possible in this environment.
- Full automatic translation embedded directly inside Eagle-J Connect would require a supported translation provider/API (for Google Cloud Translation, a configured API project and billing/key management); no API key was added or exposed in client-side code.
