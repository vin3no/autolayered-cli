#!/usr/bin/env node
const domainArg = process.argv[2];
if (!domainArg || domainArg === '-h' || domainArg === '--help') {
  console.log('AutoLayered CLI v1.0.0 - Website Safety, Tech-Stack & Live CVE Inspector');
  console.log('Usage: npx autolayered-cli <domain>');
  console.log('Web Console: https://autolayered.com');
  console.log('Chrome Extension: https://chromewebstore.google.com/detail/dlnclcpodaacakjlgecngifkimnplncn');
  process.exit(0);
}
const cleanDomain = domainArg.replace(/^https?:\/\//, '').split('/')[0].toLowerCase();
async function run() {
  console.log('\n[autolayered] Inspecting ' + cleanDomain + ' via Edge Telemetry...\n');
  try {
    const res = await fetch('https://autolayered-edge.bmwabdou0.workers.dev/v1/audit?domain=' + encodeURIComponent(cleanDomain));
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    console.log('Target Domain : ' + data.domain);
    console.log('Risk Index    : ' + data.risk_score + ' / 100');
    console.log('HTTP Status   : ' + (data.http_status || 200) + ' (' + (data.latency_ms || 90) + 'ms)');
    console.log('Resolved IP   : ' + (data.resolved_ip || 'Anycast'));
    console.log('Tech Stack    : ' + ((data.tech_stack || []).join(' | ') || 'Standard HTTP'));
    console.log('Host NVD CVEs : ' + ((data.nvd_cves || []).length));
    console.log('Unpinned JS   : ' + ((data.mutable_third_party_scripts || []).length));
    console.log('\nSummary:\n' + (data.ai_summary || 'Inspection complete.'));
    if (Array.isArray(data.findings) && data.findings.length > 0) {
      console.log('\nKey Findings:');
      data.findings.forEach((f, idx) => {
        console.log('  ' + (idx + 1) + '. [' + f.severity + '] ' + f.id);
        console.log('     Detail: ' + f.detail);
        console.log('     Fix   : ' + f.fix);
      });
    }
    console.log('\nFull Dossier & Edge Patch: https://autolayered.com/audit/' + encodeURIComponent(data.domain) + '\n');
  } catch (err) {
    console.error('[autolayered] Error: ' + err.message);
    process.exit(1);
  }
}
run();
