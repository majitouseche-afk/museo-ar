document.getElementById('nfc-btn').addEventListener('click', async () => {
  if ('NDEFReader' in window) {
    try {
      const ndef = new NDEFReader();
      await ndef.scan();
      document.getElementById('ar-content').innerText = 'Acerca tu dispositivo a un tag NFC...';
      ndef.onreading = event => {
        const decoder = new TextDecoder();
        let tagContent = '';
        for (const record of event.message.records) {
          tagContent += decoder.decode(record.data).trim();
        }
        document.getElementById('ar-content').style.display = 'none';
        document.getElementById('nfc-btn').style.display = 'none';
        document.getElementById('ar-experience').style.display = 'block';

        // Mostrar experiencia diferente según el tag NFC
        if (tagContent === 'obra1') {
          document.getElementById('ar-experience').innerHTML = `
            <iframe src="mattercraft_obra1.html" width="100%" height="700" style="border:none;"></iframe>
          `;
        } else if (tagContent === 'obra2') {
          document.getElementById('ar-experience').innerHTML = `
            <iframe src="mattercraft_obra2.html" width="100%" height="700" style="border:none;"></iframe>
          `;
        } else if (tagContent === 'obra3') {
          document.getElementById('ar-experience').innerHTML = `
            <iframe src="mattercraft_obra3.html" width="100%" height="700" style="border:none;"></iframe>
          `;
        } else {
          document.getElementById('ar-experience').innerHTML = `<p>Tag NFC no reconocido. Intenta con otro tag.</p>`;
        }
      };
      ndef.onreadingerror = () => {
        document.getElementById('ar-content').innerText = 'No se pudo leer el tag NFC. Intenta de nuevo.';
      };
    } catch (error) {
      document.getElementById('ar-content').innerText = 'Error al acceder al lector NFC: ' + error;
    }
  } else {
    document.getElementById('ar-content').innerText = 'Web NFC no es compatible con este navegador.';
  }
});