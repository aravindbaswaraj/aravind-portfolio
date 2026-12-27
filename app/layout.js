import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import '@fontsource/inter/700.css'
import './globals.css'
import SmoothScroll from "@/components/SmoothScroll";

// Inter is the single typeface used everywhere on the site. It is bundled from
// the local @fontsource package so the build never needs to reach Google Fonts.
const inter = { className: "font-inter", variable: "" }

export const metadata = {
  title: 'Aravind Baswaraj | UI/UX Designer & Web Developer',
  description: 'Aravind Baswaraj is a UI/UX Designer and Web Developer from Hyderabad, India.',
  icons: {
    icon: '/icon.jpg',
  },
}

// Tiny script that runs synchronously before the body paints. It reads the
// theme the user previously picked from localStorage and applies the
// corresponding `data-theme` attribute on the <html> element. Without this,
// the page would flash the default light theme for one frame on every reload
// when the user is using dark mode. Default is light when nothing is saved.
const themeBootstrap = `
(function () {
  try {
    var saved = localStorage.getItem('theme');
    var theme = saved === 'dark' ? 'dark' : 'light';
    document.documentElement.dataset.theme = theme;
  } catch (e) {
    document.documentElement.dataset.theme = 'light';
  }
})();
`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
      </head>
      <body className={inter.className}><SmoothScroll>{children}</SmoothScroll></body>
    </html>
  )
}
