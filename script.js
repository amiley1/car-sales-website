// ==========================================================================
// SITE LOGIC (Alpine.js components)
// The enquiry form is emailed to the owner through Web3Forms
// (web3forms.com). The access key is meant to be public.
// ==========================================================================

const FORM_ENDPOINT = 'https://api.web3forms.com/submit';
const FORM_ACCESS_KEY = '521b59be-4cef-4ca7-bdf8-00a265a74744';

// Emails a form's fields to the owner. Resolves to true only if it was accepted.
async function sendForm(form, subject) {
  const data = new FormData(form);
  data.append('access_key', FORM_ACCESS_KEY);
  data.append('subject', subject);
  data.append('from_name', 'alexmileyjdm.com');
  const res = await fetch(FORM_ENDPOINT, {
    method: 'POST',
    body: data,
    headers: { Accept: 'application/json' },
    // Give up rather than spin forever if the form service is down.
    signal: AbortSignal.timeout ? AbortSignal.timeout(20000) : undefined,
  });
  const reply = await res.json().catch(() => ({}));
  return res.ok && String(reply.success) === 'true';
}

// Keep the address bar clean. GitHub Pages serves /stock from stock.html, so links
// leave the extension off; old .html and #top addresses are tidied on arrival.
// (Only the live site drops .html: a local preview server needs the extension.)
if (location.protocol.startsWith('http')) {
  let path = location.pathname.replace(/index\.html$/, '');
  if (location.hostname.endsWith('alexmileyjdm.com')) path = path.replace(/\.html$/, '');
  const hash = location.hash === '#top' ? '' : location.hash;
  if (path !== location.pathname || hash !== location.hash) history.replaceState(null, '', path + location.search + hash);
}

// Compliance map path data below traces Australia's real state borders
// (public-domain geography), plotted on a 0 0 500 480 viewBox.
const COMPLIANCE_STATES = [
  { code: 'WA', name: 'Western Australia', labelX: 119, labelY: 233,
    path: 'm 166.2,72.77 c -2.1,0.12 -0.6,3.24 -2.8,3.41 -1.2,0.62 -2.8,1.6 -3.8,0.41 -1.3,0.81 -2.2,3.21 -2.9,0.46 -0.1,-0.96 -1.5,-1.41 -0.9,0 1.8,2.73 -0.2,6.65 -3.2,7.15 -0.4,-0.4 0,-1.9 -1.3,-1.2 -1.6,0.6 -3.6,0.9 -5,1.7 0.1,2 1.2,4.1 1,6 -1.3,0.4 -3.3,-1.6 -4.1,-0.3 -0.8,1.7 0.4,3.7 0.1,5.2 -1.7,-1.1 -4.6,-0.8 -5,1.3 0.7,2 1.3,4.1 -0.5,5.7 -1.2,1.3 -2.6,4.5 0.1,5 0.9,0.9 -0.1,3.1 -1.5,2.2 -3,0.3 -4.1,-2.7 -6.3,-3.7 -2.2,-0.4 -5.2,-1 -4.2,2.3 -0.7,2.5 1,4.2 2.4,5.9 0.6,1 1.9,3.9 -0.4,3.5 -1.8,1.1 -0.6,4.6 -1.7,5.9 -3.4,-3.9 -5.6,-9 -8.7,-12.8 -1,3.1 -3.2,6.3 -6.5,7.4 -0.8,2 -2,4.5 -1.4,6.6 0.6,2.2 2.5,4.6 2.4,6.8 -2,2.5 -3.8,5.3 -6.4,7.1 -1.6,3.8 -2,8.4 -5.6,11.3 -1.79,2 -3.27,4.4 -6.14,4.8 -5.48,1.9 -10.65,5 -16.39,5.9 -2.61,-0.7 -4.83,-0.5 -6.18,2.1 -2.73,3.8 -8.08,3.2 -11.56,6 -2.65,1.4 -4.96,4.2 -8.26,3.2 -2.95,0.3 -6.51,-1.3 -8.61,1.4 -4.31,3.3 -8.46,6.8 -10.98,11.6 -1.75,2.8 -5.58,2.8 -7.83,5.1 -4.52,2.2 -4.8,7.7 -7.53,11.4 -1.97,0.4 -1.57,-2.9 -1.75,-4.2 -0.28,-1.3 0.45,-3.4 -0.38,-4.4 -2.41,2.5 -2.69,6.4 -3.15,9.7 -0.35,2.8 2.5,4.8 2.33,7.7 1.48,4 -1.63,7.3 -2.81,11 -0.37,4 1.27,8.2 3.92,11.4 2.84,4.6 6.88,8.5 9.25,13.3 0.59,2.4 0.55,5.4 -0.95,7.3 -2.25,0.4 -1.58,-3.1 -3.07,-3.4 -1.35,1.4 1.12,3.7 1.55,5.1 -1.45,1.7 -4.91,1.7 -5.28,-0.9 -0.32,-0.8 -1.88,-2.9 -2.81,-2.3 2.25,4.7 7.19,7 10.54,10.7 3.43,5 3.98,11.3 8.03,15.9 2.49,4 6.06,7.3 7.88,11.6 1.98,6 2.48,12.5 6.35,17.7 2.87,5 6.25,9.9 8.78,15 0.3,5.5 1.08,11 2.08,16.3 -0.3,2.4 -1.3,4.5 -1.91,6.7 -2.48,0 -4.82,0 -3.33,3 0.82,1.6 0,5.2 2.07,5.4 5.91,-0.2 9,6.9 14.96,6.4 1.08,0.4 1.69,1.7 3.08,1 2.96,-0.1 6.09,-1.6 8.96,-0.7 1.3,1.4 4.04,0.5 3.83,-1.5 1.56,-0.5 3.65,-0.1 4.6,-2 2.48,-2.9 4.66,-6.6 8.87,-7 2.84,-0.5 2.14,-4.3 4.54,-5.6 2.5,-3.3 7,-2.5 10.6,-3.5 4.9,-0.5 9.7,-2.2 14.6,-1.8 3,2 6.7,-0.3 10,-0.5 2.3,-0.8 5.3,-0.6 7.3,-1.9 1.7,-3.2 2.7,-6.6 4,-10 6.8,-3.3 13.3,-7.3 19.5,-11.7 5.9,-1.3 12.1,0.1 17.9,-2 5.3,-1 10.3,-3.5 14.4,-6.8 0.3,-13.9 -0.9,-27.7 -1.3,-41.6 -2.4,-59.9 -4.2,-119.7 -6.3,-179.6 -1.8,0.2 -4.8,-1.2 -5.5,1.3 -1.8,0.2 -4.1,1.2 -3.9,3.5 -0.1,1.4 -0.9,0.8 -0.7,-0.3 -0.6,-2.6 1.1,-6 -1.6,-7.5 -3.8,-3.82 -7.7,-8.13 -13.2,-9.23 -0.8,-0.2 -1.6,-0.42 -2.3,-0.38 z',
    summary: 'Roadworthy check not mandatory for a private used-car sale',
    body: 'Western Australia does not require a mandatory pre-sale inspection for most private used-car sales, though a licensed dealer must still disclose known defects. If you’re registering an interstate or previously written-off vehicle, WA may require an inspection before plates are issued.' },
  { code: 'NT', name: 'Northern Territory', labelX: 254, labelY: 150,
    path: 'm 293.5,35.25 c -0.1,-0.1 -0.5,0.45 -0.9,0.87 -0.9,0.68 -1.3,1.89 -1.1,2.97 0.8,-0.8 1.6,-1.84 2,-2.93 0.1,-0.63 0.1,-0.87 0,-0.91 z m -61.2,0.87 c -0.1,0.21 -0.2,0.4 -0.4,0.6 -0.2,0.76 -0.8,1.04 -1.5,1.03 0,0.43 1.4,1.11 2,1.63 0.2,0 1.2,1.11 1.1,0.59 -0.4,-1.28 -0.8,-2.6 -1.2,-3.85 z m 3,0.54 c -1.3,0.77 -0.8,2.78 -1.3,4 2.1,0.16 6.3,-0.9 6.4,2.4 -0.3,1.74 1.3,4.98 -1,5.56 -2.9,1.15 -5.6,3.23 -8.8,2.29 -2.2,0.11 -4.9,-0.89 -6.9,0 -0.5,2.03 -3,-1.43 -4,0.34 -1.9,1.51 -0.6,3.92 -0.2,5.84 -1.5,-0.66 -2.9,-2.48 -4.5,-2.5 -1,2.35 -5,1.54 -4.9,4.66 0,1.04 -1.3,2.96 -0.4,3.69 1.8,-0.79 1.7,2.21 1.3,3.22 -0.9,2.14 -3.4,1.41 -5.2,1.15 -1.6,2.34 -2.1,5.81 -4.5,7.38 -1.6,0.37 -1.4,2.43 -1.9,3.59 1.5,2.16 3.9,3.88 4.8,6.28 -1.8,1.08 -0.8,3.28 -1,5 -1.4,0.72 -2.8,-1.54 -4,-2.18 -1.4,-1.29 -3.1,-2.92 -5.2,-2.16 1.4,48.18 3.3,96.38 4.5,144.58 1,1.2 4.3,0.1 6.1,0.4 29,-0.6 58.1,-1.4 87.2,-0.6 4.4,0 9.1,0.4 13.5,0 1.1,-41.6 2.2,-83.3 3,-124.9 -3.8,-2.7 -7.4,-6.36 -12.3,-6.36 -1.9,-0.52 -3.7,-0.28 -5.4,0.6 -1.5,-1.6 -1,-4.41 -1.6,-6.41 -0.3,-2 -3.1,-2.4 -4.6,-3.44 -2.1,-0.48 -5.1,-1.28 -5.1,-4 0.8,-5.52 4,-10.41 5.6,-15.59 -0.6,-0.1 -2.4,0.89 -1.8,-0.53 0.6,-1.68 0.5,-5.07 1.5,-5.69 1.8,1.63 2.7,2.26 2.1,-0.5 -0.1,-0.98 1.6,-2 1.5,-0.47 1.9,1.4 4.4,-0.96 3.7,-2.97 -1.4,-1.12 -0.2,-2.03 1,-2.46 1.6,-1.62 3,-4.05 3,-6.35 -1.3,-0.79 -3.4,2.11 -4.2,0 -0.7,-1.16 -0.6,-3.14 -1.6,-3.91 -2.6,1.43 -1,5.62 -3.5,7.19 -0.9,0.33 -2.4,0.76 -2,-0.87 -0.3,-0.93 0.7,-4.01 -1.2,-3.28 -1.7,-0.1 -0.7,-2.09 -0.6,-2.91 -3.3,0 -6.3,1.67 -8.6,3.94 -2.4,-1.06 -4.4,-3.44 -7,-3.69 -4,0.68 -8.5,0.42 -11.7,-2.38 -0.3,-1.95 -2,0.91 -3.2,0.1 -3.4,-0.44 -6.5,-2.07 -8.5,-4.88 -0.9,-1.9 -1.6,2.32 -2.9,0.78 -1.8,-1.22 -3.4,-3.45 -5.6,-3.96 z m -12.4,0.22 c -1.4,0.7 -2.2,2.29 -3.9,2.28 -1.2,0.1 -2.4,0.67 -3.5,0.46 -1.4,-0.6 -2.8,-1.64 -4.2,-2.15 0.6,1.51 1.3,3.11 2.2,4.47 1.6,1.03 3.3,2.06 5,3.09 1.8,-0.85 3.8,-1.2 5.4,-2.37 0.6,-0.67 1.4,-1.31 1.6,-2.07 -0.3,-0.94 -0.1,-2.23 -1.2,-2.68 -0.4,-0.35 -0.9,-0.82 -1.4,-1.03 z m -13.1,2.5 -0.9,0.59 c -1.1,0.31 -0.8,1.45 -0.9,2.37 0,0.71 -0.4,1.55 -0.1,2.19 1.7,0 3.5,-0.18 5.2,-0.44 -1.1,-1.61 -2.2,-3.21 -3.3,-4.71 z M 293,69.72 c -0.1,-0 -0.2,0 -0.3,0.34 -0.4,0.37 -0.7,1.39 -1.3,0.66 -0.6,-0.26 -0.3,1.56 -0.5,2.12 -0.1,1.3 -0.1,2.85 1.2,3.6 1.3,0.47 3,0.33 4.2,-0.38 0.5,-0.59 -0.2,-1.5 -0.2,-2.18 -0.3,-1.15 -0.4,-2.41 -0.8,-3.47 -0.6,0.12 -1.1,1.01 -1.7,0.84 -0.3,-0.2 -0.3,-1.42 -0.6,-1.53 z',
    summary: 'No mandatory roadworthy for a standard private sale',
    body: 'The Northern Territory generally doesn’t require a roadworthy inspection for a straightforward private used-car sale. Vehicles being re-registered after being unregistered for an extended period, or written-off/repaired vehicles, are assessed separately and usually need an inspection.' },
  { code: 'QLD', name: 'Queensland', labelX: 390, labelY: 200,
    path: 'm 373.1,32.44 c -2.3,0.96 -5.7,2.21 -5.4,5.28 -1,3.08 -3.9,5.23 -4.4,8.59 -0.3,1.81 -1.4,3.08 -3.2,3.38 -1.2,1.78 -1.4,4.31 -1.8,6.37 1.6,0.7 2.2,1.45 1.3,3.32 -0.3,3.92 -1.9,7.54 -3.2,11.18 -0.7,6.28 -0.5,12.68 1,18.88 -3.5,10.66 -6.4,21.76 -11.9,31.56 -3.1,1.2 -6.4,2 -9.6,2.9 -3.5,-2.6 -7.8,-4.2 -10.7,-7.5 -0.7,-3.1 -3.5,-5 -6.5,-5.8 -3.5,-1 -7.3,-1.8 -9.5,-5 -0.9,-0.1 0,3.2 -0.4,4.1 -1,40 -2,80.1 -2.8,120.1 11.8,0.7 23.7,0.8 35.5,1.7 -0.5,13.3 -1.5,26.5 -2,39.8 30.8,2.7 61.6,5.3 92.5,7.7 3,-0.8 5,-3.8 7.9,-4.4 3.6,0.5 7.8,-0.8 10.8,1.7 2.4,0.4 5,0.7 6.8,2.7 1.9,1.4 3.1,3.5 2.6,5.8 1.5,-2.1 3.8,-3 6.4,-2.6 2.4,0.7 0.7,-2.6 1.4,-3.9 1.5,-2.1 4.6,-2.3 6.8,-3.7 3,0.6 6.2,3.1 9.2,1.4 1.3,-0.4 3,-0.9 2,-2.6 -0.5,-4.2 -2.2,-8.4 -1.8,-12.7 0.4,-0.7 1.2,-0.7 0.9,-1.9 0,-4.5 -0.1,-9 0.6,-13.5 -2.6,-2.5 -1.2,-6.5 -2.3,-9.5 -3.4,-1.4 -2.4,-5.5 -4,-8.1 -2.3,-1.8 -4.2,-3.9 -4.9,-6.7 -0.9,-3.4 -5.3,-3.2 -6.8,-6 -1.7,-2.3 -4.5,-4.2 -3.9,-7.4 -0.4,-4.4 0,-9 -1.1,-13.2 -0.8,0.5 -0.3,3.2 -1.8,2.1 -2.1,-1.5 -4.2,-3.4 -5.3,-5.7 -1.8,0.6 0,4 -2.5,3.8 -2.6,1 -2.6,-2.6 -3.3,-4.2 -0.9,-3 0.5,-6.4 -0.6,-9.4 -2.9,-2.3 -2.1,-7.2 -4.9,-9.6 -1.1,-0.7 -3,-1.6 -2.1,-3.2 -0.4,-1.6 2.4,-0.8 1.6,-2.5 -1.3,-2.1 -3.4,-4.1 -5.8,-4.1 -2,-2.4 -4.3,-5.4 -7.8,-4.9 -1.9,-1.3 -1.2,-4.7 -3,-6.1 -4.8,0.2 -8.7,-2.9 -12.6,-5.2 -0.2,-1.8 0.6,-4.2 -0.7,-5.5 0.3,-1.9 -3.2,-2 -2.1,-4.2 0.5,-6.1 0.4,-12.6 -1.7,-18.4 -4.2,-2.1 -4.9,-7.4 -5.5,-11.6 -0.9,-4.7 -0.7,-9.44 -0.1,-14.08 -2.5,-3.84 -7.6,-5.66 -8.9,-10.34 -1.7,-2.04 -4.5,0.66 -6.3,1.38 -1.7,1.24 -3.1,-1.67 -4.4,-2.63 -1.5,-3.68 -1.5,-7.92 -2.5,-11.78 -1,-4.8 -1,-10.12 -4.4,-14.03 -0.9,-1.71 -0.4,-3.74 -0.6,-5.6 -1.5,0.4 -3.2,-0.32 -2.9,-2.18 -0.5,-4.63 -0.2,-9.47 -1.1,-14 l -0.1,0 -0.1,0 z m -43.5,73.16 c -1.2,0.8 -2.3,1.9 -3.4,2.7 0.4,0.5 0.6,2 1.5,1.3 1.7,-0.7 3.5,-1.4 5.1,-2.2 -0.9,-0.7 -2,-1.7 -3.2,-1.8 z m 159.5,124.9 c 0.2,2.1 -1.7,3.5 -2.7,5.1 0,1.8 -0.4,3.6 -0.3,5.2 1.3,-1.5 2.4,-3.2 3.6,-4.8 0.3,-1.6 0.7,-3.3 -0.2,-4.8 -0.1,-0.2 -0.2,-0.5 -0.4,-0.7 z',
    summary: 'Safety Certificate required before a registered vehicle changes hands',
    body: 'In Queensland, a registered vehicle generally needs a current Safety Certificate before it is sold (you don’t need one just to advertise it). An unregistered car can be sold without one, but will need to pass inspection before it can be registered.' },
  { code: 'SA', name: 'South Australia', labelX: 272, labelY: 275,
    path: 'm 265.3,229.8 c -3.6,0 -7.2,0.1 -10.8,0.1 -18.7,0.1 -37.3,0.5 -55.9,0.9 1.3,20.8 1.8,41.6 2.8,62.5 l 0.6,12.9 c 4.9,-2.7 10.8,-1.7 16.2,-2.4 6.1,0 13.2,-1.9 18.2,2.5 2,1.5 4.2,4 7,2.5 3.1,-0.3 5.6,3.1 8.6,2.9 0.1,-0.9 0.7,-1.5 1.5,-0.6 2.3,2.1 4.4,4.9 7.8,5.1 2.4,0.2 0.2,2.9 0.1,4.1 -1.1,1.8 1.8,2.7 2.9,3.9 1.5,0.6 3.6,0.6 4.4,2.4 1.3,2.4 1.1,5.4 3.5,7.1 2.1,2.9 3.4,6.7 3.1,10.3 -0.9,0.8 -2.1,-1.8 -3.1,-1.2 0.5,1.6 2.8,2.3 4,3.4 1.6,0.7 3.1,2.5 4.7,2.5 0.3,-1 0.3,-2.5 -1,-2.7 0.5,-3.6 4.8,-5.3 5.9,-8.7 2.2,-2.7 5.4,-4.8 8.8,-5.3 2.6,-3.2 4.8,-6.7 6.4,-10.4 0.5,-1.3 0.1,-3.8 0.9,-4.7 1.1,2.7 1.9,5.7 2.4,8.5 -1.7,0.6 -0.7,3.3 -1.5,4.6 -1.6,4.2 -5.3,7.8 -5.1,12.6 -0.3,2.4 0.1,5.9 -3.1,6.2 -1.2,0.2 -3.1,-0.3 -2.9,1.6 -0.5,0.9 -0.4,3.3 1.1,2.3 2.2,-1.3 5.1,-0.7 7.4,-1.6 1.2,-3.9 1.7,-8.5 4.6,-11.7 2.2,1.1 2.8,4.2 3.8,6.2 1.6,4.4 -1.9,8.4 -3.6,12.1 4.4,1.1 8.6,-1.5 12.7,-2 -0.7,2.1 -1.9,4.1 0.3,5.9 2.8,3.9 5.2,9 3.4,13.8 -0.4,4.1 2.2,7.9 4.5,11.1 1.3,1.5 3.2,3.7 5.3,3.7 2,-23.9 3.2,-47.9 4.8,-71.9 1.7,-28.7 3.7,-57.5 4.9,-86.3 -25.1,-1.6 -50.4,-2.2 -75.6,-2.2 z m 30.3,127.5 c -0.3,0.1 -0.7,0.2 -1,0.4 -1,0.3 -2,0.6 -2.9,1 -1.4,0.5 -2.9,0.9 -4.1,1.4 0.3,0.8 0.4,1.8 1,2.5 2.9,0.2 5.8,0.8 8.7,0.7 0.9,-0.2 1.5,-1 1.7,-1.8 1.5,-0.1 3.1,0.2 4.5,-0.1 -0.1,-1.1 -1.5,-1.3 -2.5,-1.5 -0.9,-0.2 -1.8,-0.4 -2.8,-0.6 0.1,-0.7 0,-1.6 -0.9,-1.6 -0.5,-0.2 -1.1,-0.4 -1.7,-0.4 z',
    summary: 'No general roadworthy required for a private sale',
    body: 'South Australia doesn’t require a standard roadworthy inspection for most private used-car sales, though the vehicle must still be safe and roadworthy in practice. Imported, re-registered or previously written-off vehicles usually need a separate inspection first.' },
  { code: 'NSW', name: 'New South Wales', labelX: 405, labelY: 320,
    path: 'm 339.5,272 c -1.6,21.7 -2.6,43.6 -4.2,65.3 2.7,0.8 5.2,3.1 8,2.9 2.7,-1.6 7.4,-0.7 8,2.9 0.8,1.8 1,4.2 2.3,5.6 1.6,-0.5 2.2,-3.4 3.9,-1.5 1.8,1.4 5.5,1.5 4.6,4.4 -0.2,2.2 0.5,4.2 2.5,5.3 4,3.1 7.2,7.1 10.4,10.9 1.6,1.4 2.9,-0.4 3.1,-1.8 1.9,-1.2 4.6,-1.2 6.6,-0.4 2.6,2.6 6.4,3.6 9.9,2.9 2.6,0.3 5,3.2 7.5,1.3 3.2,-1.7 8.8,-0.5 8.9,3.8 0.6,2.5 0.9,5.1 0,7.5 5.7,3.9 11.5,8 17.4,11.5 1.1,-2.6 0.6,-5.7 2.1,-8.2 2.2,-4.1 3,-8.8 4.4,-13.2 1.5,-2.8 3.3,-5.7 5.5,-8 0.7,0.3 1.6,0.8 1.8,-0.4 2.1,-5.1 4.2,-10.3 7.9,-14.5 1.1,-1.4 -0.6,-4.1 0.4,-4.9 3.1,0.2 3.9,-3.7 5.8,-5.5 1,-1.9 2.8,-3.1 4.9,-3.3 0.6,-0.5 0.1,-1.7 1.3,-2 2.2,-0.6 3,-2.6 3.7,-4.5 3.8,-4.7 7.9,-9.6 8.8,-15.7 0.7,-5.6 4.1,-10.1 5.8,-15.3 1.9,-5.5 4.8,-10.7 5.3,-16.6 0,-1.4 0.3,-3.4 -0.2,-4.7 -2.1,0.7 -4.2,2.3 -6.3,0.8 -2.4,-0.5 -4.8,-2.3 -7.1,-0.5 -1.4,1 -4.4,0.9 -4,3.4 0.9,3.2 -1.1,3.5 -3.8,3.1 -2.1,0 -3.4,1.8 -5,2.9 0.8,-4.7 -3.9,-8.5 -8.4,-8.2 -1.7,-0.7 -3,-2.3 -5.1,-2 -2.9,0.2 -6.5,-1.5 -8.7,1 -2.3,1.3 -4.2,4.2 -7.2,3.2 -30.2,-2.5 -60.5,-5.2 -90.8,-7.5 z m 85.6,90 c 0.6,0.6 2.9,1.6 0.9,2 -3.5,0.4 -2.6,5.1 -4.3,7 -2.5,-2 -2.9,-5.5 -1.4,-8.2 1.6,-1.1 3.2,-3.2 4.8,-0.8 z',
    summary: 'e-Safety Check ("Pink Slip") required before a used vehicle can be re-registered',
    body: 'In New South Wales, a vehicle more than 5 years old generally needs a current e-Safety Check (commonly still called a "Pink Slip") from an authorised inspection station before registration can be renewed or transferred.' },
  { code: 'ACT', name: 'Aust. Capital Territory', labelX: 459, labelY: 384,
    path: 'm 423.5,361.1 c -0.4,0.2 -0.9,0.5 -1.3,0.8 -0.8,0.6 -2,0.9 -2,2.1 -0.1,1.2 -0.7,2.6 -0.4,3.8 0.6,0.9 1.2,1.9 2,2.5 0.7,-1.9 1.2,-4 1.9,-5.9 0.9,-0.3 1.9,-0.6 2.8,-1 -1.2,-0.6 -2.1,-1.4 -3,-2.3 z m 25.1,13.8 c -3.5,0 -6.4,2.8 -6.4,6.4 l 0,5.5 c 0,3.5 2.9,6.4 6.4,6.4 l 20.8,0 c 3.5,0 6.4,-2.9 6.4,-6.4 l 0,-5.5 c 0,-3.6 -2.9,-6.4 -6.4,-6.4 l -20.8,0 z',
    summary: 'Inspection required when a vehicle changes hands',
    body: 'The ACT typically requires a roadworthiness inspection when a used vehicle is transferred between owners, arranged through an Access Canberra approved inspection station, before the transfer is finalised.' },
  { code: 'VIC', name: 'Victoria', labelX: 370, labelY: 380,
    path: 'm 335.4,338 c -1.4,17.6 -2.3,35.3 -3.7,52.9 2.5,1.1 5.3,1.9 6.8,4.4 1.9,-0.1 3.9,-1.2 5.8,-0.2 4.9,1.6 9,5 13.2,7.8 3.6,-0.7 6.9,-2.2 9.5,-4.8 1,-1.1 2.9,-1.1 3.9,-1.9 -1.6,-1.7 -2.5,-2.8 0.6,-3.3 1.6,-1.1 4.6,-1.4 5,1 0.1,1.9 -0.7,4.5 -3,4.2 2.2,1.8 4.6,-0.3 6.6,-1 0.8,2 0.7,4.7 2.1,6.3 2.9,0.3 4.1,3.9 6,5.7 0.9,1.6 1.9,-1.8 2.3,-2.6 -1,-0.2 -2.8,1.7 -2.7,-0.4 -0.8,-2.4 2.4,-1.8 3.8,-2.1 1.3,0 2.5,0.8 3.6,-0.5 4.6,-3.1 9,-6.6 14.5,-7.8 3.8,-1.1 8,0.1 12,-0.1 1.2,-0.4 3.4,0.8 4,-0.5 -0.2,-2 1.9,-1.2 2.9,-1.1 -5.3,-4.6 -11.6,-8 -17.3,-12 -1.7,-0.4 -0.8,-1.7 -0.3,-2.7 0.3,-2.7 -0.1,-5.9 -1.6,-8.3 -2.6,-2.5 -6.5,-1.1 -9.5,0.1 -2.4,-1 -5,-2.9 -7.7,-1.9 -3.1,0.1 -5.9,-1.3 -8.1,-3.3 -1.8,-0.1 -4.1,-0.4 -5.8,0.5 0,1.8 -1.5,2.8 -3.1,2.6 -3.8,-5.2 -8.2,-9.9 -13.4,-13.8 -0.5,-2 1.2,-5.3 -1.5,-6 -1.9,-0.7 -4.1,-3.5 -5.6,-0.6 -1.4,1.7 -2.5,-0.9 -2.8,-2.2 -0.9,-2.7 -1.7,-6.9 -5.6,-6.6 -2,-0.1 -3.7,2.1 -5.6,0.5 -1.8,-0.8 -3.5,-1.7 -5.3,-2.3 z',
    summary: 'Roadworthy Certificate (RWC) required before registering in your name',
    body: 'In Victoria, the seller generally must provide a current Roadworthy Certificate from a licensed vehicle tester before a used car can be registered in the buyer’s name.' },
  { code: 'TAS', name: 'Tasmania', labelX: 387, labelY: 450,
    path: 'm 403.4,420.4 c -0.2,0.2 -0.3,0.4 -0.5,0.6 -1.2,0.6 -0.1,1.7 0.1,2.6 0.4,1.2 0.7,2.6 1.3,3.6 0.7,-0.3 2,-0.2 1.6,-1.4 -0.1,-1 0.6,-2.2 -0.4,-3 l -2.1,-2.4 z m 2.5,8.1 c -0.3,0.2 -1.2,-0.2 -1.4,0.2 0.7,0.3 1.5,0.8 2.3,0.8 -0.1,-0.4 -0.5,-1 -0.9,-1 z m -36.1,0.9 c -0.6,2.2 -0.7,4.5 -1.1,6.7 1.3,3.6 2.1,7.3 3.8,10.7 0.7,1.4 1.7,2.8 2.4,4.2 -0.5,0.7 -0.9,1.5 -1.5,1.8 -0.5,-0.6 -0.7,-1.8 -1.3,-2.3 0.2,2.2 0.4,4.3 1,6.4 l 3.3,6.6 c 1.1,0.5 2.5,0.8 3.3,1.5 -0.5,0.6 -1.7,0.7 -1.9,1.6 0.4,1.1 1.9,0.8 2.9,1.1 1.4,0 2.5,0.8 3.7,1.6 0.7,0.1 1.4,-0.7 2.1,-1 1.1,-0.4 1,-1.9 1.6,-2.8 0.4,-0.9 0.6,-2.5 1.5,-1.1 0.3,0.2 0.8,1.3 1.1,0.5 l 3.3,-5.4 c 1.2,0.1 2.5,0.2 3.7,0.4 0.7,-2.1 1.1,-4.3 2,-6.3 0.9,-1.2 1.8,-2.7 2.8,-3.7 0.2,0.6 0,1.5 0.2,2 0.6,-3.4 1.2,-6.8 1.4,-10.2 0,-1.7 -0.1,-3.3 -0.1,-5 -0.8,-0.9 -1.7,-1.9 -2.5,-2.9 -0.3,0.6 -0.6,1.9 -1.5,1.2 -0.6,-0.2 -1.3,-0.9 -1.9,-0.7 -1,0.6 -1.6,2.1 -3,1.7 -1.6,0 -3.3,-0.4 -4.9,0.3 -1.2,0.3 -2.4,0.9 -3.6,1 -2,-0.6 -4.3,-0.6 -6.1,-1.8 -1.9,-1.6 -3.6,-3.6 -5.9,-4.6 -1,0.2 -2.2,0.8 -3,-0.2 -0.6,-0.4 -1.1,-1 -1.8,-1.3 z',
    summary: 'Inspection Report needed for older or re-registered vehicles',
    body: 'Tasmania generally doesn’t require a routine roadworthy check for a straightforward private used-car sale, but a Vehicle Inspection Report is required for vehicles being re-registered after a break in registration, or that are otherwise flagged for inspection.' },
];

function statCounter(target, opts = {}) {
  const suffix = opts.suffix || '';
  const decimals = opts.decimals || 0;
  return {
    display: (0).toFixed(decimals) + suffix,
    done: false,
    init() {
      const el = this.$el;
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !this.done) {
            this.done = true;
            this.run(target, suffix, decimals);
            io.disconnect();
          }
        });
      }, { threshold: 0.4 });
      io.observe(el);
    },
    run(target, suffix, decimals) {
      const duration = 1400;
      const start = performance.now();
      const step = (now) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = eased * target;
        this.display = (decimals ? val.toFixed(decimals) : Math.floor(val).toLocaleString()) + suffix;
        if (p < 1) requestAnimationFrame(step);
        else this.display = (decimals ? target.toFixed(decimals) : target.toLocaleString()) + suffix;
      };
      requestAnimationFrame(step);
    },
  };
}

function gallery() {
  return {
    index: 0,
    slides: [1, 2, 3, 4, 5, 6],
    next() { this.index = (this.index + 1) % this.slides.length; },
    prev() { this.index = (this.index - 1 + this.slides.length) % this.slides.length; },
    goTo(i) { this.index = i; },
  };
}

function complianceMap() {
  return {
    active: 'NSW',
    select(code) { this.active = code; },
    get current() {
      return COMPLIANCE_STATES.find((s) => s.code === this.active) || COMPLIANCE_STATES[0];
    },
    // SVG doesn't give <template> elements a document fragment, so Alpine's
    // x-for can't clone into it — build the map with the DOM API instead and
    // drive it off Alpine's reactivity manually.
    initMap(svg) {
      const ns = 'http://www.w3.org/2000/svg';
      const self = this;
      COMPLIANCE_STATES.forEach((st) => {
        const path = document.createElementNS(ns, 'path');
        path.setAttribute('d', st.path);
        path.style.cursor = 'pointer';
        path.style.strokeWidth = '1.6';
        path.style.transition = 'fill .15s, stroke .15s, filter .15s';
        path.addEventListener('click', () => self.select(st.code));
        svg.appendChild(path);

        const text = document.createElementNS(ns, 'text');
        text.setAttribute('x', st.labelX);
        text.setAttribute('y', st.labelY);
        text.textContent = st.code;
        text.style.cursor = 'pointer';
        text.style.pointerEvents = 'none';
        text.style.fontFamily = 'Inter, system-ui, sans-serif';
        text.style.fontSize = '20px';
        text.style.textAnchor = 'middle';
        text.style.textTransform = 'uppercase';
        svg.appendChild(text);

        Alpine.effect(() => {
          const isActive = st.code === self.active;
          path.style.fill = isActive ? 'var(--accent)' : 'var(--card)';
          path.style.stroke = isActive ? 'var(--accent)' : 'var(--border)';
          path.style.filter = isActive ? 'drop-shadow(0 0 10px rgba(59,130,246,.6))' : 'none';
          text.style.fill = isActive ? 'var(--accent-contrast)' : 'var(--text-dim)';
          text.style.fontWeight = isActive ? '700' : '500';
        });
      });
    },
  };
}

// Shared by the homepage's "6 most recent" preview and the full stock.html
// listing — pass { limit: 6 } for the homepage, {} for the full page.
function stockSection(opts = {}) {
  const limit = opts.limit || null;
  return {
    cars: [],
    loading: true,
    filter: 'All',
    sort: 'newest',
    async init() {
      try {
        const res = await fetch('stock.json');
        this.cars = await res.json();
        // stock?type=R32 GT-R opens with that model already selected
        const wanted = new URLSearchParams(window.location.search).get('type');
        if (wanted && this.cars.some((c) => c.type === wanted)) this.filter = wanted;
      } catch (e) {
        console.error('Failed to load stock.json', e);
      } finally {
        this.loading = false;
      }
    },
    get types() {
      return ['All', ...new Set(this.cars.map((c) => c.type))];
    },
    get sorted() {
      const list = this.filter === 'All' ? this.cars.slice() : this.cars.filter((c) => c.type === this.filter);
      if (this.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
      else if (this.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
      else list.sort((a, b) => new Date(b.posted) - new Date(a.posted));
      // Live cars always come first (then on hold, then sold) whatever the sort; the sort order applies inside each group.
      const rank = (c) => (c.status === 'available' ? 0 : c.status === 'on hold' ? 1 : 2);
      list.sort((a, b) => rank(a) - rank(b));
      return list;
    },
    // One tile per model that has something for sale; the photo is its newest listing.
    get models() {
      const groups = {};
      for (const c of this.sorted) {
        const g = groups[c.type] || (groups[c.type] = { type: c.type, photo: c.photos[0], available: 0 });
        if (c.status === 'available') g.available += 1;
      }
      return Object.values(groups).filter((g) => g.available).sort((a, b) => b.available - a.available);
    },
    get filtered() {
      const list = opts.availableOnly ? this.sorted.filter((c) => c.status === 'available') : this.sorted;
      return limit ? list.slice(0, limit) : list;
    },
    priceLabel(car) {
      const price = '$' + car.price.toLocaleString('en-AU');
      return car.status === 'sold' ? ('Sold · ' + price) : price;
    },
    badgeClass(car) {
      return car.status === 'available' ? 'available' : car.status === 'on hold' ? 'on-hold' : 'sold';
    },
    // Homepage has its own #enquire section to scroll to; from stock.html
    // (no enquiry form on that page) hop to the homepage with the car name
    // carried in the URL so the message field still gets prefilled.
    enquireAbout(car) {
      const target = document.getElementById('enquire');
      if (target) {
        Alpine.store('enquiry').message = 'I’m interested in the ' + car.title + '.';
        target.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.location.href = '/?car=' + encodeURIComponent(car.title) + '#enquire';
      }
    },
  };
}

// Individual car page. Each car gets a generated page at /cars/<slug>/ (see the build_car_pages.py
// tool); it pulls the matching entry out of stock.json. car.html?slug=... is the fallback.
function carDetail() {
  return {
    car: null,
    loading: true,
    notFound: false,
    others: [],   // "More in stock" cards
    ratios: {},   // width / height of the first three photos
    viewer: -1,   // photo open full screen, -1 = closed
    slide: 0,     // photo showing in the phone carousel
    touchX: 0,
    long: false,  // description is long enough to collapse
    more: false,
    async init() {
      // Generated pages (/cars/<slug>/) carry their slug on <body>. Old car?slug=... links still work
      // and are forwarded to the clean URL when that page exists.
      const fromPage = document.body.dataset.slug;
      const slug = fromPage || new URLSearchParams(location.search).get('slug');
      if (!fromPage && slug && /^[a-z0-9][a-z0-9.-]*$/.test(slug)) {
        try {
          const probe = await fetch('/cars/' + slug + '/', { method: 'HEAD' });
          if (probe.ok) { location.replace('/cars/' + slug + '/'); return; }
        } catch (e) { /* fall through and render in place */ }
      }
      try {
        const res = await fetch('/stock.json');
        const cars = await res.json();
        this.car = cars.find((c) => c.slug === slug) || null;
        if (!this.car) this.notFound = true;
        this.others = cars.filter((c) => c.status === 'available' && c.slug !== slug)
          .sort((a, b) => new Date(b.posted) - new Date(a.posted)).slice(0, 3);
      } catch (e) {
        console.error('Failed to load stock.json', e);
        this.notFound = true;
      } finally {
        this.loading = false;
      }
      // The price bar sticks just under the top menu, whatever height that is.
      const nav = document.querySelector('.site-nav');
      const setNavHeight = () => document.documentElement.style.setProperty('--nav-h', nav.offsetHeight + 'px');
      setNavHeight();
      window.addEventListener('resize', setNavHeight);
      // "Enquire" in the top menu and footer opens the form here instead of leaving the page.
      document.addEventListener('click', (e) => {
        const link = e.target.closest('a[href="/#enquire"]');
        if (link && this.car) { e.preventDefault(); this.enquire(); }
      });
    },
    get photos() {
      return this.car && this.car.photos && this.car.photos.length ? this.car.photos : ['placeholder'];
    },
    measure(i, img) { this.ratios[i] = img.naturalWidth / img.naturalHeight; },
    ratio(i) { return this.ratios[i] || 0.727; },
    // Three landscape photos are shown as one large and two small.
    get stacked() { return this.photos.length >= 3 && [0, 1, 2].every((i) => this.ratio(i) > 1.2); },
    onScroll(el) { this.slide = Math.round(el.scrollLeft / el.clientWidth); },
    open(i) { this.viewer = i; document.body.style.overflow = 'hidden'; },
    close() { if (this.viewer >= 0) { this.viewer = -1; document.body.style.overflow = ''; } },
    step(d) { if (this.viewer >= 0) this.viewer = (this.viewer + d + this.photos.length) % this.photos.length; },
    swipe(x) { const d = x - this.touchX; if (Math.abs(d) > 40) this.step(d < 0 ? 1 : -1); },
    get facts() {
      const c = this.car;
      return [['Year', c.year], ['Kilometres', c.odometer], ['Gearbox', c.transmission], ['Drive', (c.drivetrain || '').split('(')[0].trim()]].filter((r) => r[1]);
    },
    get specs() {
      const c = this.car;
      return [['Make', c.make], ['Model', c.model], ['Chassis code', c.chassisCode], ['Engine', c.engine], ['Colour', c.colour],
        ['Drivetrain', c.drivetrain], ['Condition', c.condition], ['Fuel', c.fuel], ['Doors', c.doors], ['Location', c.location]].filter((r) => r[1]);
    },
    // Lays the listing text out as paragraphs, lists and sub-headings.
    get story() {
      const words = (s) => String(s).toLowerCase().replace(/-/g, '').match(/[a-z0-9]+/g) || [];
      const finance = /\bfinance available( if required)?\b\.?/i;
      // "Finance available" is covered by the finance panel (with its disclosure) at the foot of the page.
      const lines = (this.car.full_description || '').split('\n').map((line) => {
        const l = line.trim();
        return finance.test(l) ? l.replace(finance, '').replace(/^[\s.,–-]+/, '').replace(/[\s,–-]+$/, '') : l;
      }).filter((l) => /[a-z0-9]/i.test(l));
      // Skip a first line that only repeats the heading.
      const title = new Set(words(this.car.title));
      if (lines[0] && words(lines[0]).every((w) => title.has(w))) lines.shift();
      const blocks = [];
      for (const l of lines) {
        const last = blocks[blocks.length - 1];
        const bullet = /^[-•]\s*/.test(l);
        const text = l.replace(/^[-•]\s*/, '');
        if (/:$/.test(text) && text.length < 80) blocks.push({ t: 'h', text: text.replace(/:$/, '') });
        else if (bullet || (text.length <= 70 && !/[.!?]$/.test(text))) {
          if (last && last.t === 'ul') last.items.push(text); else blocks.push({ t: 'ul', items: [text] });
        } else blocks.push({ t: 'p', text });
      }
      return blocks;
    },
    priceLabel() {
      const price = '$' + this.car.price.toLocaleString('en-AU');
      return this.car.status === 'sold' ? ('Sold · ' + price) : price;
    },
    badgeClass() {
      return this.car.status === 'available' ? 'available' : this.car.status === 'on hold' ? 'on-hold' : 'sold';
    },
    // Opens the enquiry pop-up on this page.
    enquire(finance) {
      const prefill = 'I’m interested in the ' + this.car.title + '.';
      const withFinance = prefill + ' I’d like to ask about finance.';
      const store = Alpine.store('enquiry');
      // Keep anything the visitor has typed themselves.
      if (!store.message || store.message === prefill || store.message === withFinance) store.message = finance ? withFinance : prefill;
      window.dispatchEvent(new CustomEvent('open-enquiry'));
    },
  };
}

function enquiryForm() {
  return {
    submitting: false,
    submitted: false,
    error: false,
    name: '',
    // Arriving from stock.html?car=... (a different page, so the Alpine
    // store didn't carry over) — prefill the message from the URL instead.
    init() {
      const car = new URLSearchParams(location.search).get('car');
      const finance = new URLSearchParams(location.search).get('finance') ? ' I’d like to ask about finance.' : '';
      if (car) Alpine.store('enquiry').message = 'I’m interested in the ' + car + '.' + finance;
    },
    async submit(e) {
      this.submitting = true;
      this.error = false;
      try {
        const car = e.target.querySelector('[name=car]'); // set on car pages
        const subject = car ? 'Enquiry: ' + car.value : 'New enquiry from alexmileyjdm.com';
        if (await sendForm(e.target, subject)) this.submitted = true;
        else this.error = true;
      } catch (err) {
        this.error = true;
      } finally {
        this.submitting = false;
      }
    },
    // Car pages: close the pop-up on a click outside it (not on its own scrollbar).
    backdrop(e) {
      const r = this.$root.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) this.$root.close();
    },
    reset() {
      this.submitted = false;
      this.error = false;
    },
  };
}

// Careers application (careers.html). The resume is emailed separately.
function careersApplyForm() {
  return {
    submitting: false,
    submitted: false,
    error: false,
    name: '',
    async submit(e) {
      this.submitting = true;
      this.error = false;
      try {
        if (await sendForm(e.target, 'Job application from alexmileyjdm.com')) this.submitted = true;
        else this.error = true;
      } catch (err) {
        this.error = true;
      } finally {
        this.submitting = false;
      }
    },
    reset() {
      this.submitted = false;
    },
  };
}

document.addEventListener('alpine:init', () => {
  Alpine.store('enquiry', { message: '' });
  Alpine.store('careers', { position: '' });
  Alpine.data('nav', () => ({ open: false }));
  Alpine.data('statCounter', statCounter);
  Alpine.data('gallery', gallery);
  Alpine.data('complianceMap', complianceMap);
  Alpine.data('stockSection', stockSection);
  Alpine.data('carDetail', carDetail);
  Alpine.data('enquiryForm', enquiryForm);
  Alpine.data('careersApplyForm', careersApplyForm);
});

// Car photos fill their frame (see styles.css). Wide ones are marked, and given the studio's own
// wall and floor colours (read from the photo's corners) to fade into.
function framePhoto(img) {
  const box = img.parentElement;
  const wide = img.naturalWidth > img.naturalHeight * 1.05;
  box.classList.toggle('wide', wide);
  if (!wide) return;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 10;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(img, 0, 0, 10, 10);
  const corner = y => {
    const a = ctx.getImageData(0, y, 1, 1).data, b = ctx.getImageData(9, y, 1, 1).data;
    return `rgb(${[0, 1, 2].map(i => Math.max(a[i], b[i])).join(',')})`;
  };
  box.style.setProperty('--wall', corner(0));
  box.style.setProperty('--floor', corner(9));
}

// ==========================================================================
// Instagram and WhatsApp buttons. Added from here so every page, including each new
// car page, gets them. To change the WhatsApp number, change it here only.
// ==========================================================================
const PHONE_INTL = '61466666555'; // +61 is Australia; the leading 0 is dropped

// On a car page the WhatsApp message already names the car and links to it.
function whatsappLink() {
  const car = document.querySelector('.pd-bar h1')?.textContent.trim();
  let text = "Hi Alex, I'm getting in touch from your website.";
  if (car) {
    const sold = document.querySelector('.pd-bar .pd-status')?.textContent.trim().toLowerCase() === 'sold';
    const page = document.querySelector('link[rel="canonical"]')?.href || location.href;
    text = sold
      ? `Hi Alex, I saw the ${car} has sold. Do you have anything similar? ${page}`
      : `Hi Alex, I'm interested in the ${car}. ${page}`;
  }
  return `https://wa.me/${PHONE_INTL}?text=${encodeURIComponent(text)}`;
}

function addContactButtons() {
  const wa = `href="https://wa.me/${PHONE_INTL}" target="_blank" rel="noopener" data-whatsapp`;

  document.body.insertAdjacentHTML('beforeend', `
    <div class="contact-fab">
      <a class="fab-ig" href="https://www.instagram.com/alexmiley_/" target="_blank" rel="noopener" aria-label="See us on Instagram" title="Instagram @alexmiley_">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.3" cy="6.7" r="1.3" fill="currentColor" stroke="none"/></svg>
      </a>
      <a class="fab-wa" ${wa} aria-label="Message us on WhatsApp" title="WhatsApp">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.23-.65.08-.3-.15-1.25-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35M12.05 21.79a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.89-9.89a9.88 9.88 0 0 1 9.88 9.9c0 5.45-4.44 9.88-9.89 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.59 5.94L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.42"/></svg>
      </a>
    </div>`);

  // footer contact column, above the email address
  document.querySelector('footer .footer-col a[href^="mailto:"]')?.insertAdjacentHTML('beforebegin',
    `<a ${wa}>WhatsApp</a>`);

  // the message is built at the moment of the tap, after the car details have loaded
  document.querySelectorAll('a[data-whatsapp]').forEach(a => {
    a.href = whatsappLink();
    a.addEventListener('click', () => { a.href = whatsappLink(); });
  });
}
addContactButtons(); // this script is deferred, so the page is already there

// Home page videos: nothing from the YouTube player loads until someone presses play
function setupVideos() {
  const root = document.querySelector('.yt');
  if (!root) return;
  const player = root.querySelector('.yt-player');
  const frame = root.querySelector('.yt-frame');
  root.addEventListener('click', (e) => {
    const video = e.target.closest('[data-yt]');
    const pick = e.target.closest('[data-pick]');
    const arrow = e.target.closest('[data-scroll]');
    if (video) {
      const f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + video.dataset.yt + '?autoplay=1&rel=0&playsinline=1';
      f.title = video.dataset.title;
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.referrerPolicy = 'strict-origin-when-cross-origin';
      f.allowFullscreen = true;
      player.classList.toggle('is-tall', !!video.dataset.short);
      frame.replaceChildren(f);
      player.showModal();
    } else if (pick) {
      root.querySelectorAll('[data-pick]').forEach((b) => b.setAttribute('aria-pressed', b === pick));
      root.querySelectorAll('.yt-v').forEach((v) => { v.hidden = v.dataset.n !== pick.dataset.pick; });
    } else if (arrow) {
      const rail = root.querySelector('.yt-rail');
      rail.scrollBy({ left: Number(arrow.dataset.scroll) * rail.clientWidth * 0.8, behavior: 'smooth' });
    } else if (e.target === player || e.target.closest('.yt-close')) {
      player.close();
    }
  });
  // stops the sound however the pop-up is closed (button, outside click or Esc)
  player.addEventListener('close', () => frame.replaceChildren());
}
setupVideos();
