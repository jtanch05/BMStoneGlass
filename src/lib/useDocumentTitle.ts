import { useEffect } from 'react';

const SITE_NAME = 'BM Stone & Glass';

/**
 * Sets the document <title> for the current page.
 * Automatically appends the site name.
 * 
 * Usage: useDocumentTitle('Products')
 * Result: "Products | BM Stone & Glass"
 */
export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title
      ? `${title} | ${SITE_NAME}`
      : `${SITE_NAME} — Industrial PPE, Glass & Stone Engineering | Malaysia`;
  }, [title]);
}
