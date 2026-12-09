'use client';

import { useEffect, useState, type ReactNode } from 'react';

const PLAY_BASE =
  'https://play.google.com/store/apps/details?id=com.jpsantiago.katolikupido';

function playUrl(source: string, medium: string, campaign?: string) {
  const parts = [
    `utm_source=${encodeURIComponent(source)}`,
    `utm_medium=${encodeURIComponent(medium)}`,
  ];
  if (campaign) parts.push(`utm_campaign=${encodeURIComponent(campaign)}`);
  return `${PLAY_BASE}&referrer=${encodeURIComponent(parts.join('&'))}`;
}

/**
 * Link to the Google Play listing. If the visitor arrived from an ad with
 * ?utm_source=...&utm_campaign=... in the address, those values are passed
 * to Google Play so installs can be traced back to the ad.
 */
export function PlayLink({
  medium,
  className,
  children,
}: {
  medium: string;
  className?: string;
  children: ReactNode;
}) {
  const [href, setHref] = useState(() => playUrl('website', medium));

  useEffect(() => {
    try {
      const q = new URLSearchParams(window.location.search);
      const source = q.get('utm_source');
      const campaign = q.get('utm_campaign') || undefined;
      if (source) setHref(playUrl(source, medium, campaign));
    } catch {
      /* keep the default link */
    }
  }, [medium]);

  return (
    <a className={className} href={href} rel="noopener">
      {children}
    </a>
  );
}

/** Katolikupido is Android only for now, so tell iPhone visitors early. */
export function IosNote() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      const ua = navigator.userAgent;
      const iPadOS = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
      setShow(/iPhone|iPad|iPod/i.test(ua) || iPadOS);
    } catch {
      /* ignore */
    }
  }, []);

  return (
    <p className="kp-ios" role="status" hidden={!show}>
      Katolikupido is on Android for now. Open this page on an Android phone to
      download it.
    </p>
  );
}
