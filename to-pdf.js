const puppeteer = require('puppeteer');
const { PDFDocument, rgb } = require('pdf-lib');
const path = require('path');
const fs = require('fs');

async function htmlToPdf(htmlFile) {
  const absPath = path.resolve(htmlFile);
  const outputFile = htmlFile.replace(/\.html$/, '.pdf');

  console.log(`📄 변환 시작: ${htmlFile}`);

  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();

  // 충분히 넓은 뷰포트로 렌더링 (900px 페이지 + 여백)
  await page.setViewport({ width: 1200, height: 800, deviceScaleFactor: 2 });

  await page.goto(`file://${absPath}`, { waitUntil: 'networkidle0' });

  // 모든 .page 요소 찾기
  const pageCount = await page.$$eval('.page', els => els.length);
  console.log(`🗂  총 ${pageCount}개 페이지 발견`);

  const pdfDoc = await PDFDocument.create();

  // A4 가로 크기 (포인트 단위, 1pt = 1/72 inch)
  const A4_W = 841.89;
  const A4_H = 595.28;

  for (let i = 0; i < pageCount; i++) {
    const elements = await page.$$('.page');
    const el = elements[i];

    // 요소를 뷰포트 안으로 스크롤
    await el.scrollIntoView();
    await new Promise(r => setTimeout(r, 80));

    // 요소 스크린샷 (배경색 포함, 정확한 렌더링)
    const imgBuffer = await el.screenshot({ type: 'png' });

    const img = await pdfDoc.embedPng(imgBuffer);
    const { width: imgW, height: imgH } = img.scale(1);

    const pdfPage = pdfDoc.addPage([A4_W, A4_H]);

    // 검정 배경으로 채우기
    pdfPage.drawRectangle({
      x: 0, y: 0,
      width: A4_W, height: A4_H,
      color: rgb(0, 0, 0),
    });

    // 비율 유지하면서 A4 안에 맞추기 (letterbox)
    const scale = Math.min(A4_W / imgW, A4_H / imgH);
    const drawW = imgW * scale;
    const drawH = imgH * scale;
    const x = (A4_W - drawW) / 2;
    const y = (A4_H - drawH) / 2;

    pdfPage.drawImage(img, { x, y, width: drawW, height: drawH });

    process.stdout.write(`  [${i + 1}/${pageCount}] 완료\r`);
  }

  console.log(`\n💾 저장 중...`);
  const pdfBytes = await pdfDoc.save();
  fs.writeFileSync(outputFile, pdfBytes);

  await browser.close();
  console.log(`✅ 완료: ${outputFile}`);
}

const input = process.argv[2];
if (!input) {
  console.error('사용법: node to-pdf.js <파일명.html>');
  process.exit(1);
}

htmlToPdf(input).catch(err => {
  console.error('❌ 오류:', err.message);
  process.exit(1);
});
