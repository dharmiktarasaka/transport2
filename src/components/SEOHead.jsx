import React from 'react';
import { Helmet } from 'react-helmet-async';

/**
 * SEOHead Component for managing search engine optimization tags dynamically
 * @param {Object} props
 * @param {string} props.title - Page title
 * @param {string} props.description - Meta description
 * @param {string} [props.keywords] - Comma separated SEO keywords
 * @param {string} [props.canonicalUrl] - Canonical URL for the page
 * @param {string} [props.ogType] - Open Graph type (e.g. website, article)
 * @param {string} [props.ogImage] - Social share image path
 * @param {Object} [props.jsonLd] - Structured schema data in JSON-LD format
 */
const SEOHead = ({
  title,
  description,
  keywords = "transport company in Ahmedabad, logistics company in Ahmedabad, goods transport service Ahmedabad, commercial transport company, road transport services Gujarat, industrial goods transport, full truck load service, part load transport service, door-to-door goods transport, transport services for manufacturers, transport company for exporters",
  canonicalUrl,
  ogType = "website",
  ogImage = "/images/navgati-og-preview.jpg",
  jsonLd
}) => {
  const currentUrl = canonicalUrl || (typeof window !== 'undefined' ? window.location.href : '');
  const siteName = "NavGati Transport & Logistics";

  return (
    <Helmet>
      {/* Standard Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <link rel="canonical" href={currentUrl} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={ogType} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:image" content={ogImage} />

      {/* Twitter Cards */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* Structured Schema JSON-LD */}
      {jsonLd && (
        <script type="application/ld+json">
          {JSON.stringify(jsonLd)}
        </script>
      )}
    </Helmet>
  );
};

export default SEOHead;
