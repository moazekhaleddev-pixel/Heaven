import { createGlobalStyle } from "styled-components";

const GlobalStyles = createGlobalStyle`
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700&family=Figtree:wght@400;500;600&display=swap');
    /* =========================================================
   Everwood design tokens
   Usage: color: var(--text-primary); padding: var(--space-4);
   ========================================================= */

:root {
  color-scheme: light;

  /* ---------- 1. Color palette (raw scales) ---------- */
  /* Brand: forest green */
  --green-50:  #edf6f0;
  --green-100: #e1efe5;
  --green-200: #c2dfcb;
  --green-300: #94c6a5;
  --green-400: #5fa377;
  --green-500: #3a8056;
  --green-600: #1f5c3a;
  --green-700: #194b30;
  --green-800: #133b26;
  --green-900: #0d2a1b;

  /* Neutral: slightly green-tinted grey */
  --gray-0:   #ffffff;
  --gray-50:  #f3f5f1;
  --gray-100: #eef2ec;
  --gray-200: #dde3d9;
  --gray-300: #c3ccbf;
  --gray-400: #93a096;
  --gray-500: #66756b;
  --gray-600: #4a5a50;
  --gray-700: #33423a;
  --gray-800: #1b2a21;
  --gray-900: #101813;

  /* Sale / warning: amber */
  --amber-50:  #fdeedd;
  --amber-100: #fbdcb8;
  --amber-500: #d9822b;
  --amber-600: #b4530a;
  --amber-700: #8f4108;

  /* Danger: red */
  --red-50:  #fbe9e7;
  --red-100: #f6cbc6;
  --red-500: #d64538;
  --red-600: #b3261e;
  --red-700: #8c1d17;

  /* Info: blue */
  --blue-50:  #e8f1fb;
  --blue-500: #3b7dd8;
  --blue-600: #2563b5;

  /* Violet */
  --violet-500:#5B4FD6; 
  /* Success reuses green */
  --success-50:  var(--green-50);
  --success-500: var(--green-500);
  --success-600: var(--green-600);

  /* ---------- 2. Semantic colors (use these in components) ---------- */
  /* Backgrounds */
  --bg-page:       var(--gray-50);
  --bg-surface:    var(--gray-0);
  --bg-surface-2:  var(--gray-100);
  --bg-overlay:    rgba(10, 20, 14, 0.55);

  /* Skeleton Loaders (جديد للـ Light Mode) */
  --skeleton-base:      var(--gray-200);
  --skeleton-highlight: var(--gray-100);

  /* Text */
  --text-primary:   var(--gray-800);
  --text-primary-brn:#e8f0ea;
  --text-secondary: var(--gray-600);
  --text-muted:     var(--gray-500);
  --text-disabled:  var(--gray-400);
  --text-on-brand:  #ffffff;
  --text-link:      var(--green-600);

  /* Borders */
  --border-default: var(--gray-200);
  --border-strong:  var(--gray-300);
  --border-focus:   var(--green-600);

  /* Brand */
  --brand:        var(--green-600);
  --brand-hover:  var(--green-700);
  --brand-active: var(--green-800);
  --brand-soft:   var(--green-100);

  /* Status */
  --sale:         var(--amber-600);
  --sale-soft:    var(--amber-50);
  --on-sale:      #ffffff;
  --danger:       var(--red-600);
  --danger-hover: var(--red-700);
  --danger-soft:  var(--red-50);
  --info:         var(--blue-600);
  --info-soft:    var(--blue-50);
  --success:      var(--success-600);
  --success-soft: var(--success-50);

  /* ---------- 3. Typography ---------- */
  /* Families */
  --font-heading: 'Bricolage Grotesque', 'Segoe UI', system-ui, sans-serif;
  --font-body:    'Figtree', 'Segoe UI', system-ui, -apple-system, sans-serif;
  --font-mono:    ui-monospace, 'SF Mono', Menlo, Consolas, monospace;

  /* Font sizes (rem, base 16px) */
  --text-xs: clamp(0.6875rem, 0.65rem + 0.15vw, 0.75rem);   
  
  --text-sm: clamp(0.75rem, 0.7rem + 0.25vw, 0.875rem);     
  
  --text-base: clamp(0.875rem, 0.8rem + 0.3vw, 1rem);       
  
  --text-md: clamp(0.9375rem, 0.8rem + 0.6vw, 1.125rem);    
  
  --text-lg: clamp(1rem, 0.85rem + 0.75vw, 1.25rem);        
  
  --text-xl: clamp(1.125rem, 0.9rem + 1vw, 1.5rem);         
  
  --text-2xl: clamp(1.375rem, 1.05rem + 1.5vw, 1.875rem);   
  
  --text-3xl: clamp(1.625rem, 1.2rem + 1.8vw, 2.25rem);     
  
  --text-4xl: clamp(2rem, 1.3rem + 2.8vw, 3rem);    

  /* Font weights */
  --weight-regular:   400;
  --weight-medium:    500;
  --weight-semibold:  600;
  --weight-bold:      700;

  /* Line heights */
  --leading-none:    1;
  --leading-tight:   1.15;  /* headings */
  --leading-snug:    1.3;
  --leading-normal:  1.5;   /* body */
  --leading-relaxed: 1.7;

  /* Letter spacing */
  --tracking-tight:  -0.02em;  /* large headings */
  --tracking-snug:   -0.01em;
  --tracking-normal: 0;
  --tracking-wide:   0.02em;

  /* ---------- 4. Spacing (4px grid) ---------- */
  --space-0:  0;
  --space-1:  0.25rem;  /* 4  */
  --space-2:  0.5rem;   /* 8  */
  --space-3:  0.75rem;  /* 12 */
  --space-4:  1rem;     /* 16 */
  --space-5:  1.25rem;  /* 20 */
  --space-6:  1.5rem;   /* 24 */
  --space-8:  2rem;     /* 32 */
  --space-10: 2.5rem;   /* 40 */
  --space-12: 3rem;     /* 48 */
  --space-16: 4rem;     /* 64 */

  /* ---------- 5. Radius ---------- */
  --radius-xs:   4px;
  --radius-sm:   8px;   /* inputs, buttons */
  --radius-md:   10px;
  --radius-lg:   14px;  /* cards */
  --radius-xl:   18px;  /* dialogs */
  --radius-full: 999px; /* pills, avatars */

  /* ---------- 6. Shadows ---------- */
  --shadow-xs: 0 1px 2px rgba(20, 40, 28, 0.06);
  --shadow-sm: 0 1px 2px rgba(20, 40, 28, 0.08), 0 4px 12px -6px rgba(20, 40, 28, 0.14);
  --shadow-md: 0 1px 2px rgba(20, 40, 28, 0.08), 0 8px 24px -12px rgba(20, 40, 28, 0.18);
  --shadow-lg: 0 4px 8px rgba(20, 40, 28, 0.06), 0 18px 40px -16px rgba(20, 40, 28, 0.28);
  --shadow-xl: 0 30px 80px -20px rgba(0, 0, 0, 0.5);  /* dialogs */
  --shadow-focus: 0 0 0 3px rgba(31, 92, 58, 0.35);   /* focus ring */

  /* ---------- 7. Sizes ---------- */
  --control-height:    44px;  /* buttons & inputs (min touch target) */
  --control-height-sm: 36px;
  --icon-sm: 16px;
  --icon-md: 20px;
  --icon-lg: 24px;
  --sidebar-width: 232px;
  --container-max: 1280px;
  --card-min-width: 260px;

  /* ---------- 8. Borders ---------- */
  --border-width: 1px;
  --border: var(--border-width) solid var(--border-default);

  /* ---------- 9. Motion ---------- */
  --duration-fast: 120ms;
  --duration-base: 200ms;
  --duration-slow: 320ms;
  --ease-standard: cubic-bezier(0.2, 0, 0, 1);

  /* ---------- 10. Z-index ---------- */
  --z-base:     1;
  --z-sticky:   20;
  --z-nav:      30;
  --z-dropdown: 40;
  --z-toast:    50;
  --z-modal:    60;

  /* Breakpoints (CSS variables can't be used inside @media, kept for reference)
     --bp-sm: 480px;  --bp-md: 820px;  --bp-lg: 1100px;  --bp-xl: 1400px; */
}

/* =========================================================
   Dark theme
   - follows the system by default
   - force with <html data-theme="dark"> or data-theme="light"
   ========================================================= */
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    color-scheme: dark;

    --bg-page:       #101813;
    --bg-surface:    #17221b;
    --bg-surface-2:  #1e2c23;
    --bg-overlay:    rgba(0, 0, 0, 0.65);
      /* Violet */
    --violet-500:#5B4FD6; 
    /* Skeleton Loaders (جديد للـ Dark Mode System) */
    --skeleton-base:      #213025;
    --skeleton-highlight: #2c3f32;

    --text-primary:   #e8f0ea;
    --text-primary-brn:var(--gray-800);
    --text-secondary: #b4c4b9;
    --text-muted:     #93a69a;
    --text-disabled:  #66756b;
    --text-on-brand:  #0d2316;
    --text-link:      #6fcf97;

    --border-default: #2b3b30;
    --border-strong:  #3a4d40;
    --border-focus:   #6fcf97;

    --brand:        #6fcf97;
    --brand-hover:  #8bdcae;
    --brand-active: #a6e6c0;
    --brand-soft:   #1f3a2a;

    --sale:         #f2a65a;
    --sale-soft:    #3a2a17;
    --on-sale:      #2a1700;
    --danger:       #ff8a80;
    --danger-hover: #ffa8a0;
    --danger-soft:  #3b1f1d;
    --info:         #7db3f5;
    --info-soft:    #1a2a40;
    --success:      #6fcf97;
    --success-soft: #1f3a2a;

    --shadow-xs: 0 1px 2px rgba(0, 0, 0, 0.4);
    --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.4), 0 4px 12px -6px rgba(0, 0, 0, 0.6);
    --shadow-md: 0 1px 2px rgba(0, 0, 0, 0.4), 0 8px 24px -12px rgba(0, 0, 0, 0.6);
    --shadow-lg: 0 4px 8px rgba(0, 0, 0, 0.4), 0 18px 40px -16px rgba(0, 0, 0, 0.7);
    --shadow-focus: 0 0 0 3px rgba(111, 207, 151, 0.4);
  }
}

:root[data-theme="dark"] {
  color-scheme: dark;

  --bg-page:       #101813;
  --bg-surface:    #17221b;
  --bg-surface-2:  #1e2c23;
  --bg-overlay:    rgba(0, 0, 0, 0.65);
  /* Violet */
  --violet-500:#5B4FD6; 
  /* Skeleton Loaders (جديد للـ Dark Mode Forced) */
  --skeleton-base:      #213025;
  --skeleton-highlight: #2c3f32;

  --text-primary:   #e8f0ea;
  --text-primary-brn:var(--gray-800);
  --text-secondary: #b4c4b9;
  --text-muted:     #93a69a;
  --text-disabled:  #66756b;
  --text-on-brand:  #0d2316;
  --text-link:      #6fcf97;

  --border-default: #2b3b30;
  --border-strong:  #3a4d40;
  --border-focus:   #6fcf97;

  --brand:        #6fcf97;
  --brand-hover:  #8bdcae;
  --brand-active: #a6e6c0;
  --brand-soft:   #1f3a2a;

  --sale:         #f2a65a;
  --sale-soft:    #3a2a17;
  --on-sale:      #2a1700;
  --danger:       #ff8a80;
  --danger-hover: #ffa8a0;
  --danger-soft:  #3b1f1d;
  --info:         #7db3f5;
  --info-soft:    #1a2a40;
  --success:      #6fcf97;
  --success-soft: #1f3a2a;

  --shadow-xs: 0 1px 2px rgba(0, 0, 0, 0.4);
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.4), 0 4px 12px -6px rgba(0, 0, 0, 0.6);
  --shadow-md: 0 1px 2px rgba(0, 0, 0, 0.4), 0 8px 24px -12px rgba(0, 0, 0, 0.6);
  --shadow-lg: 0 4px 8px rgba(0, 0, 0, 0.4), 0 18px 40px -16px rgba(0, 0, 0, 0.7);
  --shadow-focus: 0 0 0 3px rgba(111, 207, 151, 0.4);
}

/* =========================================================
   Optional base styles that consume the tokens
   ========================================================= */
*{
  box-sizing: border-box;
}

   html {
  font-size: 62.5%;
}

   body {
  margin: 0;
  background: var(--bg-page);
  color: var(--text-primary);
  font-family: var(--font-body);
  font-size: var(--text-base);
  font-weight: var(--weight-regular);
  line-height: var(--leading-normal);
}
ul{
  padding: 0;
  margin: 0;
  list-style: none;
}
a{
  text-decoration: none;
}

h1, h2, h3, h4 {
  font-family: var(--font-heading);
  font-weight: var(--weight-bold);
  line-height: var(--leading-tight);
  letter-spacing: var(--tracking-tight);
  margin: 0;
}
h1 { font-size: var(--text-3xl); }
h2 { font-size: var(--text-xl); }
h3 { font-size: var(--text-lg); }

:focus-visible {
  outline: 3px solid var(--border-focus);
  outline-offset: 2px;
}
button{
  background-color: transparent;
  border: none;
  cursor: pointer;
}

@keyframes shimmer {
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
}
`;
export default GlobalStyles;
