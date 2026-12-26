// „Fehler melden“ in der Fußzeile: ergänzt Betreff und Adresse der gerade geöffneten Seite.
import React from 'react';
import LinkItem from '@theme-original/Footer/LinkItem';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useLocation} from '@docusaurus/router';

export default function LinkItemWrapper({item, ...props}) {
  const {siteConfig} = useDocusaurusContext();
  const {pathname} = useLocation();
  if (!item.href?.startsWith('mailto:')) return <LinkItem item={item} {...props} />;
  const betreff = encodeURIComponent(`Fehler auf ${siteConfig.title}`);
  const text = encodeURIComponent(`Seite: ${siteConfig.url}${pathname}\r\n\r\nWas stimmt nicht?\r\n\r\n\r\nFalls vorhanden, Link zur richtigen Quelle:\r\n`);
  return <LinkItem item={{...item, href: `${item.href}?subject=${betreff}&body=${text}`}} {...props} />;
}
