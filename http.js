const http = require('http');

for (let i = 0; i < 10; i++) {
    http.get('http://localhost:4000/products', (res) => {});
}

