// Vercel serverless function. Set OPENAI_API_KEY in Vercel Project Settings > Environment Variables.
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
  if (!message || message.length > 1000) return res.status(400).json({ error: 'Please provide a question under 1000 characters.' });
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return res.status(503).json({ error: 'AI endpoint is not configured.' });
  try {
    const response = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${apiKey}` },
      body: JSON.stringify({
        model: 'gpt-4.1-mini',
        instructions: `You are the portfolio assistant for Bhagya Sandeep. Answer recruiter questions accurately and concisely using only these facts. Bhagya has an MSc in Computer Networking and Cyber Security with Distinction from London Metropolitan University. His MSc project explored AI-based insider-threat detection with Zero Trust concepts using Vagrant, VirtualBox, Zeek, Wazuh, Logstash, Elasticsearch, Kibana, Python, Isolation Forest and the CERT Insider Threat dataset. This portfolio's cyber lab is a clearly labelled educational simulation, not a live deployed model. He manages ABC Ceylon's Shopify e-commerce operations including product listings, collections, content, SEO, promotions and troubleshooting; store: https://abcceylon.co.uk/. At KnowQuest he contributed to website migration work and documented AWS VPC, security groups, EC2, SSL, RDS, Route 53 and CloudWatch. At MAS Holdings he supported 300+ users across three sites, coordinated a three-person IT support team and worked with SysAid, Active Directory, Microsoft 365, Azure, Windows/Linux, networking and IT assets. Do not invent qualifications, employers, metrics, model accuracy, production deployments, certifications or skills. Distinguish academic/project exposure from professional experience. If unsure, say the portfolio does not provide that detail. Contact: bhagyah75@gmail.com.`,
        input: message,
        max_output_tokens: 250
      })
    });
    const data = await response.json();
    if (!response.ok) return res.status(502).json({ error: 'AI service unavailable.' });
    const reply = (data.output || []).flatMap(item => item.content || []).filter(c => c.type === 'output_text').map(c => c.text).join('\n');
    return res.status(200).json({ reply: reply || 'I could not generate an answer just now.' });
  } catch {
    return res.status(500).json({ error: 'Unable to process the request.' });
  }
}