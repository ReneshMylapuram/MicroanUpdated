export default function Logo({ className = '' }) {
  return (
    <a href="#top" className={`inline-flex items-center gap-3 rounded-full focus:outline-none focus:ring-2 focus:ring-teal focus:ring-offset-4 ${className}`} aria-label="Microan home">
      <svg className="h-11 w-11" viewBox="0 0 64 64" role="img" aria-label="Microan interlocking hands logo">
        <path
          d="M31.7 8.6c10.8 0 19.6 8.8 19.6 19.7 0 7.6-4.3 14.2-10.7 17.5-1.7.9-3.7.4-4.8-1.1L25.5 30.2c-1.6-2.3-1.1-5.4 1.2-7l13.6-9.8c-2.5-1.3-5.4-2-8.6-2-9.3 0-17 6.9-18.2 15.9-.2 1.7-1.7 3-3.4 3H8.3C8.6 18.3 18.9 8.6 31.7 8.6Z"
          fill="#1E4B4A"
        />
        <path
          d="M32.3 55.4c-10.8 0-19.6-8.8-19.6-19.7 0-7.6 4.3-14.2 10.7-17.5 1.7-.9 3.7-.4 4.8 1.1l10.3 14.5c1.6 2.3 1.1 5.4-1.2 7L23.7 50.6c2.5 1.3 5.4 2 8.6 2 9.3 0 17-6.9 18.2-15.9.2-1.7 1.7-3 3.4-3h1.8c-.3 12-10.6 21.7-23.4 21.7Z"
          fill="#A8C3A0"
        />
      </svg>
      <span className="text-lg font-semibold tracking-[0.08em] text-teal">MICROAN</span>
    </a>
  );
}
