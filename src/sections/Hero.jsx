import Logo from '../components/Logo.jsx';

const DONATE_URL = 'https://buy.stripe.com/test_dRmdR33ra7ZzdkSgiL1Nu00';

export default function Hero() {
  return (
    <header id="top" className="relative isolate overflow-hidden px-5 pb-24 pt-6 sm:px-8 lg:pb-32">
      <div className="soft-ribbon" aria-hidden="true" />
      <div className="floating-loop loop-one" aria-hidden="true" />
      <div className="floating-loop loop-two" aria-hidden="true" />

      <nav className="mx-auto flex max-w-[1180px] items-center justify-between rounded-full border border-teal/10 bg-white/80 p-2 pl-4 shadow-sm backdrop-blur" aria-label="Main navigation">
        <Logo />
        <div className="hidden items-center gap-2 md:flex">
          <a className="nav-pill" href="#dashboard">Transparency</a>
          <a className="nav-pill" href="#mission">Mission</a>
          <a className="nav-pill" href="#process">Process</a>
          <a className="nav-pill" href="#impact">Impact</a>
          <a className="nav-pill" href="#contact">Contact</a>
        </div>
        <a className="btn-primary" href={DONATE_URL} target="_blank" rel="noopener noreferrer">Donate</a>
      </nav>

      <div className="mx-auto grid max-w-[1180px] items-center gap-12 pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:pt-28">
        <div data-reveal>
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.24em] text-teal/70">Community capital, locally accountable</p>
          <h1 className="max-w-4xl text-5xl font-semibold leading-[1.02] tracking-[0.01em] text-teal sm:text-7xl lg:text-[88px]">
            Small loans that keep neighbors moving.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-ink/72 sm:text-xl">
            Microan provides low-interest 2-3% liquidity loans to local people and small businesses, funded entirely by community donations.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a className="btn-primary btn-large" href="#dashboard">See our impact</a>
            <a className="btn-secondary btn-large" href={DONATE_URL} target="_blank" rel="noopener noreferrer">Donate</a>
          </div>
        </div>

        <div className="hero-orbit" data-reveal aria-label="Microan fund flow illustration">
          <div className="orbit-ring">
            <div className="orbit-hand teal-hand" />
            <div className="orbit-hand sage-hand" />
            <div className="fund-core">
              <span>$5k</span>
              <small>community fund</small>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
