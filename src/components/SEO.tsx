import { useEffect } from 'react';
import { INSTAGRAM_URL } from '../constants';

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
}

export default function SEO({
  title = "Nikhil Bhadauriya | Full Stack Developer",
  description = "Full Stack Developer specializing in Python, JavaScript, TypeScript, React.js, Next.js, Node.js, Express.js, PostgreSQL, MongoDB, Prisma ORM, Google Gemini AI, and Docker.",
  image = "/favicon.svg",
  url = "https://nikhilbhadauriya-portfolio.vercel.app",
}: SEOProps) {
  useEffect(() => {
    // 1. Title
    document.title = title;

    // 2. Meta Tags Helper
    const setMetaTag = (attr: string, value: string, content: string) => {
      let element = document.head.querySelector(`meta[${attr}="${value}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attr, value);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // Standard Meta Tags
    setMetaTag('name', 'description', description);

    // Open Graph / Facebook
    setMetaTag('property', 'og:type', 'website');
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:image', image);
    setMetaTag('property', 'og:url', url);
    setMetaTag('property', 'og:site_name', "Nikhil Bhadauriya Portfolio");

    // Twitter
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', description);
    setMetaTag('name', 'twitter:image', image);
    setMetaTag('name', 'twitter:url', url);

    // 3. Canonical Link
    let canonicalLink = document.head.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', url);

    // 3. JSON-LD Structured Data
    let scriptElement = document.getElementById('jsonld-seo') as HTMLScriptElement | null;
    if (!scriptElement) {
      scriptElement = document.createElement('script');
      scriptElement.id = 'jsonld-seo';
      scriptElement.type = 'application/ld+json';
      document.head.appendChild(scriptElement);
    }

    const structuredData = {
      "@context": "https://schema.org",
      "@type": "Person",
      "name": "Nikhil Bhadauriya",
      "jobTitle": "Full Stack Developer & AI Builder",
      "url": url,
      "sameAs": [
        "https://github.com/Nikhil-beep25",
        "https://www.linkedin.com/in/nikhilbhadauriya",
        INSTAGRAM_URL,
        "https://www.youtube.com/@ItsNikhilTech"
      ],
      "description": description,
      "knowsAbout": [
        "Python",
        "JavaScript",
        "TypeScript",
        "React.js",
        "Next.js",
        "Vite",
        "Node.js",
        "Express.js",
        "Flask",
        "PostgreSQL",
        "MongoDB",
        "Prisma ORM",
        "Google Gemini AI",
        "Docker",
        "Tailwind CSS"
      ]
    };

    scriptElement.textContent = JSON.stringify(structuredData);

    return () => {
      // Clean up JSON-LD script if SEO unmounts (optional but good practice)
      // We can leave it as it persists state
    };
  }, [title, description, image, url]);

  return null; // This component works strictly through side effects
}
