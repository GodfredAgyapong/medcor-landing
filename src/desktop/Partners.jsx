import britannia from '../assets/logos/britannia.webp'
import internationalMaritime from '../assets/logos/international-maritime-hospital.webp'
import theBankHospital from '../assets/logos/the-bank-hospital.webp'
import jubailHospital from '../assets/logos/jubail-hospital.webp'
import bethel1 from '../assets/logos/bethel-dental-care-1.webp'
import bethel2 from '../assets/logos/bethel-dental-care-2.webp'
import partner1 from '../assets/logos/partner-1.webp'
import partner2 from '../assets/logos/partner-2.webp'
import partner3 from '../assets/logos/partner-3.webp'
import luccaHealth from '../assets/logos/lucca-health.svg'

const LOGOS = [
  { src: britannia, alt: 'Britannia', width: 117, height: 30 },
  { src: internationalMaritime, alt: 'International Maritime Hospital', width: 117, height: 30 },
  { src: theBankHospital, alt: 'The Bank Hospital', width: 67, height: 30 },
  { src: jubailHospital, alt: 'Jubail Hospital', width: 84, height: 30 },
  { src: bethel1, alt: 'Bethel Dental Care', width: 60, height: 30 },
  { src: bethel2, alt: 'Bethel Dental Care', width: 60, height: 30 },
  { src: partner1, alt: 'Partner hospital', width: 60, height: 60 },
  { src: partner2, alt: 'Partner hospital', width: 145, height: 59 },
  { src: partner3, alt: 'Partner hospital', width: 60, height: 60 },
  { src: luccaHealth, alt: 'Lucca Health', width: 211, height: 30 },
]

function LogoRow({ ariaHidden = false }) {
  return (
    <ul
      className="flex shrink-0 items-center gap-[55px] pr-[55px]"
      aria-hidden={ariaHidden || undefined}
    >
      {LOGOS.map(({ src, alt, width, height }, index) => (
        <li key={`${alt}-${index}`} className="shrink-0">
          <img loading="lazy" decoding="async"
            src={src}
            alt={ariaHidden ? '' : alt}
            width={width}
            height={height}
            style={{ width, height }}
            className="block object-cover"
          />
        </li>
      ))}
    </ul>
  )
}

export default function Partners() {
  return (
    <div className="flex w-full flex-col items-center gap-4">
      <p className="font-display w-full text-center text-[18px] leading-7 text-ink-500">
        Trusted by leading health facilities in the AMTC network
      </p>

      {/*
        The row is wider than the frame in the design, so it reads as a
        continuous band. Two identical copies scroll as one track and the
        animation loops at -50%, which lands copy two exactly where copy one
        started. Hovering pauses it; reduced motion leaves it still.
      */}
      <div className="marquee relative w-full overflow-hidden">
        <div className="marquee-track flex w-max items-center">
          <LogoRow />
          <LogoRow ariaHidden />
        </div>
      </div>
    </div>
  )
}
