/**
 * CSV parser & exporter utility for Bulk Certificate Generation
 */

export function parseCSV(csvText) {
  const lines = csvText.trim().split(/\r?\n/);
  if (lines.length < 2) return [];

  const headers = lines[0].split(',').map(h => h.trim().toLowerCase().replace(/^["']|["']$/g, ''));
  const results = [];

  for (let i = 1; i < lines.length; i++) {
    const currentLine = lines[i].trim();
    if (!currentLine) continue;

    // Handle quoted commas properly
    const values = [];
    let insideQuotes = false;
    let currentVal = '';

    for (let char of currentLine) {
      if (char === '"' || char === "'") {
        insideQuotes = !insideQuotes;
      } else if (char === ',' && !insideQuotes) {
        values.push(currentVal.trim().replace(/^["']|["']$/g, ''));
        currentVal = '';
      } else {
        currentVal += char;
      }
    }
    values.push(currentVal.trim().replace(/^["']|["']$/g, ''));

    const rowObj = {};
    headers.forEach((header, idx) => {
      rowObj[header] = values[idx] || '';
    });

    results.push(rowObj);
  }

  return results;
}

export function generateSampleCSV() {
  const sampleData = [
    ['name', 'email', 'tier', 'rank', 'project', 'track'],
    ['Devika Sharma', 'devika@example.com', 'winner', '1st Place Grand Champion', 'ChakraPay – Quantum Zero Knowledge Gasless Micropayments', 'Web3 & Fintech'],
    ['Rohan Mehta', 'rohan@example.com', 'runner_up', '2nd Place Runner-Up', 'PulseSense – AI Early Stroke Detection Wearable', 'Healthcare & AI'],
    ['Tanvi Reddy', 'tanvi@example.com', 'finalist', 'Top 10 Finalist', 'AgriBot – Autonomous Soil Nutrition Rover', 'Agritech & Robotics'],
    ['Arjun Nair', 'arjun@example.com', 'participant', 'Hackathon Innovator', 'CodeScribe – Real-time IDE Co-Pilot for Rural Coders', 'Open Innovation']
  ];

  return sampleData.map(row => row.map(val => `"${val}"`).join(',')).join('\n');
}

export function downloadSampleCSVFile() {
  const csvContent = generateSampleCSV();
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', 'hackindia_certificates_template.csv');
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
