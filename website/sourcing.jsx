// An isolated example. These fictional offers are never used to populate a quote.
const deadline = 12;
const offers = [
  { id:'A', condition:'New build', unit:80000, freight:4000, ship:13, transit:1,
    warranty:24, documents:'Docs supplied',
    question:'Can the supplier bring the ship date forward or offer an equivalent unit? Check the revised arrival date before committing.' },
  { id:'B', condition:'New surplus', unit:87000, freight:2000, ship:8, transit:2,
    warranty:12, documents:'Docs pending',
    question:'Request the missing Canadian approval documents and confirm when the warranty begins before committing.' }
];
const dollars = amount => '$' + amount.toLocaleString('en-CA');
const total = offer => offer.unit + offer.freight;
const arrival = offer => offer.ship + offer.transit;
const timing = offer => {
  const weeks = arrival(offer) - deadline;
  if (!weeks) return 'On time';
  return Math.abs(weeks) + (Math.abs(weeks)===1?' week ':' weeks ') + (weeks<0?'early':'late');
};
const delta = Math.abs(total(offers[0]) - total(offers[1]));
const steps = [
  ['Specs','Send your requirements','Share your spec sheet or equipment details, project location and required delivery date.'],
  ['Sourcing','We check suppliers','We ask suppliers when each unit can ship, how long transit takes and what freight will cost.'],
  ['Compare','Compare the offers','Compare delivered prices, arrival dates, warranties and certification documents.'],
  ['Review','Review your choice','Resolve any gaps with the supplier. Your engineer or electrical contractor confirms the final selection.']
];

function Chevron({back=false}) {
  return <svg width="17" height="17" viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8">
    <path d={back?'M16 10H3m6 6-6-6 6-6':'M4 10h13m-6-6 6 6-6 6'}/>
  </svg>;
}

function TransformerDrawing() {
  // Oblique drawing in three local coordinate systems for the doors, tank and lid.
  return <svg className="xfmr" viewBox="0 0 310 265" fill="none" stroke="#8ce2ff" strokeWidth="1.15" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
    <path d="M6 174 118 121 305 173 191 233Z" fill="#103956"/>
    <path d="M6 174v13l185 60 114-61v-13M191 233v14"/>
    <path d="M24 181v9m146 38v11m77-33v10" opacity=".6"/>
    <g transform="matrix(1 .315 0 1 26 73)" fill="#0b314f">
      <rect width="162" height="104"/>
      <path d="M0 5h162M0 99h162M80 5v94m3-94v94M5 6v92m152 0V6M2 103h158"/>
      {[19,76].map(y=><g key={y}><rect x="2" y={y} width="6" height="11"/><rect x="154" y={y} width="6" height="11"/></g>)}
      <rect x="85" y="47" width="6" height="16" rx="1.5"/>
      <path d="M88 50v7M109 22l-10 17h20zM110 27l-4 5h5l-3 4" stroke="#64d5ff" fill="#0c436a"/>
      <rect x="12" y="86" width="18" height="7" strokeWidth=".75"/>
      <path d="M15 88h11m-11 2h8M139 87h12" strokeWidth=".7"/>
    </g>
    <g transform="matrix(1 -.525 0 1 188 124)">
      <rect width="91" height="104" fill="#08243c"/>
      <path d="M0 6h91M0 99h91M5 5v94m81 0V5"/>
      {[0,1,2,3,4,5,6,7,8,9,10].map(n=>
        <path key={n} transform={'translate('+(79-6.25*n)+' 0)'} d="M0 16 13 28 16 35V98L13 102 0 87Z" fill="#0d3c5d" strokeWidth="1"/>)}
    </g>
    <path d="M23 72 114 25 282 76 188 126Z" fill="#164b6d"/>
    <path d="M23 72v5l165 54 94-50v-5m-94 50v5M34 72l81-42 153 47-80 43Z"/>
    <path d="m55 69 20-10 115 36-19 10Z" opacity=".56"/>
    <path d="M60 56v-7q3-7 7-2v6M222 106v-7q3-7 7-2v6" fill="#103956"/>
    <g stroke="#55b6db" opacity=".68" strokeWidth=".9">
      <path d="M12 72v105M8 72h9M8 177h9M26 201l161 52M26 196v10m161 42v10"/>
      <path d="m198 248 96-51m0-5v10m-96 41v10"/>
    </g>
  </svg>;
}

function Spec() {
  const rows = [['Quantity','1 unit'],['Rating','1,500 kVA'],['Supply','3-phase, 60 Hz'],
    ['Primary','25 kV'],['Secondary','600Y/347 V']];
  return <>
    <h3>Pad-mounted transformer</h3>
    <div className="sample-spec">
      <div className="drawing"><TransformerDrawing/></div>
      <dl>{rows.map(([key,value])=><div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>
    </div>
    <p className="sample-caption"><strong>Winnipeg, MB</strong>Needed on site by week {deadline}</p>
  </>;
}

function Supply() {
  return <>
    <h3>When will it reach the site?</h3>
    <div className="sample-routes">
      <div className="sample-map" aria-hidden="true">
        <img src="/assets/canada.svg" width="500" height="410" loading="lazy" alt=""/>
        <span className="destination"><i/> Winnipeg</span>
      </div>
      <div className="arrival-cards">{offers.map(o=>
        <div key={o.id}><b>{o.id}</b><div><strong>{o.condition}</strong>
        <p>Ships week {o.ship} + {o.transit} {o.transit===1?'week':'weeks'} in transit</p>
        <em>On site in week {arrival(o)}</em></div></div>)}
      </div>
    </div>
    <p className="sample-caption"><strong>Winnipeg, MB</strong>Needed on site by week {deadline}</p>
  </>;
}

function Comparison() {
  const rows=[
    ['Equipment',o=>dollars(o.unit)],['Freight',o=>dollars(o.freight)],
    ['Delivered',o=>dollars(total(o))],
    ['On site',o=><>Week {arrival(o)} <span className={arrival(o)>deadline?'late':'on-time'}>{timing(o)}</span></>],
    ['Warranty',o=>o.warranty+' months'],['Certification',o=>o.documents]
  ];
  return <>
    <h3>Two offers, one deadline</h3>
    <p className="compare-note">Fictional prices in CAD before tax. Target arrival by week {deadline}.</p>
    <table className="offer-grid" aria-label="Sample transformer offers for Winnipeg">
      <thead><tr><th scope="col">Offer</th>{offers.map(o=><th scope="col" key={o.id}>{o.id} · {o.condition}</th>)}</tr></thead>
      <tbody>{rows.map(([label,value])=><tr key={label}>
        <th scope="row">{label}</th>{offers.map(o=><td key={o.id}>{value(o)}</td>)}
      </tr>)}</tbody>
      <tfoot><tr><td/>{offers.map(o=><td key={o.id}><button type="button" data-review={o.id}>Review {o.id}<Chevron/></button></td>)}</tr></tfoot>
    </table>
  </>;
}

function Review() {
  return <>
    <div className="choice" role="group" aria-label="Review a sample offer">
      {offers.map(o=><button key={o.id} type="button" data-choice={o.id} aria-pressed={o.id==='B'}>Offer {o.id}</button>)}
    </div>
    <div aria-live="polite" aria-atomic="true">
      {offers.map((o,i)=>{
        const cheaper = total(o) < total(offers[1-i]);
        return <div key={o.id} data-summary={o.id} hidden={o.id!=='B'}>
          <h3>{o.condition} · {dollars(total(o))} delivered</h3>
          <div className="timing">
            <strong className={arrival(o)>deadline?'late':'on-time'}>{timing(o)}</strong>
            <span>{dollars(delta)} {cheaper?'less':'more'} than offer {offers[1-i].id}</span>
          </div>
          <p className="review-note">Estimated arrival in week {arrival(o)}. The project needs the unit by week {deadline}.</p>
          <p className="review-note"><strong>Before ordering</strong>{o.question}</p>
        </div>;
      })}
    </div>
  </>;
}

const panels = [Spec, Supply, Comparison, Review];

export function SourcingDemo() {
  return <section id="process" className="band mist" aria-labelledby="process-title">
    <div className="wrap">
      <div className="demo">
        <div className="demo-heading">
          <h2 id="process-title">How it works</h2>
          <p>A Winnipeg project needs a transformer in {deadline} weeks. Compare two sample offers.</p>
        </div>
        <div className="demo-tabs" role="tablist" aria-label="Sourcing steps" aria-orientation="vertical">
          {steps.map(([short,title,copy],i)=>
            <button type="button" key={short} role="tab" id={'stage-'+i} aria-controls={'sample-'+i}
              aria-selected={i===0} tabIndex={i===0?0:-1}>
              <span className="stage-num" aria-hidden="true">0{i+1}</span>
              <span className="long-name"><strong>{title}</strong><span>{copy}</span></span>
              <span className="short-name">{short}</span>
            </button>)}
        </div>
        <div className="demo-screen">
          {panels.map((Panel,i)=><div key={i} id={'sample-'+i} role="tabpanel" tabIndex="0"
            aria-labelledby={'stage-'+i} hidden={i!==0}>
            <div className="step-copy"><h3>{steps[i][1]}</h3><p>{steps[i][2]}</p></div>
            <div className="demo-panel">
              <div className="demo-head"><span>Illustrative example</span><span>0{i+1} / 04</span></div>
              <div className="demo-body"><Panel/></div>
              <div className="demo-controls">
                {i>0 && <button type="button" className="back-step" data-go={i-1}><Chevron back/>Back</button>}
                {i<2 && <button type="button" className="next-step" data-go={i+1}>{i===0?'See supplier options':'Compare offers'}<Chevron/></button>}
                {i===2 && <span>Choose an offer above to continue.</span>}
                {i===3 && <a className="next-step" href="/#quote">Request a quote<Chevron/></a>}
              </div>
            </div>
          </div>)}
        </div>
      </div>
      <noscript><ol>{steps.map(([,title,copy],i)=><li key={title}><h3>{i+1}. {title}</h3><p>{copy}</p></li>)}</ol></noscript>
      <details className="checks"><summary>What does Fluxera check?<span aria-hidden="true">+</span></summary>
        <p>We check equipment ratings, delivery to site and warranty terms against your specifications. For transformers, we also check phase, primary and secondary voltages and 60 Hz operation.</p>
        <p>We ask suppliers for Canadian certification or approval documents, including any marks your project calls for, such as CSA, cUL or cETL.</p>
        <p>Your engineer or electrical contractor confirms the final equipment selection.</p>
      </details>
    </div>
  </section>;
}
