// Toggle password visibility untuk sign in
function togglePassword() {
    const passwordInput = document.getElementById('loginPassword');
    const eyeIcon = document.getElementById('eyeIcon');
    
    if (passwordInput && passwordInput.type === 'password') {
        passwordInput.type = 'text';
        eyeIcon.textContent = '👁️‍🗨️';
    } else if (passwordInput) {
        passwordInput.type = 'password';
        eyeIcon.textContent = '👁️';
    }
}

// Handle login
function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    if (!email || !password) {
        alert('Mohon isi semua field dengan benar!');
        return;
    }
    
    // Cek apakah akun sudah terdaftar
    const savedEmail = localStorage.getItem('registeredEmail');
    const savedPassword = localStorage.getItem('registeredPassword');
    
    if (!savedEmail || !savedPassword) {
        alert('❌ Akun belum terdaftar!\n\nSilakan Sign Up terlebih dahulu.');
        window.location.href = 'signup.html';
        return;
    }
    
    // Validasi email dan password
    if (email !== savedEmail || password !== savedPassword) {
        alert('❌ Email atau password salah!\n\nSilakan coba lagi.');
        return;
    }
    
    // Login berhasil
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('userEmail', email);
    
    // Cek apakah sudah punya saldo
    const availableCash = localStorage.getItem('availableCash');
    if (!availableCash) {
        localStorage.setItem('availableCash', '0');
        localStorage.setItem('userHoldings', '{}');
    }
    
    alert(`✅ Login berhasil!\n\nSelamat datang kembali!\nEmail: ${email}`);
    
    // Redirect ke market
    window.location.href = 'market.html';
}

// Toggle password visibility untuk sign up
function toggleSignupPassword() {
    const passwordInput = document.getElementById('signupPassword');
    const eyeIcon = document.getElementById('eyeIcon2');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        eyeIcon.textContent = '👁️‍🗨️';
    } else {
        passwordInput.type = 'password';
        eyeIcon.textContent = '👁️';
    }
}

// Show signup form
function showSignup() {
    document.getElementById('signinForm').classList.add('hidden');
    document.getElementById('signupForm').classList.remove('hidden');
}

// Show signin form
function showSignin() {
    document.getElementById('signupForm').classList.add('hidden');
    document.getElementById('signinForm').classList.remove('hidden');
    return false;
}

// Create illustration placeholder
window.addEventListener('load', () => {
    const illustration = document.getElementById('illustration');
    if (!illustration.src || illustration.src.includes('trading-illustration.png')) {
        // Create SVG illustration
        const svg = `
            <svg width="550" height="400" viewBox="0 0 550 400" xmlns="http://www.w3.org/2000/svg">
                <!-- Background rectangles -->
                <rect x="50" y="40" width="140" height="160" fill="#9b8fc4" opacity="0.5" rx="10"/>
                <rect x="360" y="80" width="140" height="140" fill="#c48fb8" opacity="0.5" rx="10"/>
                
                <!-- Green chart line (uptrend) -->
                <polyline points="40,220 90,190 140,160 190,180 240,140 290,155 340,120 390,145 440,110 490,130" 
                    fill="none" stroke="#4ade80" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
                
                <!-- Red chart line (downtrend) -->
                <polyline points="40,270 90,260 140,280 190,255 240,290 290,270 340,300 390,280 440,310 490,295" 
                    fill="none" stroke="#ef4444" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
                
                <!-- Bitcoin coin with shadow -->
                <circle cx="275" cy="90" r="45" fill="#f7931a" opacity="0.3"/>
                <circle cx="270" cy="85" r="45" fill="#f7931a"/>
                <text x="270" y="105" font-size="48" fill="white" text-anchor="middle" font-weight="bold">₿</text>
                
                <!-- Ethereum diamond -->
                <path d="M 430 240 L 460 280 L 430 320 L 400 280 Z" fill="#627eea" opacity="0.8"/>
                
                <!-- Yellow dot decoration -->
                <circle cx="490" cy="260" r="12" fill="#fbbf24"/>
                
                <!-- Person - Head -->
                <circle cx="275" cy="300" r="28" fill="#fbbf24"/>
                
                <!-- Person - Body -->
                <rect x="247" y="328" width="56" height="42" fill="#3b82f6" rx="8"/>
                
                <!-- Laptop -->
                <rect x="210" y="370" width="130" height="5" fill="#334155" rx="2"/>
                <rect x="200" y="340" width="150" height="30" fill="#1e293b" rx="3"/>
                <rect x="205" y="343" width="140" height="24" fill="#0ea5e9"/>
                
                <!-- Chart on laptop screen -->
                <polyline points="210,355 230,350 250,360 270,352 290,358 310,350 330,355" 
                    fill="none" stroke="#4ade80" stroke-width="2"/>
                
                <!-- Money stack -->
                <g transform="translate(380, 340)">
                    <rect x="0" y="0" width="70" height="12" fill="#10b981" rx="3"/>
                    <rect x="0" y="16" width="70" height="12" fill="#10b981" rx="3"/>
                    <rect x="0" y="32" width="70" height="12" fill="#10b981" rx="3"/>
                    <text x="35" y="25" font-size="20" fill="white" text-anchor="middle" font-weight="bold">$</text>
                </g>
                
                <!-- SELL button -->
                <g transform="translate(90, 340)">
                    <rect x="0" y="0" width="75" height="32" fill="#ef4444" rx="6"/>
                    <text x="37.5" y="21" font-size="15" fill="white" text-anchor="middle" font-weight="bold">SELL</text>
                </g>
                
                <!-- BUY button -->
                <g transform="translate(360, 370)">
                    <rect x="0" y="0" width="75" height="32" fill="#10b981" rx="6"/>
                    <text x="37.5" y="21" font-size="15" fill="white" text-anchor="middle" font-weight="bold">BUY</text>
                </g>
                
                <!-- Decorative elements -->
                <circle cx="80" cy="150" r="8" fill="#10b981" opacity="0.6"/>
                <circle cx="470" cy="60" r="10" fill="#fbbf24" opacity="0.6"/>
                
                <!-- Small chart bars background -->
                <rect x="50" y="320" width="8" height="30" fill="#4ade80" opacity="0.4" rx="2"/>
                <rect x="62" y="310" width="8" height="40" fill="#4ade80" opacity="0.4" rx="2"/>
                <rect x="74" y="325" width="8" height="25" fill="#4ade80" opacity="0.4" rx="2"/>
            </svg>
        `;
        illustration.outerHTML = svg;
    }
});
