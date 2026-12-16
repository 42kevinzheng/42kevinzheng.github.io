# Kevin Zheng’s portfolio

[GitHub Pages](https://42kevinzheng.github.io/)

Open `index.html` in a browser or use Live Server in VS Code. No build or install step is required. For the original typography, icons, and Hugging Face logo, keep an internet connection.

## Updating the GitHub Pages copy

Copy the files inside the extracted folder into the existing repository, keeping `index.html` at the root. Preserve the `img` and `media` directories. Review the changes, then commit and push to the branch that already serves GitHub Pages. On a public site, visitors can download the résumé and see the contact details in it.

## Content

- `index.html` contains the profile, roles, coursework, project filters, and contact links. Its small-screen rules keep the menu and caption visible. The original header image remains in `img/Hello.jpg`. The color variables at the top of `style.css` use the notebook blue, paper tones, and textbook red in the photo. The section headings and blue underlines share one set of styles.
- `indexly.html` contains the search project summary and 44-second silent walkthrough. Keep `img/indexly.png`, `img/indexly-results.png`, and `media/indexly-demo.mp4` together with it.
- `nba-shots.html` uses `img/nba-field-goals.png` and `img/nba-shot-distance.png` from the project notebook. The page covers regulation quarters and excludes overtime.
- The résumé button points to `img/Zheng_Kevin_ResumeCV.pdf` and downloads it as `Zheng_Kevin_Resume.pdf`. Also replace `img/KevinZhengResume.pdf` when updating the résumé so older links work.

## Work experience and education

The employer tabs in `index.html` use `js/employers.js` and `profile-sections.css`. Click a company or use arrow keys to switch between roles. With JavaScript off, the page shows all roles. All five employers are in the same list. It scrolls vertically when space is limited and horizontally on phones. Education follows Skills and sits directly above Relevant Coursework.

The marks in `img/education` are the [Penn shield](https://branding.web-resources.upenn.edu/logos-and-branding/download-penn-logos) and the [University of South Carolina centered academic logo](https://sc.edu/about/offices_and_divisions/communications/toolbox/logos/centered-logo/index.php). Both images use the original university files.
