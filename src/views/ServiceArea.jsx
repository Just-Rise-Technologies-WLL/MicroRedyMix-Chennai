import React, { useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { useQuoteModal } from '../context/QuoteModalContext';
import plantImg from '../assets/real_batching_plant.webp';
import pumpingImg from '../assets/real_site_pumping.webp';
import fleetImg from '../assets/real_fleet_yard.webp';
import mixersImg from '../assets/real_site_mixers.webp';

const DISTRICT_DATA = {
  chennai: {
    slug: 'chennai',
    name: 'Chennai District',
    shortName: 'Chennai',
    altSpellings: 'Chennai Metropolitan Area (North, Central, West & South Chennai)',
    heroImage: mixersImg,
    eyebrow: 'DUAL-PLANT COVERAGE • CHENNAI METRO',
    h1: 'ISO 9001:2015 Ready-Mix Concrete Supplier in Chennai',
    intro:
      'Micro ReadyMix Concrete delivers IS-certified ready-mix concrete (M7.5 to M90) across North, West, Central, and South Chennai. Backed by dual automated 60 Cu.m/hr Schwing Stetter batching plants in Poonamallee (Unit I) and Mambakkam (Unit II), 18 GPS-tracked transit mixers, and 400m high-reach concrete line pumps.',
    dispatchPlant: 'Dual Dispatch: Unit I (Poonamallee) & Unit II (Mambakkam)',
    plantPhone: '+91 75502 53167',
    plantPhoneHref: 'tel:+917550253167',
    transitTime: '30 – 75 mins slump-controlled GPS delivery across Chennai',
    corridors: [
      'Anna Nagar, Mogappair, Koyambedu & Ambattur Industrial Estate',
      'Porur, Iyyappanthangal, Valasaravakkam, Vadapalani & Guindy',
      'Velachery, Adyar, Thiruvanmiyur, Perungudi & Sholinganallur (OMR)',
      'Madhavaram, Manali, Kolathur, T. Nagar, Mylapore & ECR Belt'
    ],
    projectTypes: [
      {
        title: 'High-Rise Residential & Luxury Villas',
        desc: 'Consistent M20, M25, M30, and M35 structural mixes for multi-storey RCC frames, podium slabs, raft foundations, and watertight basements.'
      },
      {
        title: 'Commercial IT Parks & Metro Infrastructure',
        desc: 'High-strength M40–M90 grades, Self-Compacting Concrete (SCC), and continuous night-pour logistics with dedicated Schwing Stetter line pumps.'
      },
      {
        title: 'Industrial Warehouses & Heavy Flooring',
        desc: 'Fiber-reinforced and low-shrinkage concrete engineered for high axle-load industrial floors and commercial complexes.'
      }
    ],
    faqs: [
      {
        q: 'How fast can Micro ReadyMix deliver RMC to sites inside Chennai city?',
        a: 'Because we operate two strategic plants — Unit I at Poonamallee (covering West & North Chennai) and Unit II at Mambakkam (covering South & East/OMR Chennai) — we maintain optimal transit times and fresh slump retention even during peak city traffic, including dedicated night-pour schedules.'
      },
      {
        q: 'Do you provide concrete line pumping for narrow Chennai residential streets and multi-storey slabs?',
        a: 'Yes. We operate Schwing Stetter stationary concrete line pumps (Models 1800, 1400, and 1420) capable of pumping horizontally and vertically up to 400 meters for tight urban plots and high-rise apartments.'
      },
      {
        q: 'Are cube compression test reports provided with Chennai RMC deliveries?',
        a: 'Every batch is computer-logged and tested in our Aimil compression & flexural testing laboratory per IS 456 and IS 4926 standards, with 7-day and 28-day strength certificates issued to clients.'
      }
    ]
  },

  tiruvallur: {
    slug: 'tiruvallur',
    name: 'Tiruvallur District',
    shortName: 'Tiruvallur (Thiruvallur)',
    altSpellings: 'Tiruvallur / Thiruvallur District & Western-Northern Industrial Belt',
    heroImage: plantImg,
    eyebrow: 'FAST DISPATCH FROM UNIT I (POONAMALLEE)',
    h1: 'Ready-Mix Concrete (RMC) Supplier in Tiruvallur District',
    intro:
      'Supplying high-performance ready-mix concrete across Tiruvallur (Thiruvallur) District directly from our Unit I automated Schwing Stetter batching plant at Sithukadu, Poonamallee. Ideal for SIPCOT industrial factories, logistics parks, NH-716 / Chennai–Tirupati highway corridors, and residential layouts.',
    dispatchPlant: 'Unit I — Poonamallee Plant (Survey No: 183/1A, Sithukadu, Chennai – 600076)',
    plantPhone: '+91 89258 66400',
    plantPhoneHref: 'tel:+918925866400',
    transitTime: '15 – 60 mins direct highway dispatch via Poonamallee – Avadi – Tiruvallur corridor',
    corridors: [
      'Poonamallee, Thirumazhisai Industrial Estate, Avadi & Pattabiram',
      'Tiruvallur Town, Kakkalur SIPCOT Industrial Park & Veppampattu',
      'Red Hills, Puzhal, Karanodai, Ponneri & Gummidipoondi SIPCOT',
      'Thiruninravur, Nemam, Mappedu Logistics Parks & Outer Ring Road (ORR)'
    ],
    projectTypes: [
      {
        title: 'SIPCOT Manufacturing Plants & PEB Foundations',
        desc: 'High-volume M25, M30, and M35 pours for heavy machine foundations, PEB pedestals, retaining walls, and Kakkalur / Thirumazhisai factory buildings.'
      },
      {
        title: ' Grade-A Warehousing & Container Yards',
        desc: 'Steel/polypropylene Fiber-Reinforced Concrete (FRC) and laser-screed-compatible mixes for crack-free heavy-duty logistics floors along ORR & Mappedu.'
      },
      {
        title: 'Residential Townships & Institutional Campuses',
        desc: 'IS-certified M10–M30 concrete for plotted villa communities, engineering colleges, hospitals, and municipal infrastructure across Avadi & Tiruvallur.'
      }
    ],
    faqs: [
      {
        q: 'Which Micro ReadyMix plant supplies Tiruvallur (Thiruvallur), Avadi, and Kakkalur SIPCOT?',
        a: 'Our Unit I batching plant at Sithukadu, Poonamallee (+91 89258 66400) sits directly at the Tiruvallur District gateway, enabling 15 to 60 minute delivery across Thirumazhisai, Avadi, Pattabiram, Tiruvallur Town, Kakkalur SIPCOT, and Red Hills.'
      },
      {
        q: 'Can you handle large continuous industrial floor pours in Tiruvallur warehouses?',
        a: 'Yes. With 60 Cu.m/hour automated Schwing Stetter batching capacity, 18 transit mixers (6 to 10 Cu.m), and Fiber-Reinforced Concrete (FRC) mix designs, we routinely execute continuous high-volume warehouse and factory pours.'
      },
      {
        q: 'What concrete grades are most popular for Tiruvallur industrial and residential projects?',
        a: 'We supply M10/M15 PCC for levelling beds, M20/M25 for residential villas and apartments, and M30/M35/M40 + Fiber-Reinforced Concrete for heavy industrial slabs, machine foundations, and road pavements.'
      }
    ]
  },

  kanchipuram: {
    slug: 'kanchipuram',
    name: 'Kanchipuram District',
    shortName: 'Kanchipuram (Sriperumbudur & Oragadam)',
    altSpellings: 'Kanchipuram / Kancheepuram District, Sriperumbudur & Oragadam SIPCOT',
    heroImage: fleetImg,
    eyebrow: 'NH-48 INDUSTRIAL CORRIDOR • UNIT I & II COVERAGE',
    h1: 'Ready-Mix Concrete Supplier in Kanchipuram, Sriperumbudur & Oragadam',
    intro:
      'Trusted ISO 9001:2015 ready-mix concrete partner for Kanchipuram (Kancheepuram) District’s booming automotive, electronics, and residential belt. Rapid NH-48 & SH-57 transit-mixer dispatch covering Sriperumbudur, Oragadam SIPCOT, Irungattukottai, Sunguvarchatram, Kundrathur, and Kanchipuram.',
    dispatchPlant: 'Unit I — Poonamallee Plant (+91 89258 66400) & Unit II Support',
    plantPhone: '+91 89258 66400',
    plantPhoneHref: 'tel:+918925866400',
    transitTime: '20 – 65 mins express NH-48 & Kundrathur–Oragadam highway delivery',
    corridors: [
      'Sriperumbudur SIPCOT, Irungattukottai & Pennalur Industrial Belt',
      'Oragadam SIPCOT Automotive & Aerospace Corridor, Vallam & Vadakupattu',
      'Sunguvarchatram, Walajabad, Padappai & Kanchipuram Town',
      'Kundrathur, Mangadu, Somangalam & Parandur Growth Corridor'
    ],
    projectTypes: [
      {
        title: 'Automotive, Electronics & Heavy Industrial Plants',
        desc: 'Precision-batched M30–M60 structural concrete, Self-Compacting Concrete (SCC), and heavy equipment foundation mixes for Sriperumbudur & Oragadam factories.'
      },
      {
        title: 'Industrial Roads, Culverts & Stormwater Drains',
        desc: 'High flexural-strength pavement concrete (PQC), M30–M40 retaining wall concrete, and waterproof mixes tested in our Aimil laboratory.'
      },
      {
        title: 'Residential Layouts & Commercial Hubs',
        desc: 'Reliable on-time M20/M25 concrete and line-pump support for gated communities and commercial buildings in Kundrathur, Mangadu, and Kanchipuram.'
      }
    ],
    faqs: [
      {
        q: 'Do you supply ready-mix concrete to Sriperumbudur, Irungattukottai, and Oragadam SIPCOT?',
        a: 'Yes. Our Unit I plant in Poonamallee connects directly to NH-48 (Chennai–Bangalore Highway) and the Kundrathur–Oragadam road, ensuring fast GPS-tracked RMC supply across Sriperumbudur, Irungattukottai, Oragadam, and Sunguvarchatram.'
      },
      {
        q: 'Can Micro ReadyMix supply specialized mixes like Self-Compacting or High-Early-Strength Concrete in Kanchipuram?',
        a: 'Yes. We design and batch M7.5 to M90 grades, Self-Compacting Concrete (SCC), High-Early-Strength Concrete for fast-track factory shutdowns, Fiber-Reinforced Concrete, and Waterproof Concrete.'
      },
      {
        q: 'How do I estimate concrete volume and book a pour in Kanchipuram District?',
        a: 'Use our online Concrete Mix Calculator to compute exact Cubic Meters (Cu.m) or call our sales desk at +91 75502 53167 / Unit I at +91 89258 66400 for immediate site scheduling.'
      }
    ]
  },

  chengalpattu: {
    slug: 'chengalpattu',
    name: 'Chengalpattu District',
    shortName: 'Chengalpattu (Tambaram, GST Road & OMR)',
    altSpellings: 'Chengalpattu District, Mambakkam, Tambaram, Maraimalai Nagar & OMR',
    heroImage: pumpingImg,
    eyebrow: 'LOCAL IN-DISTRICT PLANT • UNIT II (MAMBAKKAM)',
    h1: 'Ready-Mix Concrete Supplier in Chengalpattu, Tambaram & OMR',
    intro:
      'With our Unit II automated Schwing Stetter batching plant located right inside Chengalpattu District at Mambakkam (Vandalur Taluk), Micro ReadyMix Concrete offers unmatched delivery speed across Tambaram, Vandalur, Guduvancheri, Maraimalai Nagar, Mahindra World City, Kelambakkam, Siruseri OMR, and ECR.',
    dispatchPlant: 'Unit II — Mambakkam Plant (S.F. No: 280/1A, Medavakkam Main Rd, Vandalur Taluk – 600127)',
    plantPhone: '+91 89258 66391',
    plantPhoneHref: 'tel:+918925866391',
    transitTime: '10 – 55 mins direct dispatch from our Mambakkam (Vandalur Taluk) plant',
    corridors: [
      'Mambakkam, Medavakkam, Pallikaranai, Ponmar & Thalambur',
      'Tambaram, Pallavaram, Chromepet, Perungalathur & Vandalur',
      'Guduvancheri, Urapakkam, Maraimalai Nagar SIPCOT, Singaperumal Koil & Mahindra World City',
      'Kelambakkam, Siruseri SIPCOT IT Park (OMR), Thiruporur, Chengalpattu Town & Kovalam (ECR)'
    ],
    projectTypes: [
      {
        title: 'OMR High-Rise Apartments & IT Campuses',
        desc: 'High-strength M25–M60 concrete with 400m vertical Schwing Stetter line pumping for OMR towers, Siruseri IT buildings, and Kelambakkam townships.'
      },
      {
        title: 'GST Road & Maraimalai Nagar Industrial Facilities',
        desc: 'ISO 9001:2015 quality-assured structural concrete for Maraimalai Nagar SIPCOT, Mahindra World City factories, and GST Road commercial developments.'
      },
      {
        title: 'ECR Coastal Villas & Waterproof Foundations',
        desc: 'Sulfate-resistant, low-permeability waterproof concrete and durable M25/M30 mixes tailored for coastal ECR villas and resorts.'
      }
    ],
    faqs: [
      {
        q: 'Where is Micro ReadyMix Concrete’s batching plant in Chengalpattu District?',
        a: 'Our Unit II batching plant is located at S.F. No: 280/1A, Medavakkam Main Road, Mambakkam, Vandalur Taluk, Chengalpattu District – 600127 (+91 89258 66391), placing us minutes away from Tambaram, Vandalur, Kelambakkam, OMR, and GST Road.'
      },
      {
        q: 'Do you supply waterproof and coastal-grade concrete for ECR and Kelambakkam projects?',
        a: 'Yes. We supply specialized waterproof concrete, GGBS/fly-ash blended durable mixes, and M25–M50 structural grades ideal for high water-table areas and coastal ECR constructions.'
      },
      {
        q: 'What is the minimum order quantity and mixer capacity available in Chengalpattu?',
        a: 'Our transit mixer fleet includes 6 Cu.m, 7 Cu.m, 8 Cu.m, and 10 Cu.m capacities with GPS tracking, along with stationary concrete line pumps for slabs of any scale.'
      }
    ]
  }
};

export default function ServiceArea() {
  const { district } = useParams();
  const { openQuoteModal } = useQuoteModal();
  const data = DISTRICT_DATA[district];

  useEffect(() => {
    if (!data) return;

    // Inject per-district BreadcrumbList + Service + FAQPage JSON-LD for Google Rich Snippets
    const scriptId = 'mrm-district-jsonld';
    let scriptEl = document.getElementById(scriptId);
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }

    const pageUrl = `https://microreadymixconcrete.com/areas/${data.slug}`;
    const schema = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://microreadymixconcrete.com/' },
            { '@type': 'ListItem', position: 2, name: `RMC in ${data.name}`, item: pageUrl }
          ]
        },
        {
          '@type': 'Service',
          name: `Ready-Mix Concrete Supply & Pumping in ${data.name}`,
          serviceType: 'Ready-Mix Concrete (RMC) Manufacturing & Concrete Line Pumping',
          provider: { '@id': 'https://microreadymixconcrete.com/#localbusiness' },
          areaServed: { '@type': 'AdministrativeArea', name: data.name },
          url: pageUrl,
          description: data.intro
        },
        {
          '@type': 'FAQPage',
          mainEntity: data.faqs.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: { '@type': 'Answer', text: item.a }
          }))
        }
      ]
    };

    scriptEl.textContent = JSON.stringify(schema);

    return () => {
      const existing = document.getElementById(scriptId);
      if (existing) existing.remove();
    };
  }, [data]);

  if (!data) {
    return <Navigate to="/" replace />;
  }

  const otherDistricts = Object.values(DISTRICT_DATA).filter((d) => d.slug !== data.slug);

  return (
    <section style={{ background: 'var(--color-bg-main)', position: 'relative' }}>
      <div className="vector-glow vector-glow-orange" style={{ top: '8%', right: '8%' }} />

      <div className="container">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" style={{ marginBottom: '1.25rem', fontSize: '0.86rem', color: 'var(--color-text-sub)' }}>
          <Link to="/" style={{ color: 'var(--color-brand)', textDecoration: 'none', fontWeight: 600 }}>Home</Link>
          <span style={{ margin: '0 0.5rem' }}>/</span>
          <span>Service Areas</span>
          <span style={{ margin: '0 0.5rem' }}>/</span>
          <strong style={{ color: 'var(--color-text-main)' }}>{data.name}</strong>
        </nav>

        {/* Hero Split Card */}
        <div
          className="reveal"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
            gap: '2.5rem',
            alignItems: 'center',
            background: '#FFFFFF',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-lg)',
            padding: '2.25rem',
            boxShadow: 'var(--shadow-md)',
            marginBottom: '3.5rem'
          }}
        >
          <div>
            <span className="calc-eyebrow-tag">{data.eyebrow}</span>
            <h1 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.45rem)', color: 'var(--color-text-main)', lineHeight: 1.2, marginBottom: '1rem' }}>
              {data.h1}
            </h1>
            <p style={{ fontSize: '0.98rem', lineHeight: 1.65, marginBottom: '1.25rem' }}>
              {data.intro}
            </p>

            <div
              style={{
                background: 'var(--color-bg-alt)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-sm)',
                padding: '0.9rem 1.1rem',
                marginBottom: '1.5rem',
                fontSize: '0.88rem'
              }}
            >
              <div style={{ marginBottom: '0.35rem' }}>
                <strong style={{ color: '#2B4226' }}>Dispatching Plant:</strong> {data.dispatchPlant}
              </div>
              <div>
                <strong style={{ color: '#2B4226' }}>Delivery Window:</strong> {data.transitTime}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="cta-button"
                onClick={() =>
                  openQuoteModal({
                    notes: `Enquiry for site in ${data.name}`
                  })
                }
              >
                Get {data.shortName.split(' ')[0]} RMC Quote →
              </button>
              <a href={data.plantPhoneHref} className="btn-secondary" style={{ textDecoration: 'none' }}>
                Call Plant: {data.plantPhone}
              </a>
            </div>
          </div>

          <div
            style={{
              width: '100%',
              height: '340px',
              borderRadius: 'var(--radius-md)',
              overflow: 'hidden',
              border: '1px solid var(--color-border)',
              boxShadow: 'var(--shadow-sm)'
            }}
          >
            <img
              src={data.heroImage}
              alt={data.h1}
              loading="eager"
              decoding="async"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
        </div>

        {/* Key Industrial & Residential Corridors Covered */}
        <div style={{ marginBottom: '4rem' }} className="reveal">
          <div className="section-title" style={{ marginBottom: '2rem' }}>
            <h2>Towns, Taluks &amp; <span>SIPCOT Corridors Covered</span></h2>
            <p>GPS-tracked transit mixer &amp; concrete line pump coverage across {data.altSpellings}.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
            {data.corridors.map((zone, idx) => (
              <div
                key={idx}
                style={{
                  background: '#FFFFFF',
                  border: '1px solid var(--color-border)',
                  borderLeft: '4px solid var(--color-brand)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '1.15rem 1.25rem',
                  boxShadow: 'var(--shadow-sm)',
                  fontWeight: 600,
                  fontSize: '0.94rem',
                  color: 'var(--color-text-main)'
                }}
              >
                {zone}
              </div>
            ))}
          </div>
        </div>

        {/* Concrete Applications in This District */}
        <div style={{ marginBottom: '4rem' }} className="reveal">
          <div className="section-title" style={{ marginBottom: '2rem' }}>
            <h2>Concrete Solutions for <span>{data.name} Projects</span></h2>
            <p>Engineered IS 456 &amp; IS 4926 mixes tailored to local soil, traffic, and structural requirements.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {data.projectTypes.map((pt, idx) => (
              <div key={idx} className="vm-card">
                <h3 style={{ fontSize: '1.18rem', color: '#2B4226', marginBottom: '0.5rem' }}>{pt.title}</h3>
                <p style={{ fontSize: '0.92rem' }}>{pt.desc}</p>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap', marginTop: '2rem' }}>
            <Link to="/products" className="btn-secondary" style={{ textDecoration: 'none' }}>
              Explore M7.5 – M90 Grades →
            </Link>
            <Link to="/calculator" className="btn-secondary" style={{ textDecoration: 'none' }}>
              Calculate Required Volume (Cu.m) →
            </Link>
          </div>
        </div>

        {/* District FAQ Section (Powers Google FAQ Rich Snippets) */}
        <div style={{ marginBottom: '4rem' }} className="reveal">
          <div className="section-title" style={{ marginBottom: '2rem' }}>
            <h2>Frequently Asked Questions — <span>{data.name}</span></h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '900px', margin: '0 auto' }}>
            {data.faqs.map((faq, idx) => (
              <div
                key={idx}
                style={{
                  background: '#FFFFFF',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-md)',
                  padding: '1.35rem 1.5rem',
                  boxShadow: 'var(--shadow-sm)'
                }}
              >
                <h3 style={{ fontSize: '1.05rem', color: '#2B4226', marginBottom: '0.45rem' }}>{faq.q}</h3>
                <p style={{ fontSize: '0.92rem', lineHeight: 1.6, margin: 0 }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Cross-Links to Neighboring Districts for Strong Internal SEO Link Equity */}
        <div
          className="reveal"
          style={{
            background: '#2B4226',
            borderRadius: 'var(--radius-lg)',
            padding: '2.5rem 2rem',
            color: '#FFFFFF',
            textAlign: 'center'
          }}
        >
          <h2 style={{ color: '#FFFFFF', fontSize: '1.65rem', marginBottom: '0.6rem' }}>
            Other Districts We Supply Across Greater Chennai
          </h2>
          <p style={{ color: 'rgba(244, 248, 243, 0.85)', marginBottom: '1.5rem', fontSize: '0.95rem' }}>
            Seamless multi-district concrete logistics from Poonamallee (Unit I) and Mambakkam (Unit II).
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
            {otherDistricts.map((d) => (
              <Link
                key={d.slug}
                to={`/areas/${d.slug}`}
                className="btn-secondary btn-on-olive"
                style={{ textDecoration: 'none' }}
              >
                RMC in {d.name} →
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
