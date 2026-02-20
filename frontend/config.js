const API_BASE = (window.location.protocol === 'file:' || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
    ? 'http://localhost:5000/api'
    : '/api';

window.API_BASE = API_BASE;
console.log('API Base URL set to:', API_BASE);
