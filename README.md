# EyeZen BPO Website - React Version

A modern, professional React-based website for EyeZen Business Process Outsourcing services.

## 🚀 Features

- **Modern React Architecture**: Built with React 18 and Vite for optimal performance
- **React Router**: Smooth client-side navigation between pages
- **Responsive Design**: Fully responsive across all devices
- **Green Branding**: Professional green color scheme matching EyeZen logo
- **5 Main Pages**: Home, About, Services, Industries, Contact
- **Reusable Components**: Header and Footer components
- **Fast Development**: Vite for lightning-fast HMR (Hot Module Replacement)

## 📁 Project Structure

```
eyezen-react/
├── public/
│   └── images/          # All website images including logo
├── src/
│   ├── components/      # Reusable components
│   │   ├── Header.jsx
│   │   ├── Header.css
│   │   ├── Footer.jsx
│   │   └── Footer.css
│   ├── pages/          # Page components
│   │   ├── Home.jsx
│   │   ├── Home.css
│   │   ├── About.jsx
│   │   ├── Services.jsx
│   │   ├── Industries.jsx
│   │   ├── Contact.jsx
│   │   ├── NotFound.jsx
│   │   └── Pages.css
│   ├── App.jsx         # Main app component with routing
│   ├── App.css         # Global styles
│   ├── main.jsx        # App entry point
│   └── index.css       # Base reset styles
├── index.html          # HTML template
└── package.json        # Dependencies and scripts
```

## 🛠️ Technologies Used

- **React 18**: Modern React with hooks
- **React Router DOM**: Client-side routing
- **Vite**: Next-generation frontend tooling
- **CSS3**: Custom styling with CSS variables
- **Font Awesome 6**: Icon library

## 📦 Installation

1. Navigate to the project directory:
```bash
cd c:\Users\User\OneDrive\Desktop\EyeZen\eyezen-react
```

2. Dependencies are already installed. If you need to reinstall:
```bash
npm install
```

## 🚀 Development

Start the development server:
```bash
npm run dev
```

The site will be available at: http://localhost:5173

## 🏗️ Build for Production

Create an optimized production build:
```bash
npm run build
```

The built files will be in the `dist/` directory.

## 👀 Preview Production Build

After building, preview the production version:
```bash
npm run preview
```

## 📄 Pages

1. **Home** (`/`) - Hero section, services overview, features, process timeline, CTA
2. **About** (`/about`) - Company story, mission, vision, values, team, stats
3. **Services** (`/services`) - Detailed service descriptions with features
4. **Industries** (`/industries`) - Industry-specific solutions
5. **Contact** (`/contact`) - Contact form and business information
6. **404** (`*`) - Custom 404 error page

## 🎨 Customization

### Colors
Edit the CSS variables in `src/App.css`:
```css
:root {
  --primary-color: #689f38;
  --primary-dark: #558b2f;
  --primary-light: #8bc34a;
  /* ... */
}
```

### Logo
Replace `/public/images/logo.png` with your logo file.

### Content
Edit the respective page components in `src/pages/` to update content.

## 🌐 Deployment

### GitHub Pages

In repository **Settings → Pages**, select **GitHub Actions** as the build and
deployment source. Then run the **Deploy to GitHub Pages** workflow once from
the Actions tab. After that, every push to `main` automatically deploys the
site at:

https://alimusawir.github.io/Eyezen/

The workflow can also be started manually from the repository's Actions tab.

### Netlify
```bash
npm run build
# Deploy the dist/ folder
```

### Vercel
```bash
npm run build
# Deploy the dist/ folder
```

### Traditional Hosting
```bash
npm run build
# Upload contents of dist/ folder to your web server
```

## 📱 Responsive Breakpoints

- **Desktop**: 1024px and above
- **Tablet**: 768px - 1023px
- **Mobile**: Below 768px

## 🔧 Development Tips

- **Hot Reload**: Changes are reflected instantly during development
- **Component-Based**: Each page is a separate component for easy maintenance
- **Shared Styles**: Common styles in `App.css` and `Pages.css`
- **Routing**: Add new routes in `src/App.jsx`

## 📞 Support

For questions or issues, contact: info@eyezen.com

---

Built with ❤️ using React and Vite
