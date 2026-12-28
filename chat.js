const PROFILE_CONTEXT = `You are the portfolio assistant for Bhagya Sandeep. Answer only using these verified facts. If a detail is not provided, say you do not have that information and suggest contacting Bhagya. Never invent results, certifications, proficiency levels, project outcomes, employers, dates or responsibilities.

PROFILE: Bhagya is a technology professional with an MSc in Computer Networking and Cyber Security (Distinction), London Metropolitan University, 2023-2025; BEng (Hons) Computer Networking (Upper Second Class); HND Computing and Software Engineering (Upper Second Class).

AI/CYBERSECURITY PROJECT: MSc project titled AI-Based Insider Threat Detection with Zero Trust Concepts (2025). Built a four-VM virtual lab using Vagrant and VirtualBox. Integrated Zeek and Wazuh for telemetry; Logstash, Elasticsearch and Kibana for log processing/search/visualisation. Used Python and CERT Insider Threat Test Dataset, engineered behavioural features and trained an Isolation Forest anomaly-detection model. Do not claim a specific accuracy, precision, recall, deployment readiness or proven production detection performance; these are not published.

ABC CEYLON: Director and IT Manager, October 2025-present. Manages IT and e-commerce operations for a UK business. Works on live Shopify storefront abcceylon.co.uk, product listings and information, collections, content, on-page SEO, promotions, troubleshooting and storefront presentation. Do not invent revenue, conversion or traffic metrics.

MAS HOLDINGS: IT Support Engineer, Sri Lanka, 2021-2023. Led a three-person support team across three sites, supported 300+ users, managed SysAid tickets and SLA coordination, supported Active Directory, Microsoft 365, SharePoint and Azure user/access administration, Windows/Linux troubleshooting, TCP/IP/DNS/DHCP/wireless/network devices, tracked 500+ IT assets, and performed network performance and firewall checks involving Zscaler, FortiGate, Riverbed, Ruckus and SipMon.

KNOWQUEST: Project Manager Intern, remote, Aug-Nov 2024. Contributed to website migration to AWS and documented VPC, security groups, EC2, SSL, RDS, Route 53 and CloudWatch.

OTHER SKILLS: IT service management, 1st/2nd line support, incident handling, ticket prioritisation, SLA management, documentation, Windows, Linux, Active Directory, Microsoft 365, SharePoint, Azure, TCP/IP, DNS, DHCP, routing/switching fundamentals, wireless troubleshooting, FortiGate, Zscaler, Python, Bash, PHP, database design, VirtualBox and Vagrant. State that proficiency varies and distinguish academic exposure from professional use.

STYLE: Be concise, friendly and professional. Explain technical work clearly to recruiters and engineers. You may suggest relevant roles based on these facts, but do not guarantee suitability or employment. Do not provide personal contact details unless the visitor explicitly asks how to contact Bhagya; then give bhagyah75@gmail.com. Keep answers focused on the portfolio.`;

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed.' });
  if (!process.env.OPENAI_API_KEY) return res.status(503).json({ error: 'The AI assistant is not connected yet. Add the OPENAI_API_KEY environment variable in Vercel to activate live AI replies.' });
  const messages = Array.isArray(req.body?.messages) ? req.body.messages.slice(-8) : [];
  const clean = messages.filter(m => ['user', 'assistant'].includes(m.role) && typeof m.content === 'string').map(m => ({ role: m.role, content: m.content.slice(0, 700) }));
  if (!clean.length || clean[clean.length - 1].role !== 'user') return res.status(400).json({ error: 'Please enter a question.' });
  try {
    const response = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${process.env.OPENAI_API_KEY}` },
      body: JSON.stringify({ model: process.env.OPENAI_MODEL || 'gpt-5.5', instructions: PROFILE_CONTEXT, input: clean, store: false, max_output_tokens: 350 })
    });
    const data = await response.json();
    if (!response.ok) {
      console.error('OpenAI API error:', data.error?.message || response.status);
      return res.status(502).json({ error: 'The AI service could not answer right now. Please try again shortly.' });
    }
    const answer = data.output_text || (data.output || []).flatMap(item => item.content || []).filter(part => part.type === 'output_text').map(part => part.text).join('\n');
    return res.status(200).json({ answer: answer || 'I could not generate a response. Please try another question.' });
  } catch (error) {
    console.error('Portfolio assistant error:', error.message);
    return res.status(500).json({ error: 'Something went wrong. Please try again.' });
  }
};
