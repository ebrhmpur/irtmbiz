import { FEATURE_ITEMS, type FeatureItem } from "@/lib/data/home.data";

const FeatureIllustration = ({ id }: { id: FeatureItem["id"] }) => {
  if (id === "consulting") {
    return (
      <svg viewBox="0 0 120 96" className="w-28 h-24" fill="none">
        <rect
          x="20"
          y="24"
          width="38"
          height="58"
          rx="2"
          stroke="#2D3742"
          strokeWidth="2"
        />
        <rect
          x="12"
          y="42"
          width="18"
          height="40"
          rx="1"
          stroke="#2D3742"
          strokeWidth="2"
          fill="#FFFFFF"
        />
        <line x1="28" y1="34" x2="36" y2="34" stroke="#2D3742" strokeWidth="2" />
        <line x1="28" y1="44" x2="36" y2="44" stroke="#2D3742" strokeWidth="2" />
        <line x1="28" y1="54" x2="36" y2="54" stroke="#2D3742" strokeWidth="2" />
        <line x1="8" y1="82" x2="112" y2="82" stroke="#2D3742" strokeWidth="2" />
        <path
          d="M76 28C65.5 28 57 36.5 57 47C57 60.5 76 78 76 78C76 78 95 60.5 95 47C95 36.5 86.5 28 76 28Z"
          fill="#117A37"
          fillOpacity="0.18"
          stroke="#117A37"
          strokeWidth="2"
        />
        <circle
          cx="76"
          cy="47"
          r="7"
          fill="#FFFFFF"
          stroke="#117A37"
          strokeWidth="2"
        />
      </svg>
    );
  }

  if (id === "comparison") {
    return (
      <svg viewBox="0 0 120 96" className="w-28 h-24" fill="none">
        <circle cx="60" cy="36" r="10" stroke="#2D3742" strokeWidth="2" />
        <path
          d="M44 58C44 50 51 46 60 46C69 46 76 50 76 58"
          stroke="#2D3742"
          strokeWidth="2"
        />
        <rect
          x="24"
          y="58"
          width="72"
          height="24"
          rx="2"
          stroke="#2D3742"
          strokeWidth="2"
          fill="#FFFFFF"
        />
        <rect
          x="48"
          y="64"
          width="24"
          height="12"
          rx="1"
          stroke="#2D3742"
          strokeWidth="1.5"
        />
        <circle
          cx="88"
          cy="28"
          r="10"
          fill="#117A37"
          fillOpacity="0.18"
          stroke="#117A37"
          strokeWidth="2"
        />
        <path
          d="M88 23V33M85 26H91M85 30H91"
          stroke="#117A37"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <line x1="26" y1="22" x2="26" y2="38" stroke="#2D3742" strokeWidth="2" />
        <line x1="33" y1="28" x2="33" y2="38" stroke="#2D3742" strokeWidth="2" />
        <line x1="40" y1="18" x2="40" y2="38" stroke="#2D3742" strokeWidth="2" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 120 96" className="w-28 h-24" fill="none">
      <circle cx="44" cy="28" r="9" stroke="#2D3742" strokeWidth="2" />
      <path
        d="M28 54C28 44 35 39 44 39C53 39 58 44 60 52H74"
        stroke="#2D3742"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M28 54V80M44 54V80"
        stroke="#2D3742"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <rect
        x="68"
        y="34"
        width="30"
        height="22"
        rx="2"
        stroke="#117A37"
        strokeWidth="2"
        fill="#117A37"
        fillOpacity="0.12"
      />
      <line x1="83" y1="56" x2="83" y2="64" stroke="#2D3742" strokeWidth="2" />
      <line x1="60" y1="64" x2="104" y2="64" stroke="#2D3742" strokeWidth="2" />
      <line x1="72" y1="64" x2="72" y2="82" stroke="#2D3742" strokeWidth="2" />
      <line x1="94" y1="64" x2="94" y2="82" stroke="#2D3742" strokeWidth="2" />
    </svg>
  );
};

const ComponentHomeFeatures = () => {
  return (
    <section id="services" className="max-w-6xl mx-auto px-gutter-lg py-section">
      <div className="flex items-center justify-center gap-gutter-md mb-10">
        <span className="w-8 h-1 rounded-full bg-brand-green" />
        <h2 className="font-headline text-headline-lg text-light-on-surface text-center">
          بازرگانی ایران و ترکمنستان
        </h2>
        <span className="w-8 h-1 rounded-full bg-brand-green" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
        {FEATURE_ITEMS.map((item) => (
          <article
            key={item.id}
            className="bg-light-surface rounded-md shadow-[0_4px_20px_rgba(0,0,0,0.06)] p-gutter-lg text-center flex flex-col items-center gap-gutter-sm h-full"
          >
            <div
              className="w-28 h-24 flex items-center justify-center mb-gutter-xs"
              aria-hidden="true"
            >
              <FeatureIllustration id={item.id} />
            </div>
            <header>
              <h3 className="font-title text-title-md text-light-on-surface">
                {item.title}
              </h3>
            </header>
            <div>
              <p
                className={`font-body text-body-sm text-light-on-surface-variant${
                  item.balanceDescription ? " text-balance" : ""
                }`}
              >
                {item.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ComponentHomeFeatures;
