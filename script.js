document.getElementById('checkButton').addEventListener('click', function() {
    const url = document.getElementById('urlInput').value;
    fetch(`/check?url=${encodeURIComponent(url)}`)
        .then(response => response.json())
        .then(data => {
            const resultDiv = document.getElementById('result');
            if (data.isDown) {
                resultDiv.innerHTML = `<p>The website <strong>${url}</strong> is down.</p>`;
                resultDiv.style.color = 'red';
            } else {
                resultDiv.innerHTML = `<p>The website <strong>${url}</strong> is up.</p>`;
                resultDiv.style.color = 'green';
            }
        })
        .catch(error => {
            console.error('Error:', error);
        });
});
