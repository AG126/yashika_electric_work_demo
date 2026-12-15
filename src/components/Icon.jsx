const PATHS = {
  bolt: <path d="M13 2 4 14h7l-1 8 9-12h-7z" />,
  cable: (<><path d="M4 8h6a4 4 0 0 1 4 4v0a4 4 0 0 0 4 4h2" /><path d="M4 16h4" /><circle cx="21" cy="16" r="1.2" /><circle cx="3" cy="8" r="1.2" /></>),
  panel: (<><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 8h3M8 12h3M8 16h3M15 8h1M15 12h1M15 16h1" /></>),
  pipe: (<><path d="M3 9h12a3 3 0 0 1 3 3v6" /><path d="M3 5v8M15 5v4M17 18h2v3h-2z" /></>),
  air: (<><path d="M3 8h10a3 3 0 1 0-3-3" /><path d="M3 12h15a3 3 0 1 1-3 3" /><path d="M3 16h6" /></>),
  drop: <path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z" />,
  wrench: <path d="M14.5 6.5a4 4 0 0 0 5 5L11 20a2.1 2.1 0 0 1-3-3l8.5-8.5a4 4 0 0 1-2-2z" />,
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z" />,
  chat: <path d="M4 5h16v11H9l-5 4z" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  grid: (<><rect x="4" y="4" width="7" height="7" rx="1.5" /><rect x="13" y="4" width="7" height="7" rx="1.5" /><rect x="4" y="13" width="7" height="7" rx="1.5" /><rect x="13" y="13" width="7" height="7" rx="1.5" /></>),
  inbox: <path d="M4 13h4l1.5 3h5L16 13h4M4 13l2-8h12l2 8v6H4z" />,
  briefcase: (<><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5h6v2M3 13h18" /></>),
  users: (<><circle cx="9" cy="8" r="3.2" /><path d="M3 20a6 6 0 0 1 12 0" /><path d="M16 5.2a3 3 0 0 1 0 5.6M18 14.5A6 6 0 0 1 21 20" /></>),
  wallet: (<><path d="M4 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4z" /><path d="M4 7l12-3v3M16 13.5h2" /></>),
  file: (<><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4M9 12h6M9 16h6" /></>),
  image: (<><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="9" cy="10" r="1.6" /><path d="m4 18 5-5 4 4 3-3 4 4" /></>),
  more: <path d="M5 12h.01M12 12h.01M19 12h.01" strokeWidth="3.2" />,
  edit: <path d="M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4" />,
  user: (<><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>),
  lock: (<><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></>),
  logout: <path d="M10 4H5v16h5M15 8l4 4-4 4M9 12h10" />,
  check: <path d="m5 12 5 5 9-10" />,
  pin: (<><path d="M12 21s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12z" /><circle cx="12" cy="9" r="2.5" /></>),
  play: <path d="M8 5v14l11-7z" />,
  arrowL: <path d="m14 5-7 7 7 7" />,
  arrowR: <path d="m10 5 7 7-7 7" />,
  plus: <path d="M12 5v14M5 12h14" />,
  trash: <path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13" />,
  quote: <path d="M5 17c0-5 2-8 5-9M13 17c0-5 2-8 5-9M5 17h5v-4H5zM13 17h5v-4h-5z" />,
}

export default function Icon({ name, size = 22, className = '' }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[name] || PATHS.bolt}
    </svg>
  )
}
