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

// The cluster is hand-placed on a 342 x 201.074 box in the design.
const BOX_W = 342
const BOX_H = 201.074

const LOGOS = [
  { src: britannia, alt: 'Britannia', x: 19.075, y: 0, w: 99.45, h: 25.552 },
  {
    src: internationalMaritime,
    alt: 'International Maritime Hospital',
    x: 142.525,
    y: 0.059,
    w: 99.45,
    h: 25.433,
  },
  { src: theBankHospital, alt: 'The Bank Hospital', x: 265.975, y: 0.121, w: 56.95, h: 25.311 },
  { src: jubailHospital, alt: 'Jubail Hospital', x: 22.8, y: 54.26, w: 71.4, h: 25.585 },
  { src: bethel1, alt: 'Bethel Dental Care', x: 118.2, y: 54.344, w: 51, h: 25.416 },
  { src: bethel2, alt: 'Bethel Dental Care', x: 193.2, y: 54.344, w: 51, h: 25.416 },
  { src: partner1, alt: 'Partner hospital', x: 268.2, y: 41.552, w: 51, h: 51 },
  { src: partner2, alt: 'Partner hospital', x: 71.875, y: 108.977, w: 123.25, h: 50.15 },
  { src: partner3, alt: 'Partner hospital', x: 219.125, y: 108.552, w: 51, h: 51 },
  { src: luccaHealth, alt: 'Lucca Health', x: 81.325, y: 175.552, w: 179.35, h: 25.522 },
]

const pct = (value, basis) => `${(value / basis) * 100}%`

export default function MobilePartners() {
  return (
    <div className="flex w-full flex-col items-center">
      <h2 className="font-display w-full text-center text-[13px] leading-[21px] whitespace-nowrap text-ink-500">
        Trusted by leading health facilities in the AMTC network
      </h2>

      {/*
        Positions are percentages of the design box, so the whole composition
        scales with the gutter instead of sitting stranded on wider phones.
      */}
      <div
        className="relative mt-5 w-[calc(100%-48px)]"
        style={{ aspectRatio: `${BOX_W} / ${BOX_H}` }}
      >
        {LOGOS.map(({ src, alt, x, y, w, h }, index) => (
          <img loading="lazy" decoding="async"
            key={`${alt}-${index}`}
            src={src}
            alt={alt}
            className="absolute object-cover"
            style={{
              left: pct(x, BOX_W),
              top: pct(y, BOX_H),
              width: pct(w, BOX_W),
              height: pct(h, BOX_H),
            }}
          />
        ))}
      </div>
    </div>
  )
}
