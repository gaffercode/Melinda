import { OximeterFigureControl } from "./OximeterFigureControl";

export function OximeterFigure() {
  return (
    <figure className="grid gap-5 rounded-xl border border-[var(--card-line)] bg-[var(--page-background-1)] p-5 md:grid-cols-2 md:items-center">
      <OximeterFigureControl>
        <svg viewBox="0 0 400 238" role="img" aria-labelledby="oximeter-title oximeter-desc" className="h-auto w-full">
          <title id="oximeter-title">Diagram potongan sensor oksimeter transmisi</title>
          <desc id="oximeter-desc">Pemancar cahaya di atas, jaringan di tengah, dan detektor cahaya di bawah.</desc>
          <ellipse cx="197" cy="187" rx="148" ry="30" fill="#d9eceb" />
          {/* Lower housing, then detector, tissue, and emitter in depth order. */}
          <path d="M79 149 240 92 333 140 171 198 79 163Z" fill="#078d8f" />
          <path d="M171 184 333 126 333 140 171 198Z" fill="#055f61" />
          <path d="M79 149 240 92 333 126 171 184Z" fill="#41929a" />
          <path d="M175 148 211 135 235 145 198 158Z" fill="#133e47" stroke="#c4e4e4" strokeWidth="2" />
          <path d="M111 128 251 77 288 95 148 147Z" fill="#d89774" stroke="#a86a50" />
          <path d="M111 116 251 65 288 83 148 134Z" fill="#f5bf9f" />
          <path d="M111 116v12l37 19v-13Z" fill="#e9aa88" />
          <path d="M148 134 288 83v12l-140 52Z" fill="#c17e61" />
          <path d="M126 78 258 31 318 55 186 103Z" fill="#63aab0" stroke="#1c737c" />
          <path d="M126 78v14l60 25v-14Z" fill="#287883" />
          <path d="M186 103 318 55v14l-132 48Z" fill="#078d8f" />
          <path d="M160 78 224 54 271 72 207 96Z" fill="#c5e0e0" stroke="#2a7d88" />
          <path d="M187 98 214 88 235 97 208 107Z" fill="#0f172a" />
          <circle cx="197" cy="103" r="4" fill="#b7342d" />
          <circle cx="215" cy="96" r="4" fill="#916fba" />
          <g className="oximeter-light" fill="none" strokeWidth="3" strokeDasharray="5 4">
            <path d="M197 107v39" stroke="#b7342d" />
            <path d="M215 100v39" stroke="#65458e" />
          </g>
          <g fill="none" stroke="#078d8f" strokeWidth="1.5">
            <path d="M213 99 267 91h72" />
            <path d="M272 106 300 112h39" />
            <path d="M220 148 286 158h53" />
          </g>
          <g fontFamily="inherit" fontSize="13" fontWeight="600" textAnchor="middle" fill="#fff">
            <circle cx="350" cy="91" r="10" fill="#078d8f" /><text x="350" y="96">1</text>
            <circle cx="350" cy="112" r="10" fill="#078d8f" /><text x="350" y="117">2</text>
            <circle cx="350" cy="158" r="10" fill="#078d8f" /><text x="350" y="163">3</text>
          </g>
        </svg>
      </OximeterFigureControl>
      <figcaption>
        <h2 className="melinda-h2">Cara kerja sensor oksimeter</h2>
        <ol className="melinda-body mt-3 list-decimal space-y-2 pl-5">
          <li>Pemancar mengirim cahaya merah dan inframerah melalui jaringan.</li>
          <li>Jaringan dan darah menyerap sebagian cahaya. Jalur inframerah diberi warna ungu pada diagram.</li>
          <li>Detektor menangkap cahaya yang lolos. Alat memakai perubahan sinyal untuk memperkirakan kadar oksigen dalam darah.</li>
        </ol>
        <p className="melinda-caption mt-3">Diagram edukasi sensor generik. Sumber: <a className="patient-inline-action" href="https://www.nhlbi.nih.gov/news/2023/updating-pulse-oximeters">NIH/NHLBI</a>.</p>
      </figcaption>
    </figure>
  );
}
