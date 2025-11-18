import React from 'react'

export default {
  logo: (
    <>
      <span className="mr-2 font-extrabold hidden md:inline">EMI Portal</span>
      <span className="text-gray-600 font-normal hidden md:inline">
        Documentation
      </span>
    </>
  ),
  project: {
    link: 'https://github.com/your-org/emi-portal'
  },
  docsRepositoryBase: 'https://github.com/your-org/emi-portal/tree/main/document',
  titleSuffix: ' – EMI Portal Docs',
  head: (
    <>
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta httpEquiv="Content-Language" content="en" />
      <meta name="description" content="EMI Portal - Enterprise Banking Portal Documentation" />
      <meta name="og:description" content="EMI Portal - Enterprise Banking Portal Documentation" />
      <meta name="og:title" content="EMI Portal Documentation" />
      <meta name="apple-mobile-web-app-title" content="EMI Portal" />
    </>
  ),
  search: {
    placeholder: 'Search documentation...'
  },
  editLink: {
    text: 'Edit this page on GitHub →'
  },
  feedback: {
    content: 'Question? Give us feedback →',
    labels: 'feedback'
  },
  sidebar: {
    titleComponent: ({ title, type }) => {
      if (type === 'separator') {
        return <div style={{ fontWeight: 'bold', marginTop: 16 }}>{title}</div>
      }
      return <>{title}</>
    },
    defaultMenuCollapseLevel: 1,
    toggleButton: true
  },
  footer: {
    text: (
      <span>
        MIT {new Date().getFullYear()} © EMI Portal Documentation
      </span>
    )
  },
  toc: {
    backToTop: true
  }
}
