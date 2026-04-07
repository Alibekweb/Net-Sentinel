async function scanNetwork() {
    const btn = document.getElementById('scan-btn');
    const light = document.getElementById('status-light');
    const fill = document.getElementById('progress-fill');
    
    btn.disabled = true;
    btn.innerText = "SKANERLANMOQDA...";
    fill.style.width = "100%";
    
    try {
        // IP API dan ma'lumot olish
        const response = await fetch('https://ipapi.co/json/');
        const data = await response.json();

        // Ma'lumotlarni interfeysga chiqarish
        setTimeout(() => {
            document.getElementById('ip-address').innerText = data.ip;
            document.getElementById('location').innerText = `${data.city}, ${data.country_name}`;
            document.getElementById('isp').innerText = data.org;
            document.getElementById('version').innerText = data.version + " (" + (data.asn || 'N/A') + ")";
            document.getElementById('security').innerText = "HIMOYaLANGAN";
            
            light.classList.add('status-online');
            btn.disabled = false;
            btn.innerText = "QAYTA SKANERLASH";
            
            // Simulyatsiya: trafik miqdori
            document.getElementById('traffic-count').innerText = Math.floor(Math.random() * 500);
        }, 2000);

    } catch (error) {
        document.getElementById('ip-address').innerText = "XATOLIK!";
        btn.disabled = false;
    }
}

// Sahifa yuklanganda avtomatik skanerlash
window.onload = scanNetwork;