(() => {
  const ratios = { portrait: 4 / 5, storefront: 1, square: 1, landscape: 3 / 2, original: null };

  function open(options) {
    return new Promise((resolve, reject) => {
      const source = options && options.src;
      if (!source) { reject(new Error('No image source was selected.')); return; }

      let objectUrl = '';
      const src = source instanceof Blob ? (objectUrl = URL.createObjectURL(source)) : String(source);
      const root = document.createElement('div');
      root.className = 'image-editor-root';
      root.innerHTML = '<div class="image-editor-shade"><section class="image-editor" role="dialog" aria-modal="true" aria-labelledby="imageEditorTitle">' +
        '<header class="image-editor-head"><div><span class="eyebrow">IMAGE EDITOR</span><h2 id="imageEditorTitle">Crop and adjust image</h2><p>Drag the image to choose the crop. Adjust zoom, light and colour, then upload it to your form.</p></div><button type="button" class="icon-button" data-image-editor-close aria-label="Close image editor">×</button></header>' +
        '<div class="image-editor-layout"><div class="image-editor-stage-wrap"><div class="image-editor-stage" data-crop-stage><img data-crop-image alt="Image crop preview" draggable="false"><span class="image-editor-grid" aria-hidden="true"></span></div><div class="image-editor-help">Drag to reposition · Use zoom to crop closer</div></div>' +
        '<div class="image-editor-controls"><label class="field">Crop shape<select data-crop-aspect><option value="storefront">Storefront card · 1:1</option><option value="portrait">Portrait · 4:5</option><option value="square">Square · 1:1</option><option value="landscape">Landscape · 3:2</option><option value="original">Original image shape</option></select></label>' +
        '<label class="image-editor-range">Zoom <output data-zoom-value>1.00×</output><input data-image-zoom type="range" min="1" max="3" step="0.01" value="1"></label>' +
        '<label class="image-editor-range">Brightness <output data-brightness-value>100%</output><input data-image-brightness type="range" min="60" max="140" value="100"></label>' +
        '<label class="image-editor-range">Contrast <output data-contrast-value>100%</output><input data-image-contrast type="range" min="60" max="140" value="100"></label>' +
        '<label class="image-editor-range">Colour <output data-saturation-value>100%</output><input data-image-saturation type="range" min="0" max="180" value="100"></label>' +
        '<p class="image-editor-error" data-image-editor-error role="alert" hidden></p></div></div>' +
        '<footer class="image-editor-actions"><span class="fine-print">The edited image stays in this form until you save the product or category.</span><div><button type="button" class="button" data-image-editor-cancel>Cancel</button><button type="button" class="button primary" data-image-editor-apply disabled>'+ (options && options.editExisting ? 'Apply image edits' : 'Upload image') + '</button></div></footer>' +
        '</section></div>';
      document.body.append(root);

      const stage = root.querySelector('[data-crop-stage]');
      const image = root.querySelector('[data-crop-image]');
      const aspect = root.querySelector('[data-crop-aspect]');
      const zoom = root.querySelector('[data-image-zoom]');
      const brightness = root.querySelector('[data-image-brightness]');
      const contrast = root.querySelector('[data-image-contrast]');
      const saturation = root.querySelector('[data-image-saturation]');
      const error = root.querySelector('[data-image-editor-error]');
      const apply = root.querySelector('[data-image-editor-apply]');
      let settled = false, ready = false, scale = 1, left = 0, top = 0, panX = 0, panY = 0, drag = null;

      let handleResize;
      const finish = value => {
        if (settled) return;
        settled = true;
        if (handleResize) window.removeEventListener('resize', handleResize);
        root.remove();
        if (objectUrl) URL.revokeObjectURL(objectUrl);
        resolve(value);
      };
      const showError = message => { error.textContent = message; error.hidden = false; };
      const ratio = () => ratios[aspect.value] || (image.naturalWidth / image.naturalHeight);
      const updateStageShape = () => { const r = ratio(); stage.style.aspectRatio = String(r); if (ready) layoutImage(true); };
      const layoutImage = resetPan => {
        if (!ready) return;
        const r = ratio();
        const parentWidth = stage.parentElement.getBoundingClientRect().width;
        stage.style.width = Math.max(90, Math.min(560, parentWidth, window.innerHeight * 0.62 * r)) + 'px';
        const box = stage.getBoundingClientRect();
        if (resetPan) { panX = 0; panY = 0; }
        const stageHeight = box.width / r;
        stage.style.height = stageHeight + 'px';
        const actualHeight = stage.getBoundingClientRect().height;
        scale = Math.max(box.width / image.naturalWidth, actualHeight / image.naturalHeight) * Number(zoom.value);
        const width = image.naturalWidth * scale, height = image.naturalHeight * scale;
        left = Math.min(0, Math.max(box.width - width, (box.width - width) / 2 + panX));
        top = Math.min(0, Math.max(actualHeight - height, (actualHeight - height) / 2 + panY));
        image.style.width = width + 'px'; image.style.height = height + 'px';
        image.style.left = left + 'px'; image.style.top = top + 'px';
        image.style.filter = 'brightness(' + brightness.value + '%) contrast(' + contrast.value + '%) saturate(' + saturation.value + '%)';
        root.querySelector('[data-zoom-value]').textContent = Number(zoom.value).toFixed(2) + '×';
        root.querySelector('[data-brightness-value]').textContent = brightness.value + '%';
        root.querySelector('[data-contrast-value]').textContent = contrast.value + '%';
        root.querySelector('[data-saturation-value]').textContent = saturation.value + '%';
      };

      const close = () => finish(null);
      root.querySelector('[data-image-editor-close]').onclick = close;
      root.querySelector('[data-image-editor-cancel]').onclick = close;
      root.querySelector('.image-editor-shade').addEventListener('click', event => { if (event.target === event.currentTarget) close(); });
      aspect.value = options && Object.prototype.hasOwnProperty.call(ratios, options.aspect) ? options.aspect : 'portrait';
      aspect.onchange = updateStageShape;
      [zoom, brightness, contrast, saturation].forEach(control => control.addEventListener('input', () => layoutImage(false)));
      image.onload = () => { ready = true; updateStageShape(); apply.disabled = false; };
      image.onerror = () => { showError('The image could not be opened. Try a JPG, PNG or WebP image and check that the file is not damaged.'); };
      image.src = src;
      if (image.complete && image.naturalWidth) { ready = true; updateStageShape(); apply.disabled = false; }

      stage.addEventListener('pointerdown', event => { if (!ready) return; drag = { x: event.clientX, y: event.clientY, panX, panY }; stage.setPointerCapture(event.pointerId); });
      stage.addEventListener('pointermove', event => { if (!drag) return; panX = drag.panX + event.clientX - drag.x; panY = drag.panY + event.clientY - drag.y; layoutImage(false); });
      ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(type => stage.addEventListener(type, () => { drag = null; }));
      handleResize = () => layoutImage(false);
      window.addEventListener('resize', handleResize);

      apply.onclick = () => {
        if (!ready) return;
        try {
          const box = stage.getBoundingClientRect(), outRatio = ratio();
          const sx = Math.max(0, Math.min(image.naturalWidth, -left / scale));
          const sy = Math.max(0, Math.min(image.naturalHeight, -top / scale));
          const sw = Math.min(image.naturalWidth - sx, box.width / scale);
          const sh = Math.min(image.naturalHeight - sy, box.height / scale);
          let outWidth = Math.min(1400, Math.max(1, Math.round(sw)));
          let outHeight = Math.max(1, Math.round(outWidth / outRatio));
          if (outHeight > 1400) { outHeight = 1400; outWidth = Math.max(1, Math.round(outHeight * outRatio)); }
          const canvas = document.createElement('canvas'); canvas.width = outWidth; canvas.height = outHeight;
          const context = canvas.getContext('2d');
          if (!context) throw new Error('Your browser could not create the edited image. Try a smaller image or another browser.');
          context.fillStyle = '#ffffff'; context.fillRect(0, 0, outWidth, outHeight);
          context.filter = 'brightness(' + brightness.value + '%) contrast(' + contrast.value + '%) saturate(' + saturation.value + '%)';
          context.drawImage(image, sx, sy, sw, sh, 0, 0, outWidth, outHeight);
          const edited = canvas.toDataURL('image/jpeg', 0.8);
          if (!edited || edited.length < 100) throw new Error('The browser could not prepare this image. Try another image file.');
          finish(edited);
        } catch (cause) {
          const detail = cause && cause.message ? cause.message : '';
          const localFileCanvasBlocked = location.protocol === 'file:' && (cause && cause.name === 'SecurityError' || /tainted canvas|toDataURL/i.test(detail));
          showError(localFileCanvasBlocked
            ? 'Browser security blocks editing bundled images when Admin is opened as a file. Run outputs/start-local-preview.bat, then use http://127.0.0.1:4173/admin.html.'
            : detail || 'Image editing failed. Try a smaller JPG or PNG image.');
        }
      };
    });
  }

  window.KaranImageEditor = { open };
})();
