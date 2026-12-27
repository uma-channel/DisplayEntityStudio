document.querySelectorAll('[data-copy]').forEach(function (button) {
  var label = button.textContent;

  button.addEventListener('click', function () {
    navigator.clipboard.writeText(button.dataset.copy).then(function () {
      button.textContent = 'コピーしました';
    }, function () {
      button.textContent = 'コピーできませんでした';
    }).finally(function () {
      setTimeout(function () {
        button.textContent = label;
      }, 1500);
    });
  });
});

var downloadButton = document.querySelector('[data-file]');

if (downloadButton) {
  var status = document.getElementById('status');
  var folder = downloadButton.dataset.folder || './file/';

  var setStatus = function (text, type) {
    status.textContent = text;
    status.className = type ? 'status ' + type : 'status';
  };

  downloadButton.addEventListener('click', async function () {
    var fileName = downloadButton.dataset.file;
    var path = folder + fileName;

    downloadButton.disabled = true;
    setStatus(fileName + ' を取得しています…');

    try {
      var response = await fetch(path);

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('ファイルが見つかりません (' + path + ')');
        }
        throw new Error('HTTP ' + response.status + ' ' + response.statusText);
      }

      var blob = await response.blob();
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');

      link.href = url;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      setStatus('ダウンロードが完了しました。', 'ok');
    } catch (error) {
      setStatus('ダウンロードに失敗しました: ' + error.message, 'error');
    } finally {
      downloadButton.disabled = false;
    }
  });
}
