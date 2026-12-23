"use client";

import { useState } from "react";

export default function SupportWidget() {
  const [open, setOpen] = useState(false);

  return (
    <div className="support-widget">
      {open && (
        <section className="support-panel" aria-label="Support information">
          <div className="support-panel-head">
            <span className="support-live-dot" />
            <div>
              <strong>SophiaFanpage Support</strong>
              <small>We’re here to help</small>
            </div>
            <button className="support-close" onClick={() => setOpen(false)} aria-label="Close support panel">×</button>
          </div>
          <p>Need help with your account or membership? Send our support team a message.</p>
          <a className="support-email" href="mailto:elroicarlos41@gmail.com?subject=SophiaFanpage%20Support">
            <span aria-hidden="true">✉</span> Email support
          </a>
          <small className="support-response-note">For your security, never email passwords or gift-card PINs.</small>
        </section>
      )}
      <button
        className={`support-launcher${open ? " is-open" : ""}`}
        onClick={() => setOpen(value => !value)}
        aria-expanded={open}
        aria-label={open ? "Close support" : "Open support"}
      >
        <span className="support-pulse" />
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 5.8A2.8 2.8 0 0 1 6.8 3h10.4A2.8 2.8 0 0 1 20 5.8v7.4a2.8 2.8 0 0 1-2.8 2.8h-5.1l-4.4 3.3c-.7.5-1.7 0-1.7-.9V16A2.8 2.8 0 0 1 4 13.2V5.8Z" />
          <path d="M8 8h8M8 11.5h5" />
        </svg>
        <span className="support-launcher-label">Support</span>
      </button>
    </div>
  );
}
