document.getElementById('sellerlogin').addEventListener('click', function() {
    const sellerUsername = document.getElementById('sellerUsername').value.trim();
    const sellerPassword = document.getElementById('sellerPassword').value.trim();

    if (sellerUsername === '' || sellerPassword === '') {
        alert('Please enter both username and password for Employee Login.');
    } else {
        window.location.href = 'index1.html';
    }
});
document.getElementById('buyerlogin').addEventListener('click', function() {
    const buyerUsername = document.getElementById('buyerUsername').value.trim();
    const buyerPassword = document.getElementById('buyerPassword').value.trim();

    if (buyerUsername === '' || buyerPassword === '') {
        alert('Please enter both username and password for Customer Login.');
    } else {
        window.location.href = 'index2.html';
    }
});