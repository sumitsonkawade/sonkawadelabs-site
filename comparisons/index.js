const products = require('./products.json');
const base = 'https://phonemunshi.com';
const play = 'https://play.google.com/store/apps/details?id=com.sonkawadelabs.munshi';
const paths = new Map(products.map(product => {
  const slug = product.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');
  return ['/compare/' + slug + '-vs-phone-munshi/', product];
}));
if (paths.size !== products.length) throw Error('Duplicate comparison URL');
const groups = {
  'Business receptionists': 'Have a customer call after closing time and ask about an appointment. Check whether the receptionist can reserve a slot, transfer the call or leave a usable enquiry.',
  'Sales and outbound calling': 'Give the sales team a short list of consenting leads. Check who controls callbacks, how dispositions reach the CRM and what happens when a customer calls back.',
  'Voice-agent platforms': 'Ask who connects the Indian phone number, configures the conversation and maintains it after launch. Test a caller switching between Hindi and English midway through a question.',
  'Mobile call assistants': 'Decline a call on the handset and carrier you use. Check what the caller hears and whether the summary gives you enough context to return the call.',
  'Zoho phone systems': 'Try two tasks separately. Have a team member call a contact from Zoho CRM, then have a customer phone in and ask about an invoice. Verify which product, permissions and subscription each task needs.'
};
// Both phrases finish "Choose … if you want to …", so they are written in the second person.
const ownerFit = {
  'Business receptionists': 'answer questions from your business details and keep customer enquiries on Android for a personal follow-up',
  'Sales and outbound calling': 'answer incoming customer questions and keep track of the enquiries you want to call back yourself',
  'Voice-agent platforms': 'manage business calls from an Android app and choose which Zoho details a matched caller can hear',
  'Mobile call assistants': 'give callers answers about your business and keep their enquiries on Android for follow-up',
  'Zoho phone systems': 'let matched callers hear selected Zoho information during a call and control which fields the assistant can share'
};
const ownerExample = {
  'Business receptionists': 'When a customer rings while you’re with someone else, Phone Munshi can answer questions about your business and leave the enquiry on your Android phone for follow-up.',
  'Sales and outbound calling': 'When a prospect calls you back during a busy afternoon, Phone Munshi can answer from your business details and keep the enquiry for you to follow up.',
  'Voice-agent platforms': 'For an owner handling calls between jobs, Phone Munshi puts the everyday work on Android. A matched caller can hear the Zoho details you’ve approved, and you can pick up the follow-up later.',
  'Mobile call assistants': 'On a business number, a missed call might be a customer asking when you open. Phone Munshi can answer from your business details and keep the enquiry on your Android phone.',
  'Zoho phone systems': 'When a customer phones about an invoice, Phone Munshi can read the Zoho fields you’ve enabled for a matching number. You decide what the caller can hear.'
};
const ruleExamples = {
  'Business receptionists': 'If someone wants an appointment, ask which day works for them.',
  'Sales and outbound calling': 'If someone calls back about a quotation, ask which product they need.',
  'Voice-agent platforms': 'If a customer asks for a repair, ask for the appliance model.',
  'Mobile call assistants': 'If someone calls about an order, ask for their order number.',
  'Zoho phone systems': 'If someone queries a bill, ask which invoice they mean.'
};
const trials = {
  'Equal AI': 'Decline a supplier’s call, then a customer’s call about an invoice. Compare how quickly you can identify the supplier and whether the customer can get an answer during the call.',
  'Mirai Minds Voice Infra': 'Build a short invoice-enquiry flow on an Indian number. Compare the work to connect a records system, limit which fields can be spoken and hand the conversation to the owner.',
  'Gnani.ai': 'Ask for a pilot using one of your onboarding or collections scripts. Measure how often the agent completes it in your customers’ language and how exceptions reach a human team.',
  'VaaniAI': 'Try the same clinic booking on its receptionist and on Phone Munshi. Check whether a slot is written to the calendar or whether the owner receives an enquiry to confirm.',
  'Bolna': 'Connect a test number with your chosen carrier. Include carrier charges, agent minutes and the time to build a Zoho lookup when estimating the first month.',
  'hiRobin': 'Screen a personal call and a business enquiry on the same handset. Check whether you just need to know who called or also want the customer to hear a business-specific answer.'
};
// The same tokens and typeface (Anek, as in the Android app) as phonemunshi.com. The
// main stylesheet is not linked: it styles bare nav, h1 and footer for the homepage layout.
const css = `:root{--paper:#faf8f4;--card:#fff;--ink:#1d1b2f;--muted:#5d5c6e;--line:#e8e3d9;--primary:#5145cd;--primary-ink:#3f35a8;--tint:#efedfb;--font:'Anek Latin',system-ui,'Segoe UI','Nirmala UI',sans-serif}
body{margin:0;background:var(--paper);color:var(--ink);font:400 1.06rem/1.65 var(--font);-webkit-font-smoothing:antialiased}
main{max-width:62rem;margin:auto;padding:2rem clamp(1rem,5vw,4rem) 4rem}
a{color:var(--primary-ink);text-underline-offset:.2em;text-decoration-thickness:1px}
a:focus-visible{outline:2px solid var(--primary);outline-offset:3px;border-radius:4px}
nav{font-size:.94rem;padding-bottom:1.5rem}
h1,h2{font-weight:650;line-height:1.08;letter-spacing:-.02em;text-wrap:balance}
h1{font-size:clamp(2.4rem,5.4vw,4.2rem);max-width:18ch;margin:.3em 0 .4em}
h2{font-size:clamp(1.6rem,3vw,2.2rem);margin:0 0 .8rem}
.lede{color:var(--muted);max-width:60ch;font-size:1.12rem}
section{border-top:1px solid var(--line);margin-top:2.5rem;padding-top:2rem}
section>p{max-width:68ch}
.comparison{border:0;padding:0}
table{width:100%;table-layout:fixed;border-collapse:separate;border-spacing:0;margin:1.5rem 0 0;background:var(--card);border:1px solid var(--line);border-radius:18px;overflow:hidden;font-size:1rem;line-height:1.5}
th,td{text-align:left;vertical-align:top;padding:1rem;border-top:1px solid var(--line);overflow-wrap:anywhere}
thead th{border-top:0;background:var(--tint);font-weight:650;font-size:1.05rem}
thead th:first-child{width:22%;color:var(--muted);font-weight:500;font-size:.94rem}
tbody th{font-weight:600}
td small{display:block;color:var(--muted);font-size:.92rem;margin-top:.35rem}
.figure strong{display:block;font-size:clamp(1.3rem,2.6vw,1.75rem);font-weight:650;line-height:1.2;letter-spacing:-.01em}
sup a{text-decoration:none;padding-left:.1em}
q{font-style:italic}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.choose p{margin:.2rem 0 1rem}
.choose strong{font-weight:650}
.try{display:flex;flex-wrap:wrap;align-items:center;gap:1rem 1.5rem;background:var(--tint);border-radius:18px;padding:1.25rem 1.5rem;margin-top:1.5rem}
.try p{margin:0;flex:1 1 22rem}
.play-badge{display:inline-block;border-radius:8px}
.play-badge img{display:block;max-width:100%;height:auto}
ul{columns:2 18rem;padding-left:1.2rem}
li{break-inside:avoid;margin-bottom:.45em}
footer{margin-top:3rem;border-top:1px solid var(--line);padding-top:1rem;color:var(--muted);font-size:.9rem}
footer p{max-width:72ch;margin:.5rem 0}
@media(max-width:620px){main{padding:1rem 1rem 3rem}table{font-size:.94rem}thead,tbody{display:block}tr{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr)}thead th:first-child{position:absolute;clip-path:inset(50%);width:1px;height:1px;padding:0;overflow:hidden}tbody th{grid-column:1/-1;background:var(--paper)}th,td{padding:.75rem}tbody td{border-top:0}tbody td+td{border-left:1px solid var(--line)}}`;
function esc(value) {
  return value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
}
const cap = text => text.charAt(0).toUpperCase() + text.slice(1);
function row(label, ours, theirs, cls = '') {
  return `<tr${cls ? ' class="'+cls+'"' : ''}><th scope="row">${label}</th><td>${ours}</td><td>${theirs}</td></tr>`;
}
function render(path) {
  const item = paths.get(path);
  const hub = path === '/compare/';
  if (!item && !hub) return;
  const title = hub ? 'Compare voice agents and AI call assistants in India' : item.name + ' vs Phone Munshi';
  const description = hub
    ? 'Explore India-focused comparisons for business reception, mobile call screening, outbound campaigns and Zoho telephony.'
    : item.name + ' vs Phone Munshi: India calling rates, other charges, call languages and which one suits your calls.';
  const badgePath = (hub ? '../' : '../../') + 'assets/phone-munshi/google-play-badge.svg';
  const playBadge = `<a class="play-badge" href="${play}" aria-label="Get Phone Munshi on Google Play"><img src="${badgePath}" width="160" alt=""></a>`;
  const billing = item?.billing;
  const price = item?.priceExample;
  const rate = item?.minuteRate;
  const comparison = hub ? '' : `<section class="comparison"><table>
    <caption class="sr">${esc(item.name)} and Phone Munshi compared</caption>
    <thead><tr><th scope="col">Question</th><th scope="col">Phone Munshi</th><th scope="col">${esc(item.name)}</th></tr></thead>
    <tbody>
      ${row('AI calling rate',
        '<strong>₹3.50/minute<sup><a href="#infrastructure-cost" aria-label="About the Infrastructure Cost">*</a></sup></strong><small>Includes GST, AI, telephony and carrier charges. Billed in 30-second blocks, plus ₹699/month Infrastructure Cost.</small>',
        '<strong>'+esc(rate?.rate || 'Not published')+'</strong><small>'+esc(rate?.detail || 'Ask the provider for its India per-minute rate and any minimum commitment.')+'</small>', 'figure')}
      ${row('Choose it if you want to',
        esc(cap(ownerFit[item.group])) + '.',
        esc(cap(item.chooseWhen)) + '.')}
      ${row('On a call',
        'Answers from your business details. For a caller matched by phone number, it can read the Zoho fields you allow. You can follow a live transcript in the app and tap Take the call to join the caller mid-conversation.',
        esc(item.focus))}
      ${row('Call languages',
        'English, Hindi, Marathi, Bengali, Gujarati, Tamil, Telugu and Kannada. You choose the greeting language and which languages Munshi may reply in.',
        esc(item.callLanguages || 'Not listed on the provider’s site.'))}
      ${row('Try this first',
        'Set a call rule in your own words: <q>'+esc(ruleExamples[item.group])+'</q> You can also pick a rule for an outgoing callback.',
        esc(item.trial || trials[item.name] || groups[item.group]))}
      ${row('Other charges',
        'Top-ups are ₹350 for 100 minutes. Each extra call at a time costs ₹419/month. Your own mobile operator’s call-forwarding charges may apply.',
        esc(billing?.note || 'Setup fees, number rental and minimum commitments are not listed on the provider’s site.'))}
      ${price?.upper ? row('Plans', 'Basic includes 120 minutes for ₹1,119/month. Pro includes 400 for ₹2,099/month. Prices include GST.', esc(price.upper)) : ''}
    </tbody></table></section>`;
  // Both sides get one plain "choose it if" line; the reader decides. The only call to
  // action on the page comes after that, worded as a next step rather than a pitch.
  const choose = hub ? '' : `<section class="choose"><h2>Which one fits your calls</h2>
    <p><strong>Choose ${esc(item.name)}</strong> if you want to ${esc(item.chooseWhen)}.</p>
    <p><strong>Choose Phone Munshi</strong> if you want to ${esc(ownerFit[item.group])}.</p>
    <p>${esc(ownerExample[item.group])} You can give Munshi a rule in your own words, such as <q>${esc(ruleExamples[item.group])}</q> When you return the call, you know where to start.</p>
    <div class="try"><p>Phone Munshi is an Android app. Install it and add your business details to hear how it answers before you decide.</p>${playBadge}</div></section>`;
  const sourceLinks = new Map();
  if (item) {
    sourceLinks.set(item.source, item.name + ' product details');
    if (billing) sourceLinks.set(billing.url, item.name + ' billing details');
    if (rate?.url && !sourceLinks.has(rate.url)) sourceLinks.set(rate.url, item.name + ' minute rates');
    if (price?.url && !sourceLinks.has(price.url)) sourceLinks.set(price.url, item.name + ' plan prices');
  }
  const sources = hub ? '' : '<section id="provider-sources"><h2>Sources</h2><ul>'+[...sourceLinks].map(([url,label])=>'<li><a href="'+esc(url)+'">'+esc(label)+'</a></li>').join('')+'<li><a href="/#pricing">Phone Munshi plans</a></li><li><a href="/#zoho">Phone Munshi’s Zoho controls</a></li></ul></section>';
  const article = hub
    ? '<p class="lede">'+description+' Each comparison explains the alternative’s focus and gives you a call to try before choosing.</p>'+Object.keys(groups).map(group =>
      '<section><h2>'+group+'</h2><ul>'+[...paths].filter(([,p])=>p.group===group).sort((a,b)=>a[1].name.localeCompare(b[1].name)).map(([url,p])=>'<li><a href="'+url+'">'+esc(p.name)+' vs Phone Munshi</a></li>').join('')+'</ul></section>').join('')
      +'<section><h2>Phone Munshi call rules</h2><p>Decide what Munshi should ask or say when a caller raises a particular topic. Set rules for incoming calls, then pick an outgoing rule when you call someone back.</p><div class="try"><p>Phone Munshi is an Android app for owners who answer their own business calls.</p>'+playBadge+'</div></section>'
    : '<p class="lede">'+esc(item.name)+': '+esc(item.focus.charAt(0).toLowerCase()+item.focus.slice(1))+' Phone Munshi answers your business calls from an Android app. Here is how they compare for an Indian business.</p>'+comparison;
  const footer = '<footer>'
    + (hub ? '' : '<p id="infrastructure-cost">* Infrastructure Cost is ₹699/month. It covers your Phone Munshi number and one call at a time; each extra line is ₹419/month and shares your plan’s minutes. The ₹3.50 rate includes AI, telephony and carrier charges, and the rate and both fees include GST. Subscriptions and minute top-ups are available in the Android app.</p>')
    + '<p>Sonkawade Labs, the maker of Phone Munshi, prepared this comparison from publicly available product information, documentation and pricing reviewed on 6 December 2026. Features, availability and commercial terms may change. Confirm the details for your plan with the provider before purchasing.</p></footer>';
  return '<!doctype html><html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(title)+' | Phone Munshi</title><meta name="description" content="'+esc(description)+'"><link rel="canonical" href="'+base+path+'"><link rel="icon" type="image/svg+xml" href="/assets/phone-munshi/logo.svg?v=2"><link rel="apple-touch-icon" href="/assets/phone-munshi/app-icon.png?v=2"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anek+Latin:wdth,wght@75..125,300..800&display=swap"><style>'+css+'</style></head><body><main><nav><a href="/">Phone Munshi</a>'+(hub?'':' / <a href="/compare/">All comparisons</a>')+'</nav><h1>'+esc(title)+'</h1>'+article+choose+sources+footer+'</main></body></html>';
}
module.exports = { render, urls: ['/compare/', ...paths.keys()] };
