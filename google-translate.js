/* Google Translate helper for Eagle-J Connect.
   Uses Google's public website-translation page rather than the retired
   embedded Website Translator widget. It does not alter the site's own
   English / Haitian Creole / French language selector. */
(() => {
  if (document.getElementById('eagleGoogleTranslate')) return;

  const languages = [
    ['ht', 'Haitian Creole'], ['fr', 'French'], ['es', 'Spanish'],
    ['pt', 'Portuguese'], ['de', 'German'], ['it', 'Italian'],
    ['nl', 'Dutch'], ['ru', 'Russian'], ['ar', 'Arabic'],
    ['zh-CN', 'Chinese (Simplified)'], ['ja', 'Japanese'], ['ko', 'Korean'],
    ['hi', 'Hindi'], ['sw', 'Swahili'], ['tr', 'Turkish'], ['uk', 'Ukrainian'],
    ['vi', 'Vietnamese'], ['bn', 'Bengali'], ['pl', 'Polish'], ['th', 'Thai']
  ];

  const panel = document.createElement('section');
  panel.id = 'eagleGoogleTranslate';
  panel.setAttribute('aria-label', 'Google website translation');
  panel.innerHTML = `
    <label for="eagleGoogleTranslateLanguage">Translate this page</label>
    <select id="eagleGoogleTranslateLanguage" aria-label="Choose a translation language">
      ${languages.map(([code, name]) => `<option value="${code}">${name}</option>`).join('')}
    </select>
    <button type="button" id="eagleGoogleTranslateOpen">Translate with Google</button>
    <p id="eagleGoogleTranslateStatus" role="status" aria-live="polite">Your page link will be copied so you can paste it into Google Translate.</p>
  `;

  const style = document.createElement('style');
  style.textContent = `
    #eagleGoogleTranslate{position:fixed;right:16px;bottom:16px;z-index:9998;width:min(260px,calc(100vw - 32px));padding:13px;background:#fff;color:#172033;border:1px solid #d7deea;border-radius:12px;box-shadow:0 5px 24px rgba(0,0,0,.18);font:14px/1.4 Arial,sans-serif}
    #eagleGoogleTranslate label{display:block;font-weight:700;margin:0 0 7px}
    #eagleGoogleTranslate select,#eagleGoogleTranslate button{box-sizing:border-box;width:100%;min-height:38px;border-radius:7px;font:inherit}
    #eagleGoogleTranslate select{padding:7px;border:1px solid #aeb9ca;background:#fff;color:#172033;margin-bottom:8px}
    #eagleGoogleTranslate button{padding:8px 10px;border:0;background:#003366;color:#fff;font-weight:700;cursor:pointer}
    #eagleGoogleTranslate button:hover{background:#124d87}
    #eagleGoogleTranslate button:focus-visible,#eagleGoogleTranslate select:focus-visible{outline:3px solid #f4b400;outline-offset:2px}
    #eagleGoogleTranslate p{margin:8px 0 0;color:#536174;font-size:11px}
    @media(max-width:480px){#eagleGoogleTranslate{right:10px;bottom:10px;width:min(230px,calc(100vw - 20px));padding:10px}}
  `;

  document.head.appendChild(style);
  document.body.appendChild(panel);

  const button = panel.querySelector('#eagleGoogleTranslateOpen');
  const select = panel.querySelector('#eagleGoogleTranslateLanguage');
  const status = panel.querySelector('#eagleGoogleTranslateStatus');

  button.addEventListener('click', async () => {
    const targetLanguage = select.value;
    const translateUrl = `https://translate.google.com/?sl=auto&tl=${encodeURIComponent(targetLanguage)}&op=websites`;
    // Open synchronously during the click so popup blockers are less likely to stop it.
    window.open(translateUrl, '_blank', 'noopener,noreferrer');
    try {
      await navigator.clipboard.writeText(window.location.href);
      status.textContent = 'Page link copied. In Google Translate, open Websites and paste the link.';
    } catch (error) {
      status.textContent = 'In Google Translate, open Websites and paste this page address: ' + window.location.href;
    }
  });
})();
