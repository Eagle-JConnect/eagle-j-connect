# Eagle-J Connect — English Default Language Update

## Language behavior

- English (`en`) is the first-visit default across all 28 HTML pages.
- Every page declares `lang="en"` and every language selector places English first.
- The shared language engine defaults and falls back to English.
- Language preferences are saved under both `eagleJConnectLanguage` and the legacy `selectedLanguage` key.
- Haitian Creole and French remain available in the language selector; Spanish remains available on pages that already offered it.
- Static interface text, common placeholders, accessible labels, and app-generated dynamic messages have English translations.
- User-submitted business names, descriptions, and other listing content are intentionally not machine-translated.

## Verification performed

- Checked all 28 HTML pages for English document language and English-first language selectors.
- Checked visible static text nodes, language attributes, placeholders, and `data-i18n` keys against the English translation map.
- Checked the first-visit default and fallback logic in the shared language engine and related scripts.
- Ran JavaScript syntax checks on all 10 external JavaScript files and all inline page scripts.
- Result: zero issues in the static language and syntax audit.

## Scope and limitations

- No Supabase tables, policies, records, or authentication settings were changed.
- No live end-to-end login, posting, upload, or Supabase integration test was performed as part of this language update.
- User-generated content and raw third-party/provider error messages may still appear in the language in which they were submitted or returned; the Eagle-J Connect interface itself defaults to English.
