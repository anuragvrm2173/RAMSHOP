/* =========================================================
   हिंदी PDF जनरेटर मॉड्यूल (Canvas 2D नेटिव देवनागरी शेपिंग + jsPDF)
   1. बकाया रिमाइंडर PDF
   2. जमा / एडवांस रसीद PDF
   3. ग्राहक की पूरी खाता बही (Ledger) PDF
   ========================================================= */
(() => {
  'use strict';

  const FONT_FAMILY = "'Noto Sans Devanagari', 'Nirmala UI', 'Kohinoor Devanagari', 'Mangal', sans-serif";

  async function ensureHindiFontsLoaded() {
    if (!document.fonts || !document.fonts.load) return;
    try {
      const sample = 'बकाया रिमाइंडर जमा रसीद खाता बही श्री गणेश ज्वैलर्स दिनांक संदर्भ ग्राम सोना चांदी नकद एडवांस ₹ 0123456789';
      await Promise.allSettled([
        document.fonts.load(`400 28px 'Noto Sans Devanagari'`, sample),
        document.fonts.load(`500 28px 'Noto Sans Devanagari'`, sample),
        document.fonts.load(`600 28px 'Noto Sans Devanagari'`, sample),
        document.fonts.load(`700 28px 'Noto Sans Devanagari'`, sample)
      ]);
      await document.fonts.ready;
    } catch (_err) {}
  }

  function wrapText(ctx, text, maxWidth) {
    const paragraphs = String(text || '').split(/\r?\n/);
    const lines = [];
    paragraphs.forEach((p) => {
      const trimmed = p.trim();
      if (!trimmed) return;
      const words = trimmed.split(/\s+/);
      let line = '';
      words.forEach((word) => {
        const test = line ? `${line} ${word}` : word;
        if (ctx.measureText(test).width <= maxWidth) {
          line = test;
        } else {
          if (line) {
            lines.push(line);
            line = '';
          }
          if (ctx.measureText(word).width > maxWidth) {
            let chunk = '';
            for (const ch of Array.from(word)) {
              const tc = chunk + ch;
              if (chunk && ctx.measureText(tc).width > maxWidth) {
                lines.push(chunk);
                chunk = ch;
              } else {
                chunk = tc;
              }
            }
            line = chunk;
          } else {
            line = word;
          }
        }
      });
      if (line) lines.push(line);
    });
    return lines;
  }

  function drawRoundedRect(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  function drawPaperFrame(ctx, W, H) {
    ctx.textBaseline = 'top';
    ctx.fillStyle = '#FFFEFA';
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = '#C99A2E';
    ctx.lineWidth = 8;
    drawRoundedRect(ctx, 52, 52, W - 104, H - 104, 24);
    ctx.stroke();
    ctx.strokeStyle = '#E8D6AA';
    ctx.lineWidth = 3;
    drawRoundedRect(ctx, 74, 74, W - 148, H - 148, 16);
    ctx.stroke();
  }

  function drawShopHeader(ctx, W, shopInfo, subtitleText, accentColor) {
    const headerX = 78;
    const headerY = 78;
    const headerW = W - 156;
    const shop = (shopInfo.name || '').trim();
    const mainTitle = shop || subtitleText;

    ctx.font = `700 64px ${FONT_FAMILY}`;
    const titleLines = wrapText(ctx, mainTitle, headerW - 180);
    const titleLineH = 82;

    const metaParts = [];
    if (shopInfo.address && shopInfo.address.trim()) metaParts.push(shopInfo.address.trim());
    if (shopInfo.phoneDisplay && shopInfo.phoneDisplay.trim()) metaParts.push(`मो.: ${shopInfo.phoneDisplay.trim()}`);
    ctx.font = `500 27px ${FONT_FAMILY}`;
    const metaLines = metaParts.length ? wrapText(ctx, metaParts.join('  •  '), headerW - 160) : [];

    const headerH = Math.max(
      290,
      174 + titleLines.length * titleLineH + (metaLines.length ? metaLines.length * 38 + 20 : 0)
    );

    const grad = ctx.createLinearGradient(headerX, headerY, headerX + headerW, headerY + headerH);
    grad.addColorStop(0, '#4A302A');
    grad.addColorStop(1, '#2B1810');
    ctx.fillStyle = grad;
    drawRoundedRect(ctx, headerX, headerY, headerW, headerH, 16);
    ctx.fill();

    ctx.fillStyle = accentColor || '#D4AF37';
    ctx.fillRect(headerX, headerY + headerH - 12, headerW, 12);

    // डायमंड प्रतीक
    const cx = W / 2;
    const cy = headerY + 58;
    ctx.fillStyle = 'rgba(243, 216, 139, 0.2)';
    ctx.beginPath();
    ctx.moveTo(cx, cy - 26);
    ctx.lineTo(cx + 13, cy - 1);
    ctx.lineTo(cx, cy + 28);
    ctx.lineTo(cx - 13, cy - 1);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = '#F3D88B';
    ctx.lineWidth = 3.8;
    ctx.beginPath();
    ctx.moveTo(cx, cy - 26);
    ctx.lineTo(cx + 26, cy - 1);
    ctx.lineTo(cx, cy + 28);
    ctx.lineTo(cx - 26, cy - 1);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - 26, cy - 1);
    ctx.lineTo(cx + 26, cy - 1);
    ctx.stroke();

    ctx.fillStyle = '#FCEAB6';
    ctx.textAlign = 'center';
    ctx.font = `700 64px ${FONT_FAMILY}`;
    let curY = headerY + 108;
    titleLines.forEach((ln) => {
      ctx.fillText(ln, cx, curY);
      curY += titleLineH;
    });

    ctx.fillStyle = '#F2E4C8';
    ctx.font = `600 32px ${FONT_FAMILY}`;
    ctx.fillText(subtitleText, cx, curY + 2);
    curY += 46;

    if (metaLines.length) {
      ctx.fillStyle = '#E4D7C5';
      ctx.font = `500 26px ${FONT_FAMILY}`;
      metaLines.forEach((ln) => {
        ctx.fillText(ln, cx, curY);
        curY += 38;
      });
    }

    return headerY + headerH;
  }

  function drawMetaBar(ctx, marginX, contentW, y, leftText, rightText) {
    ctx.fillStyle = '#FBF3DF';
    ctx.strokeStyle = '#E5D09B';
    ctx.lineWidth = 2.5;
    drawRoundedRect(ctx, marginX, y, contentW, 84, 14);
    ctx.fill();
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#5D4037';
    ctx.font = `700 30px ${FONT_FAMILY}`;
    ctx.fillText(leftText, marginX + 32, y + 25);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#2C1810';
    ctx.font = `700 31px ${FONT_FAMILY}`;
    ctx.fillText(rightText, marginX + contentW - 32, y + 24);
    return y + 124;
  }

  function drawCustomerCard(ctx, marginX, contentW, y, customerInfo, heading) {
    const rows = [];
    if (customerInfo.name) rows.push({ label: 'ग्राहक का नाम', value: customerInfo.name });
    if (customerInfo.mobileDisplay) rows.push({ label: 'मोबाइल नंबर', value: customerInfo.mobileDisplay });
    if (customerInfo.address) rows.push({ label: 'ग्राहक का पता', value: customerInfo.address });
    if (rows.length === 0) return y;

    const labelColW = 285;
    const valMaxW = contentW - labelColW - 96;
    ctx.font = `600 33px ${FONT_FAMILY}`;
    const prepared = rows.map((r) => ({ label: r.label, lines: wrapText(ctx, r.value, valMaxW) }));

    let boxH = 94;
    prepared.forEach((r, idx) => {
      boxH += r.lines.length * 46 + (idx < prepared.length - 1 ? 22 : 0);
    });
    boxH += 30;

    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#E6D6AE';
    ctx.lineWidth = 2.5;
    drawRoundedRect(ctx, marginX, y, contentW, boxH, 16);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#C99A2E';
    ctx.fillRect(marginX, y + 14, 12, boxH - 28);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#8F6813';
    ctx.font = `700 29px ${FONT_FAMILY}`;
    ctx.fillText(heading || 'ग्राहक की जानकारी', marginX + 40, y + 26);

    ctx.strokeStyle = '#F0E5C8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(marginX + 40, y + 74);
    ctx.lineTo(marginX + contentW - 34, y + 74);
    ctx.stroke();

    let rowY = y + 94;
    prepared.forEach((r) => {
      ctx.fillStyle = '#795C50';
      ctx.font = `500 31px ${FONT_FAMILY}`;
      ctx.fillText(`${r.label}:`, marginX + 40, rowY);

      ctx.fillStyle = '#2C1810';
      ctx.font = `600 33px ${FONT_FAMILY}`;
      r.lines.forEach((ln) => {
        ctx.fillText(ln, marginX + 40 + labelColW, rowY - 1);
        rowY += 46;
      });
      rowY += 22;
    });

    return y + boxH + 42;
  }

  function drawFooter(ctx, W, H, marginX, contentW, leftText, rightText) {
    const fy = H - 170;
    ctx.strokeStyle = '#E6D6AA';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(marginX, fy);
    ctx.lineTo(marginX + contentW, fy);
    ctx.stroke();

    ctx.fillStyle = '#795C50';
    ctx.font = `500 25px ${FONT_FAMILY}`;
    ctx.textAlign = 'left';
    ctx.fillText(leftText, marginX, fy + 26);
    ctx.textAlign = 'right';
    ctx.fillText(rightText, marginX + contentW, fy + 26);
  }

  function canvasListToPdf(canvases, filename) {
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4', compress: true });
    canvases.forEach((c, idx) => {
      if (idx > 0) pdf.addPage();
      const img = c.toDataURL('image/png');
      pdf.addImage(img, 'PNG', 0, 0, 210, 297, undefined, 'FAST');
    });
    const blob = pdf.output('blob');
    let file = null;
    try {
      file = new File([blob], filename, { type: 'application/pdf' });
    } catch (_err) {
      file = null;
    }
    return {
      blob,
      file,
      previewUrl: canvases[0].toDataURL('image/png'),
      filename,
      pageCount: canvases.length
    };
  }

  // 1. बकाया रिमाइंडर PDF
  async function generateReminderPdf(data) {
    await ensureHindiFontsLoaded();
    const W = 1654;
    const H = 2339;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    const marginX = 128;
    const contentW = W - marginX * 2;
    const cx = W / 2;

    drawPaperFrame(ctx, W, H);
    let curY = drawShopHeader(ctx, W, data.shop, data.shop.name ? 'बकाया भुगतान रिमाइंडर' : 'भुगतान सूचना पत्र', '#D4AF37') + 40;
    curY = drawMetaBar(ctx, marginX, contentW, curY, `संदर्भ क्र.: ${data.refNo}`, `दिनांक: ${data.dateStr}`);
    curY = drawCustomerCard(ctx, marginX, contentW, curY, data.customer, 'ग्राहक की जानकारी');

    ctx.textAlign = 'left';
    ctx.fillStyle = '#3E2723';
    ctx.font = `700 38px ${FONT_FAMILY}`;
    ctx.fillText('आपका बकाया:', marginX, curY);
    curY += 60;

    const tableHeaderH = 86;
    const rowH = 118;
    const rows = data.dueRows;
    const tableH = tableHeaderH + rows.length * rowH;

    ctx.save();
    drawRoundedRect(ctx, marginX, curY, contentW, tableH, 16);
    ctx.clip();
    ctx.fillStyle = '#3E2723';
    ctx.fillRect(marginX, curY, contentW, tableHeaderH);
    ctx.fillStyle = '#FCEAB6';
    ctx.font = `700 31px ${FONT_FAMILY}`;
    ctx.textAlign = 'left';
    ctx.fillText('बकाया का विवरण', marginX + 40, curY + 25);
    ctx.textAlign = 'right';
    ctx.fillText('मात्रा / राशि', marginX + contentW - 40, curY + 25);

    rows.forEach((item, idx) => {
      const y = curY + tableHeaderH + idx * rowH;
      ctx.fillStyle = idx % 2 === 0 ? '#FFFFFF' : '#FCF8EE';
      ctx.fillRect(marginX, y, contentW, rowH);
      if (idx > 0) {
        ctx.strokeStyle = '#EADCB7';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(marginX, y);
        ctx.lineTo(marginX + contentW, y);
        ctx.stroke();
      }
      ctx.fillStyle = item.badgeBg;
      drawRoundedRect(ctx, marginX + 38, y + 34, 48, 48, 13);
      ctx.fill();
      ctx.fillStyle = item.accent;
      ctx.beginPath();
      ctx.arc(marginX + 62, y + 58, 10, 0, Math.PI * 2);
      ctx.fill();

      ctx.textAlign = 'left';
      ctx.fillStyle = '#3E2723';
      ctx.font = `600 39px ${FONT_FAMILY}`;
      ctx.fillText(item.label, marginX + 110, y + 35);

      ctx.textAlign = 'right';
      ctx.fillStyle = '#2C1810';
      ctx.font = `700 43px ${FONT_FAMILY}`;
      ctx.fillText(item.value, marginX + contentW - 40, y + 33);
    });
    ctx.restore();

    ctx.strokeStyle = '#C99A2E';
    ctx.lineWidth = 3;
    drawRoundedRect(ctx, marginX, curY, contentW, tableH, 16);
    ctx.stroke();
    curY += tableH + 56;

    const closingText = data.closingLine || 'कृपया जल्द से जल्द भुगतान करें।';
    ctx.font = `600 38px ${FONT_FAMILY}`;
    const closingLines = wrapText(ctx, closingText, contentW - 110);
    const closingLineH = 54;
    const noteH = 148 + closingLines.length * closingLineH + (data.shop.name ? 48 : 0);
    ctx.fillStyle = '#FBF5E6';
    ctx.strokeStyle = '#DFC890';
    ctx.lineWidth = 2.5;
    drawRoundedRect(ctx, marginX, curY, contentW, noteH, 16);
    ctx.fill();
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#3E2723';
    ctx.font = `600 38px ${FONT_FAMILY}`;
    let noteY = curY + 46;
    closingLines.forEach((ln) => {
      ctx.fillText(ln, cx, noteY);
      noteY += closingLineH;
    });
    ctx.fillStyle = '#8F6813';
    ctx.font = `700 41px ${FONT_FAMILY}`;
    ctx.fillText('धन्यवाद!', cx, noteY + 14);
    if (data.shop.name) {
      ctx.fillStyle = '#5D4037';
      ctx.font = `600 29px ${FONT_FAMILY}`;
      ctx.fillText(wrapText(ctx, `— ${data.shop.name}`, contentW - 100)[0] || '', cx, noteY + 78);
    }

    drawFooter(ctx, W, H, marginX, contentW, 'यह एक डिजिटल भुगतान रिमाइंडर है।', `संदर्भ: ${data.refNo}`);
    return canvasListToPdf([canvas], data.filename);
  }

  // 2. जमा / एडवांस भुगतान रसीद PDF
  async function generateDepositReceiptPdf(data) {
    await ensureHindiFontsLoaded();
    const W = 1654;
    const H = 2339;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    const marginX = 128;
    const contentW = W - marginX * 2;
    const cx = W / 2;

    drawPaperFrame(ctx, W, H);
    const title = data.isAdvance ? 'एडवांस जमा रसीद' : 'भुगतान / जमा रसीद';
    let curY = drawShopHeader(ctx, W, data.shop, title, '#198B56') + 40;
    curY = drawMetaBar(ctx, marginX, contentW, curY, `रसीद क्र.: ${data.receiptNo}`, `दिनांक: ${data.dateStr}`);
    curY = drawCustomerCard(ctx, marginX, contentW, curY, data.customer, 'जमा करने वाले ग्राहक का विवरण');

    // जमा विवरण तालिका
    ctx.textAlign = 'left';
    ctx.fillStyle = '#145A39';
    ctx.font = `700 37px ${FONT_FAMILY}`;
    ctx.fillText('जमा प्राप्त विवरण:', marginX, curY);
    curY += 58;

    const rows = data.depositedRows;
    const tableHeaderH = 84;
    const rowH = 114;
    const tableH = tableHeaderH + rows.length * rowH;

    ctx.save();
    drawRoundedRect(ctx, marginX, curY, contentW, tableH, 16);
    ctx.clip();
    ctx.fillStyle = '#145A39';
    ctx.fillRect(marginX, curY, contentW, tableHeaderH);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `700 30px ${FONT_FAMILY}`;
    ctx.textAlign = 'left';
    ctx.fillText('विवरण', marginX + 40, curY + 25);
    ctx.textAlign = 'right';
    ctx.fillText('जमा मात्रा / राशि', marginX + contentW - 40, curY + 25);

    rows.forEach((item, idx) => {
      const y = curY + tableHeaderH + idx * rowH;
      ctx.fillStyle = idx % 2 === 0 ? '#FFFFFF' : '#F3FAF6';
      ctx.fillRect(marginX, y, contentW, rowH);
      if (idx > 0) {
        ctx.strokeStyle = '#CDE5D6';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(marginX, y);
        ctx.lineTo(marginX + contentW, y);
        ctx.stroke();
      }
      ctx.textAlign = 'left';
      ctx.fillStyle = '#2C1810';
      ctx.font = `600 38px ${FONT_FAMILY}`;
      ctx.fillText(item.label, marginX + 40, y + 34);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#145A39';
      ctx.font = `700 42px ${FONT_FAMILY}`;
      ctx.fillText(item.value, marginX + contentW - 40, y + 32);
    });
    ctx.restore();

    ctx.strokeStyle = '#198B56';
    ctx.lineWidth = 3;
    drawRoundedRect(ctx, marginX, curY, contentW, tableH, 16);
    ctx.stroke();
    curY += tableH + 40;

    // टिप्पणी व भाव/कीमत यदि हो
    if (data.note || data.rateText) {
      const metaParts = [];
      if (data.rateText) metaParts.push(`भाव / मूल्य: ${data.rateText}`);
      if (data.note) metaParts.push(`टिप्पणी: ${data.note}`);
      ctx.font = `500 31px ${FONT_FAMILY}`;
      const lines = metaParts.flatMap((t) => wrapText(ctx, t, contentW - 80));
      const boxH = 44 + lines.length * 46;
      ctx.fillStyle = '#FAF7F1';
      ctx.strokeStyle = '#E5D5B2';
      ctx.lineWidth = 2;
      drawRoundedRect(ctx, marginX, curY, contentW, boxH, 14);
      ctx.fill();
      ctx.stroke();
      ctx.textAlign = 'left';
      ctx.fillStyle = '#3E2723';
      let ly = curY + 24;
      lines.forEach((ln) => {
        ctx.fillText(ln, marginX + 36, ly);
        ly += 46;
      });
      curY += boxH + 40;
    }

    // भुगतान के बाद शेष बकाया / एडवांस
    ctx.fillStyle = '#FBF5E6';
    ctx.strokeStyle = '#D4AF37';
    ctx.lineWidth = 2.5;
    drawRoundedRect(ctx, marginX, curY, contentW, 146, 16);
    ctx.fill();
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#795C50';
    ctx.font = `600 29px ${FONT_FAMILY}`;
    ctx.fillText('इस जमा के बाद वर्तमान स्थिति', cx, curY + 26);

    ctx.fillStyle = '#2C1810';
    ctx.font = `700 36px ${FONT_FAMILY}`;
    const balLine = wrapText(ctx, data.balanceSummaryText, contentW - 80)[0] || '₹ 0 (पूरा जमा)';
    ctx.fillText(balLine, cx, curY + 76);

    curY += 188;

    ctx.textAlign = 'center';
    ctx.fillStyle = '#145A39';
    ctx.font = `700 40px ${FONT_FAMILY}`;
    ctx.fillText('भुगतान प्राप्त हुआ, धन्यवाद!', cx, curY);
    if (data.shop.name) {
      ctx.fillStyle = '#5D4037';
      ctx.font = `600 29px ${FONT_FAMILY}`;
      ctx.fillText(wrapText(ctx, `— ${data.shop.name}`, contentW - 100)[0] || '', cx, curY + 62);
    }

    drawFooter(ctx, W, H, marginX, contentW, 'यह एक डिजिटल जमा रसीद है।', `रसीद: ${data.receiptNo}`);
    return canvasListToPdf([canvas], data.filename);
  }

  // 3. ग्राहक की पूरी खाता बही (Multi-page safe Ledger PDF)
  async function generateLedgerPdf(data) {
    await ensureHindiFontsLoaded();
    const W = 1654;
    const H = 2339;
    const marginX = 112;
    const contentW = W - marginX * 2;
    const maxY = H - 210;

    const canvases = [];
    let canvas;
    let ctx;
    let curY;

    const startPage = (isFirst) => {
      canvas = document.createElement('canvas');
      canvas.width = W;
      canvas.height = H;
      ctx = canvas.getContext('2d');
      drawPaperFrame(ctx, W, H);
      canvases.push(canvas);
      if (isFirst) {
        curY = drawShopHeader(ctx, W, data.shop, 'ग्राहक की पूरी खाता बही', '#D4AF37') + 36;
        curY = drawMetaBar(ctx, marginX, contentW, curY, `खाता क्र.: ${data.refNo}`, `रिपोर्ट दिनांक: ${data.dateStr}`);
        curY = drawCustomerCard(ctx, marginX, contentW, curY, data.customer, 'ग्राहक का विवरण');

        // वर्तमान बकाया / एडवांस सारांश बॉक्स
        ctx.fillStyle = '#FBF5E6';
        ctx.strokeStyle = '#C99A2E';
        ctx.lineWidth = 2.5;
        drawRoundedRect(ctx, marginX, curY, contentW, 128, 16);
        ctx.fill();
        ctx.stroke();

        ctx.textAlign = 'left';
        ctx.fillStyle = '#795C50';
        ctx.font = `600 27px ${FONT_FAMILY}`;
        ctx.fillText(`वर्तमान स्थिति (${data.statusLabel}):`, marginX + 34, curY + 20);
        ctx.fillStyle = '#2C1810';
        ctx.font = `700 34px ${FONT_FAMILY}`;
        ctx.fillText(wrapText(ctx, data.balanceSummaryText, contentW - 68)[0] || '₹ 0 (पूरा जमा)', marginX + 34, curY + 64);
        curY += 166;
      } else {
        ctx.textAlign = 'left';
        ctx.fillStyle = '#3E2723';
        ctx.font = `700 32px ${FONT_FAMILY}`;
        ctx.fillText(`${data.customer.name || 'ग्राहक'} — खाता बही (जारी)`, marginX, 118);
        curY = 180;
      }
      drawTableHeader();
    };

    const drawTableHeader = () => {
      ctx.fillStyle = '#3E2723';
      drawRoundedRect(ctx, marginX, curY, contentW, 74, 12);
      ctx.fill();
      ctx.fillStyle = '#FCEAB6';
      ctx.font = `700 25px ${FONT_FAMILY}`;
      ctx.textAlign = 'left';
      ctx.fillText('दिनांक', marginX + 22, curY + 22);
      ctx.fillText('प्रकार', marginX + 210, curY + 22);
      ctx.fillText('विवरण / राशि', marginX + 410, curY + 22);
      ctx.textAlign = 'right';
      ctx.fillText('बाद में शेष', marginX + contentW - 22, curY + 22);
      curY += 80;
    };

    startPage(true);

    const rows = data.rows || [];
    if (rows.length === 0) {
      ctx.textAlign = 'center';
      ctx.fillStyle = '#795C50';
      ctx.font = `500 30px ${FONT_FAMILY}`;
      ctx.fillText('इस खाते में अभी कोई लेनदेन दर्ज नहीं है।', W / 2, curY + 50);
    } else {
      rows.forEach((row, idx) => {
        ctx.font = `600 24px ${FONT_FAMILY}`;
        const detailLines = wrapText(ctx, row.detailText, 530);
        const afterLines = wrapText(ctx, row.afterText, 380);
        const lineCount = Math.max(detailLines.length, afterLines.length, 1);
        const rowH = Math.max(76, 30 + lineCount * 36);

        if (curY + rowH > maxY) {
          drawFooter(ctx, W, H, marginX, contentW, 'डिजिटल खाता बही', `पृष्ठ ${canvases.length}`);
          startPage(false);
        }

        ctx.fillStyle = idx % 2 === 0 ? '#FFFFFF' : '#FCF8EE';
        ctx.fillRect(marginX, curY, contentW, rowH);
        ctx.strokeStyle = '#EADCB7';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(marginX, curY + rowH);
        ctx.lineTo(marginX + contentW, curY + rowH);
        ctx.stroke();

        ctx.textAlign = 'left';
        ctx.fillStyle = '#5D4037';
        ctx.font = `500 24px ${FONT_FAMILY}`;
        ctx.fillText(row.dateStr, marginX + 22, curY + 20);

        ctx.fillStyle = row.typeColor || '#3E2723';
        ctx.font = `700 24px ${FONT_FAMILY}`;
        ctx.fillText(row.typeLabel, marginX + 210, curY + 20);

        ctx.fillStyle = row.reversed ? '#8B7E71' : '#2C1810';
        ctx.font = `600 24px ${FONT_FAMILY}`;
        detailLines.forEach((ln, li) => {
          ctx.fillText(ln, marginX + 410, curY + 20 + li * 34);
        });

        ctx.textAlign = 'right';
        ctx.fillStyle = '#3E2723';
        ctx.font = `600 23px ${FONT_FAMILY}`;
        afterLines.forEach((ln, li) => {
          ctx.fillText(ln, marginX + contentW - 22, curY + 20 + li * 34);
        });

        curY += rowH;
      });
    }

    canvases.forEach((c, idx) => {
      const fctx = c.getContext('2d');
      drawFooter(fctx, W, H, marginX, contentW, 'यह एक डिजिटल ग्राहक खाता बही है।', `पृष्ठ ${idx + 1}/${canvases.length}`);
    });

    return canvasListToPdf(canvases, data.filename);
  }

  window.BakayaPdf = {
    generateReminderPdf,
    generateDepositReceiptPdf,
    generateLedgerPdf
  };
})();
