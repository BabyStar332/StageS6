#!/usr/bin/env python3
"""
Script d'insertion de données de démonstration pour Family Tracker
Crée des appareils, localisations, zones géofence et notifications
"""

import requests
import json
import sys
import uuid
import random
from datetime import datetime, timedelta

# ============================================
# CONFIGURATION
# ============================================

KEYCLOAK_URL = "http://localhost:8081"
BACKEND_URL = "http://localhost:8080"
REALM = "master"
CLIENT_ID = "family-tracker-app"

ADMIN_USERNAME = "admin"
ADMIN_PASSWORD = "admin"

# ============================================
# DONNÉES DE DÉMONSTRATION
# ============================================

# Données des utilisateurs
USERS = [
    {"firstName": "Jean", "lastName": "Dupont", "email": "jean.dupont@example.com", "password": "password123"},
    {"firstName": "Marie", "lastName": "Martin", "email": "marie.martin@example.com", "password": "password123"},
    {"firstName": "Pierre", "lastName": "Durand", "email": "pierre.durand@example.com", "password": "password123"},
    {"firstName": "Sophie", "lastName": "Lambert", "email": "sophie.lambert@example.com", "password": "password123"}
]

# Données des appareils par utilisateur
DEVICES_PER_USER = [
    [  # Jean Dupont
        {"name": "iPhone 14 Pro", "type": "MOBILE", "battery_level": 85, "status": "ACTIVE"},
        {"name": "Apple Watch", "type": "WEARABLE", "battery_level": 62, "status": "ACTIVE"}
    ],
    [  # Marie Martin
        {"name": "Samsung Galaxy S23", "type": "MOBILE", "battery_level": 45, "status": "ACTIVE"},
        {"name": "iPad Air", "type": "TABLET", "battery_level": 78, "status": "ACTIVE"}
    ],
    [  # Pierre Durand
        {"name": "Google Pixel 7", "type": "MOBILE", "battery_level": 23, "status": "ACTIVE"},
        {"name": "Tesla Model 3", "type": "CAR", "battery_level": 92, "status": "ACTIVE"}
    ],
    [  # Sophie Lambert
        {"name": "Xiaomi Mi 11", "type": "MOBILE", "battery_level": 56, "status": "ACTIVE"},
        {"name": "Samsung Tablet", "type": "TABLET", "battery_level": 34, "status": "ACTIVE"}
    ]
]

# Coordonnées géographiques (Casablanca et région)
LOCATIONS = {
    "Maison": {"latitude": 33.5731, "longitude": -7.5898, "address": "Casablanca Centre"},
    "Travail": {"latitude": 33.5898, "longitude": -7.6125, "address": "Casablanca Quartier d'affaires"},
    "Ecole": {"latitude": 33.5571, "longitude": -7.5642, "address": "Université - Casablanca"},
    "Shopping": {"latitude": 33.5690, "longitude": -7.5965, "address": "Morocco Mall"},
    "Plage": {"latitude": 33.6110, "longitude": -7.6300, "address": "Plage Ain Diab"},
    "Centre ville": {"latitude": 34.0209, "longitude": -6.8416, "address": "Rabat Centre"},
    "Rabat": {"latitude": 34.0209, "longitude": -6.8416, "address": "Rabat"},
    "Marrakech": {"latitude": 31.6295, "longitude": -7.9811, "address": "Marrakech"}
}

# Zones géofence
GEOFENCE_ZONES = [
    {"name": "Maison", "latitude": 33.5731, "longitude": -7.5898, "radiusMeters": 200},
    {"name": "Travail", "latitude": 33.5898, "longitude": -7.6125, "radiusMeters": 300},
    {"name": "Ecole", "latitude": 33.5571, "longitude": -7.5642, "radiusMeters": 150},
    {"name": "Centre ville", "latitude": 33.5950, "longitude": -7.6200, "radiusMeters": 500}
]

# Types de notifications
NOTIFICATION_TYPES = ["LOW_BATTERY", "ZONE_ENTER", "ZONE_EXIT", "DEVICE_OFFLINE", "HIGH_VELOCITY"]

# ============================================
# CLASSE PRINCIPALE
# ============================================

class FamilyTrackerSetup:
    def __init__(self):
        self.access_token = None
        self.user_ids = []
        self.device_ids = []
        self.zone_ids = []
        
    def log(self, message, level="INFO"):
        icons = {"SUCCESS": "✅", "ERROR": "❌", "WARNING": "⚠️", "INFO": "ℹ️"}
        print(f"{icons.get(level, '')} {message}")
    
    def print_section(self, title):
        print("\n" + "="*70)
        print(f" {title}")
        print("="*70)
    
    def get_token(self):
        """Obtenir token Keycloak"""
        url = f"{KEYCLOAK_URL}/realms/{REALM}/protocol/openid-connect/token"
        
        data = {
            "client_id": CLIENT_ID,
            "username": ADMIN_USERNAME,
            "password": ADMIN_PASSWORD,
            "grant_type": "password"
        }
        
        try:
            response = requests.post(url, data=data, timeout=10)
            if response.status_code == 200:
                self.access_token = response.json()["access_token"]
                self.log("Token obtenu avec succès", "SUCCESS")
                return True
            else:
                self.log(f"Erreur authentification: {response.status_code}", "ERROR")
                return False
        except Exception as e:
            self.log(f"Erreur connexion Keycloak: {e}", "ERROR")
            return False
    
    def get_headers(self):
        return {
            "Authorization": f"Bearer {self.access_token}",
            "Content-Type": "application/json"
        }
    
    def create_user(self, user_data):
        """Créer un utilisateur"""
        # Générer un NNI aléatoire
        nni = ''.join([str(random.randint(0, 9)) for _ in range(10)])
        
        full_user_data = {
            "username": user_data["username"],
            "email": user_data["email"],
            "firstName": user_data["firstName"],
            "lastName": user_data["lastName"],
            "password": user_data["password"],
            "nni": nni
        }
        
        response = requests.post(
            f"{BACKEND_URL}/api/users",
            json=full_user_data,
            headers=self.get_headers()
        )
        
        if response.status_code == 201:
            user = response.json()
            user_id = user.get("id")
            self.log(f"Utilisateur créé: {user_data['firstName']} {user_data['lastName']} (ID: {user_id})", "SUCCESS")
            return user_id
        else:
            # Essayer de récupérer l'utilisateur s'il existe déjà
            get_response = requests.get(
                f"{BACKEND_URL}/api/users/username/{user_data['username']}",
                headers=self.get_headers()
            )
            if get_response.status_code == 200:
                user = get_response.json()
                user_id = user.get("id")
                self.log(f"Utilisateur existant récupéré: {user_data['firstName']} {user_data['lastName']} (ID: {user_id})", "INFO")
                return user_id
                
            self.log(f"Erreur création utilisateur: {response.status_code}", "ERROR")
            if response.text:
                print(f"     {response.text[:200]}")
            return None
    
    def create_device(self, device_data, user_id):
        """Créer un appareil"""
        device_data["userId"] = user_id
        device_data["phoneReference"] = f"PHONE_{uuid.uuid4().hex[:8]}"
        
        response = requests.post(
            f"{BACKEND_URL}/api/devices",
            json=device_data,
            headers=self.get_headers()
        )
        
        if response.status_code == 201:
            device = response.json()
            device_id = device.get("id")
            self.log(f"  → Appareil créé: {device_data['name']} (Batterie: {device_data['battery_level']}%)", "SUCCESS")
            return device_id
        else:
            self.log(f"  → Erreur création appareil: {response.status_code}", "ERROR")
            return None
    
    def create_location(self, device_id, location_key):
        """Créer une localisation pour un appareil"""
        location = LOCATIONS.get(location_key, LOCATIONS["Maison"])
        
        response = requests.post(
            f"{BACKEND_URL}/api/locations/record",
            params={
                "deviceId": device_id,
                "latitude": location["latitude"] + random.uniform(-0.002, 0.002),
                "longitude": location["longitude"] + random.uniform(-0.002, 0.002)
            },
            headers=self.get_headers()
        )
        
        return response.status_code in [200, 201]
    
    def create_historical_locations(self, device_id, days_back=7):
        """Créer des localisations historiques"""
        location_keys = list(LOCATIONS.keys())
        success_count = 0
        
        for day in range(days_back):
            for _ in range(random.randint(1, 3)):
                location_key = random.choice(location_keys)
                location = LOCATIONS[location_key]
                
                response = requests.post(
                    f"{BACKEND_URL}/api/locations/record",
                    params={
                        "deviceId": device_id,
                        "latitude": location["latitude"] + random.uniform(-0.005, 0.005),
                        "longitude": location["longitude"] + random.uniform(-0.005, 0.005)
                    },
                    headers=self.get_headers()
                )
                
                if response.status_code in [200, 201]:
                    success_count += 1
        
        if success_count > 0:
            self.log(f"  → {success_count} localisations historiques ajoutées", "INFO")
        return success_count
    
    def create_geofence_zone(self, zone_data, user_id):
        """Créer une zone géofence"""
        zone_data_copy = zone_data.copy()
        zone_data_copy["userId"] = user_id
        
        response = requests.post(
            f"{BACKEND_URL}/api/geofence-zones",
            json=zone_data_copy,
            headers=self.get_headers()
        )
        
        if response.status_code == 201:
            zone = response.json()
            zone_id = zone.get("id")
            self.log(f"Zone géofence créée: {zone_data['name']} (ID: {zone_id})", "SUCCESS")
            return zone_id
        else:
            self.log(f"Erreur création zone: {response.status_code}", "ERROR")
            if response.text:
                print(f"     Détails: {response.text}")
            return None
    
    def update_device_metrics(self, device_id):
        """Mettre à jour les métriques d'un appareil"""
        metrics = {
            "batteryLevel": random.randint(10, 100),
            "online": random.choice([True, False]),
            "gpsSignal": random.choice(["STRONG", "GOOD", "WEAK", "NONE"])
        }
        
        response = requests.put(
            f"{BACKEND_URL}/api/devices/update-metrics/{device_id}",
            json=metrics,
            headers=self.get_headers()
        )
        
        return response.status_code == 200
    
    def run(self):
        """Exécuter le script principal"""
        print("\n" + "="*70)
        print(" 🚀 FAMILY TRACKER - INSERTION DONNÉES DE DÉMONSTRATION")
        print("="*70)
        print(f"📅 Date: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
        
        # 1. Authentification
        self.print_section("🔐 AUTHENTIFICATION")
        if not self.get_token():
            self.log("Impossible de continuer sans authentification", "ERROR")
            sys.exit(1)
        
        # 2. Création des utilisateurs
        self.print_section("👥 CRÉATION DES UTILISATEURS")
        for user_data in USERS:
            username = f"{user_data['firstName'].lower()}.{user_data['lastName'].lower()}"
            
            full_user = {
                "username": username,
                "email": user_data['email'],
                "firstName": user_data['firstName'],
                "lastName": user_data['lastName'],
                "password": user_data.get('password', 'password123')
            }
            
            user_id = self.create_user(full_user)
            if user_id:
                self.user_ids.append(user_id)
        
        # 3. Création des appareils
        self.print_section("📱 CRÉATION DES APPAREILS")
        for i, user_id in enumerate(self.user_ids):
            if i >= len(DEVICES_PER_USER):
                continue
            self.log(f"Appareils pour {USERS[i]['firstName']} {USERS[i]['lastName']}:", "INFO")
            for device_data in DEVICES_PER_USER[i]:
                device_id = self.create_device(device_data.copy(), user_id)
                if device_id:
                    self.device_ids.append({
                        "id": device_id,
                        "user_id": user_id,
                        "name": device_data["name"]
                    })
        
        # 4. Création des zones géofence
        self.print_section("🗺️ CRÉATION DES ZONES GEOFENCE")
        if self.user_ids:
            for zone_data in GEOFENCE_ZONES:
                zone_id = self.create_geofence_zone(zone_data, self.user_ids[0])
                if zone_id:
                    self.zone_ids.append(zone_id)
        
        # 5. Insertion des localisations
        self.print_section("📍 INSERTION DES LOCALISATIONS")
        for device in self.device_ids:
            self.log(f"Localisations pour {device['name']}:", "INFO")
            
            # Localisation actuelle
            for location_key in ["Maison", "Travail", "Shopping"]:
                if location_key in LOCATIONS:
                    self.create_location(device["id"], location_key)
            
            # Localisations historiques
            self.create_historical_locations(device["id"], days_back=5)
        
        # 6. Mise à jour des métriques des appareils
        self.print_section("🔋 MISE À JOUR DES MÉTRIQUES")
        for device in self.device_ids:
            if self.update_device_metrics(device["id"]):
                self.log(f"Métriques mises à jour pour {device['name']}", "SUCCESS")
        
        # 7. Résumé
        self.print_section("📊 RÉSUMÉ")
        print(f"✅ Utilisateurs créés/récupérés: {len(self.user_ids)}")
        print(f"✅ Appareils créés: {len(self.device_ids)}")
        print(f"✅ Zones géofence créées: {len(self.zone_ids)}")
        
        print("\n" + "="*70)
        print("🎉 DONNÉES DE DÉMONSTRATION INSÉRÉES AVEC SUCCÈS !")
        print("="*70)
        
        print("\n📝 Accédez à l'application:")
        print("   🌐 Frontend: http://localhost:4200")
        print("   🔑 Keycloak: http://localhost:8081 (admin/admin)")
        print("   🔧 Backend API: http://localhost:8080")
        
        print("\n👤 Utilisateurs créés (mot de passe: password123):")
        for user in USERS:
            username = f"{user['firstName'].lower()}.{user['lastName'].lower()}"
            print(f"   - {username} ({user['firstName']} {user['lastName']})")

# ============================================
# EXÉCUTION
# ============================================

if __name__ == "__main__":
    setup = FamilyTrackerSetup()
    setup.run()
