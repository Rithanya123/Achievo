import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

/**
 * Capture certificate as an Ultra-HD PNG
 */
export async function exportToPNG(elementId, fileName = 'certificate') {
  const element = document.getElementById(elementId);
  if (!element) throw new Error('Certificate element not found');

  // Temporarily disable tilt/perspective transform for 100% flat high-fidelity rasterization
  const originalTransform = element.style.transform;
  element.style.transform = 'none';

  try {
    const canvas = await html2canvas(element, {
      scale: 2.5, // 2.5x retina clarity
      useCORS: true,
      allowTaint: true,
      backgroundColor: '#080C14',
      logging: false,
      windowWidth: 1200
    });

    element.style.transform = originalTransform;

    const link = document.createElement('a');
    link.download = `${fileName}.png`;
    link.href = canvas.toDataURL('image/png', 1.0);
    link.click();
    return true;
  } catch (error) {
    element.style.transform = originalTransform;
    console.error('Failed to export PNG:', error);
    throw error;
  }
}

/**
 * Capture certificate as a print-ready vector-quality PDF
 */
export async function exportToPDF(elementId, fileName = 'certificate') {
  const element = document.getElementById(elementId);
  if (!element) throw new Error('Certificate element not found');

  const originalTransform = element.style.transform;
  element.style.transform = 'none';

  try {
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#080C14',
      logging: false
    });

    element.style.transform = originalTransform;

    const imgData = canvas.toDataURL('image/png', 0.95);
    
    // Landscape A4 orientation (297mm x 210mm)
    const pdf = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: 'a4'
    });

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();

    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save(`${fileName}.pdf`);
    return true;
  } catch (error) {
    element.style.transform = originalTransform;
    console.error('Failed to export PDF:', error);
    throw error;
  }
}

/**
 * Capture certificate animation as a smooth looping WebM video under 3MB
 */
export async function exportAnimatedWebM(elementId, fileName = 'animated-certificate', onProgress) {
  const element = document.getElementById(elementId);
  if (!element) throw new Error('Certificate element not found');

  const durationMs = 3500; // 3.5s smooth loop of the light sweep and pulse
  const fps = 30;

  try {
    if (onProgress) onProgress(10, 'Initializing recording stream...');

    // Render snapshot canvas to establish drawing stream
    const baseCanvas = await html2canvas(element, {
      scale: 1.5,
      useCORS: true,
      backgroundColor: '#080C14',
      logging: false
    });

    // Create recording canvas
    const recordCanvas = document.createElement('canvas');
    recordCanvas.width = baseCanvas.width;
    recordCanvas.height = baseCanvas.height;
    const ctx = recordCanvas.getContext('2d');

    const stream = recordCanvas.captureStream(fps);
    const mediaRecorder = new MediaRecorder(stream, {
      mimeType: MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
        ? 'video/webm;codecs=vp9'
        : 'video/webm',
      videoBitsPerSecond: 2500000 // 2.5 Mbps -> 3.5 seconds is ~1.1 MB (well under 3MB!)
    });

    const chunks = [];
    mediaRecorder.ondataavailable = (e) => {
      if (e.data.size > 0) chunks.push(e.data);
    };

    const recordPromise = new Promise((resolve) => {
      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'video/webm' });
        const sizeMb = (blob.size / (1024 * 1024)).toFixed(2);
        console.log(`Animated WebM size: ${sizeMb} MB`);

        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${fileName}.webm`;
        a.click();
        resolve(blob);
      };
    });

    mediaRecorder.start();

    // Render frames capturing live light sweep
    const startTime = performance.now();
    let frameId;

    const renderLoop = (time) => {
      const elapsed = time - startTime;
      const progress = Math.min(Math.round((elapsed / durationMs) * 100), 95);
      if (onProgress) onProgress(progress, `Recording cinematic animation (${progress}%)...`);

      // Draw base
      ctx.drawImage(baseCanvas, 0, 0);

      // Draw moving specular sweep line across canvas
      const sweepProgress = (elapsed % 3000) / 3000;
      const sweepX = (sweepProgress * (recordCanvas.width * 2.2)) - (recordCanvas.width * 0.6);

      ctx.save();
      ctx.translate(sweepX, 0);
      ctx.transform(1, 0, -0.36, 1, 0, 0);

      const grad = ctx.createLinearGradient(0, 0, 180, 0);
      grad.addColorStop(0, 'rgba(255, 255, 255, 0)');
      grad.addColorStop(0.3, 'rgba(255, 255, 255, 0.05)');
      grad.addColorStop(0.5, 'rgba(255, 255, 255, 0.4)');
      grad.addColorStop(0.55, 'rgba(0, 230, 118, 0.35)');
      grad.addColorStop(0.6, 'rgba(255, 111, 0, 0.35)');
      grad.addColorStop(0.7, 'rgba(255, 255, 255, 0.1)');
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)');

      ctx.fillStyle = grad;
      ctx.fillRect(0, -recordCanvas.height * 0.5, 200, recordCanvas.height * 2);
      ctx.restore();

      if (elapsed < durationMs) {
        frameId = requestAnimationFrame(renderLoop);
      } else {
        if (onProgress) onProgress(100, 'Encoding video file under 3MB...');
        mediaRecorder.stop();
      }
    };

    frameId = requestAnimationFrame(renderLoop);
    return await recordPromise;
  } catch (error) {
    console.error('Failed to export animated WebM:', error);
    throw error;
  }
}
