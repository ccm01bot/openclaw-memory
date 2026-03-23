#!/usr/bin/env node
/**
 * CCM Agent - Carbon Capture Materials Communications
 * Main entry point for email generation, tone calibration, and content creation
 */

const fs = require('fs');
const path = require('path');

const AGENT_DIR = path.join(process.env.HOME, '.openclaw/workspace/agents/ccm-agent');
const TEMPLATES_DIR = path.join(AGENT_DIR, 'templates');
const OUTPUTS_DIR = path.join(AGENT_DIR, 'outputs');

// Ensure outputs directory exists
if (!fs.existsSync(OUTPUTS_DIR)) {
  fs.mkdirSync(OUTPUTS_DIR, { recursive: true });
}

// Load template
function loadTemplate(templateName) {
  const templatePath = path.join(TEMPLATES_DIR, `${templateName}.md`);
  if (!fs.existsSync(templatePath)) {
    return null;
  }
  return fs.readFileSync(templatePath, 'utf8');
}

// Save output
function saveOutput(filename, content) {
  const outputPath = path.join(OUTPUTS_DIR, `${filename}_${Date.now()}.md`);
  fs.writeFileSync(outputPath, content);
  return outputPath;
}

// Commands
const commands = {
  // Generate email from template
  generate_email: (args) => {
    const data = JSON.parse(args);
    const { template, prospect, customizations = {} } = data;
    
    const templateContent = loadTemplate(template);
    if (!templateContent) {
      return { error: `Template not found: ${template}` };
    }
    
    let email = templateContent;
    
    // Replace placeholders
    Object.entries(customizations).forEach(([key, value]) => {
      const regex = new RegExp(`\\[${key}\\]`, 'gi');
      email = email.replace(regex, value);
    });
    
    // Replace remaining brackets with placeholders
    email = email.replace(/\[([^\]]+)\]/g, (match, p1) => {
      return customizations[p1] || `[${p1}]`;
    });
    
    const outputPath = saveOutput(`email_${template}`, email);
    
    return {
      generated: true,
      template,
      output_path: outputPath,
      preview: email.substring(0, 500) + '...'
    };
  },

  // Get tone guidance for audience
  get_tone: (args) => {
    const data = JSON.parse(args);
    const { audience } = data;
    
    const tones = {
      'plant_operators': {
        tone: 'Practical, efficiency-focused',
        focus: 'OPEX reduction, ease of use, uptime',
        keywords: ['reliability', 'maintenance', 'throughput', 'downtime', 'operator-friendly'],
        avoid: ['theoretical', 'speculative', 'unproven']
      },
      'regulators': {
        tone: 'Compliant, data-driven',
        focus: 'EU Green Deal, CBAM, ETS alignment, methodology',
        keywords: ['certified', 'verified', 'methodology', 'compliance', 'auditable'],
        avoid: ['marketing', 'hype', 'future tense without timeline']
      },
      'investors': {
        tone: 'ROI-focused, scalable',
        focus: 'Market size, margins, growth, traction',
        keywords: ['IRR', 'TAM', 'traction', 'revenue', 'scalable', 'moat'],
        avoid: ['environmental benefits only', 'unquantified claims']
      },
      'engineers': {
        tone: 'Technical specs, data',
        focus: 'Process parameters, LCA, specifications, performance',
        keywords: ['efficiency', 'throughput', 'specifications', 'performance', 'validation'],
        avoid: ['simplifications', 'marketing speak']
      },
      'sustainability_officers': {
        tone: 'Mission-driven, certified',
        focus: 'CO2 reduction, circularity, SDGs, certifications',
        keywords: ['carbon-negative', 'circular', 'SDGs', 'verified', 'impact'],
        avoid: ['greenwashing', 'vague claims', 'unsubstantiated numbers']
      }
    };
    
    return tones[audience] || { error: 'Audience not found', available: Object.keys(tones) };
  },

  // Validate content against pre-send checklist
  validate: (args) => {
    const data = JSON.parse(args);
    const { content } = data;
    
    const checks = [
      { name: 'CO2 claims backed', test: /\d+\s*(tonnes?|tCO2|ktCO2)/i.test(content) },
      { name: 'Specific numbers included', test: /\d+/.test(content) },
      { name: 'Clear ask present', test: /(schedule|call|meeting|assessment|pilot|next step)/i.test(content) },
      { name: 'Regulatory reference', test: /(ETS|CBAM|Green Deal|EU|Taxonomy)/i.test(content) },
      { name: 'Professional signature', test: /(GmbH|Carbon Capture Materials)/i.test(content) },
      { name: 'No greenwashing words', test: !/(revolutionary|game-changing|disruptive)/i.test(content) }
    ];
    
    const passed = checks.filter(c => c.test).length;
    const failed = checks.filter(c => !c.test);
    
    return {
      valid: passed === checks.length,
      score: `${passed}/${checks.length}`,
      passed: checks.filter(c => c.test).map(c => c.name),
      failed: failed.map(c => c.name),
      recommendations: failed.length > 0 ? 'Review failed checks before sending' : 'Ready to send'
    };
  },

  // List available templates
  list_templates: () => {
    const templates = [
      { name: 'initial-outreach', description: 'Cold email to prospects' },
      { name: 'technical-proposal', description: 'Detailed technical offer' },
      { name: 'regulatory-compliance', description: 'EU regulatory positioning' },
      { name: 'investor-pitch', description: 'Investment deck summary' },
      { name: 'objection-response', description: 'Handle common pushback' }
    ];
    
    return { templates };
  },

  // Get objection response
  get_objection_response: (args) => {
    const data = JSON.parse(args);
    const { objection } = data;
    
    const responses = {
      'too_expensive': 'Reframe as TCO savings vs ETS costs. Use 5-year cost comparison. Offer financing options.',
      'not_proven': 'Reference commercial installations. Offer performance guarantee. Suggest pilot program.',
      'regulatory_uncertainty': 'Emphasize irreversible regulatory trends. EU Green Deal confirmed. CBAM timeline fixed.',
      'quality_concerns': 'Share performance data table. Reference certifications. Offer testing period.',
      'integration_complexity': 'Explain modular design. Parallel installation possible. CCM handles O&M.',
      'no_waste_streams': 'Assess feedstock options. Source from industrial symbiosis. Flexible feedstock design.'
    };
    
    return {
      objection,
      response: responses[objection] || 'See objection-response.md for full framework',
      full_template: loadTemplate('objection-response')
    };
  },

  // Status check
  status: () => {
    return {
      agent: 'CCM Agent',
      company: 'CCM Carbon Capture Materials GmbH',
      templates_available: 5,
      outputs_generated: fs.readdirSync(OUTPUTS_DIR).length,
      ready: true
    };
  }
};

// Main execution
async function main() {
  const command = process.argv[2];
  const args = process.argv[3] || '{}';
  
  if (!command || !commands[command]) {
    console.error('Usage: node ccm-agent.js <command> [args]');
    console.error('Commands:', Object.keys(commands).join(', '));
    process.exit(1);
  }
  
  try {
    const result = await commands[command](args);
    console.log(JSON.stringify(result, null, 2));
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  }
}

main();
