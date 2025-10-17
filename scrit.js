 const currentUrl = window.location.href;
        
        const qrcode = new QRCode(document.getElementById("qrcode"), {
            text: currentUrl,
            width: 256,
            height: 256,
            colorDark: "#1b5e20",
            colorLight: "#ffffff",
            correctLevel: QRCode.CorrectLevel.H
        });
