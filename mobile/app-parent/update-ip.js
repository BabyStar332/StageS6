const fs = require('fs');
const os = require('os');
const path = require('path');

// 1. Trouver l'IP locale du PC (Wi-Fi)
function getLocalIp() {
    const interfaces = os.networkInterfaces();
    for (const name of Object.keys(interfaces)) {
        // Ignorer les interfaces virtuelles connues
        if (name.toLowerCase().includes('virtual') || name.toLowerCase().includes('vbox') || name.toLowerCase().includes('vmnet')) {
            continue;
        }

        for (const iface of interfaces[name]) {
            if (iface.family === 'IPv4' && !iface.internal) {
                // On évite les plages typiques des VM
                if (iface.address.startsWith('192.168.56.') || iface.address.startsWith('192.168.163.')) {
                    continue;
                }
                
                if (iface.address.startsWith('192.168.') || iface.address.startsWith('10.') || iface.address.startsWith('172.')) {
                    return iface.address;
                }
            }
        }
    }
    return '127.0.0.1'; // Par défaut
}

const ip = getLocalIp();
const envPath = path.join(__dirname, 'src', 'environments', 'environment.ts');

console.log(`📡 IP détectée : ${ip}`);

// 2. Préparer le nouveau contenu
const content = `export const environment = {
  production: false,
  apiUrl: 'http://${ip}:8080/api',
  keycloakUrl: 'http://${ip}:8081/realms/master/protocol/openid-connect/token',
  clientId: 'family-tracker-app',
  clientSecret: 'cW9EYoWO4fMXqIi5ITNFXOsgoATVgHYE'
};
`;

// 3. Écrire dans le fichier
fs.writeFileSync(envPath, content);
console.log(`✅ environment.ts mis à jour avec l'IP ${ip}`);
