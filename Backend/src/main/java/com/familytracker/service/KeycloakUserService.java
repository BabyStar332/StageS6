package com.familytracker.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.*;
import java.util.stream.Collectors;

@Service
public class KeycloakUserService {

    private static final Logger logger = LoggerFactory.getLogger(KeycloakUserService.class);

    @Value("${keycloak.auth-server-url:http://localhost:8081}")
    private String keycloakUrl;

    @Value("${keycloak.realm:master}")
    private String realm;

    @Value("${keycloak.resource:family-tracker-app}")
    private String clientId;

    @Value("${keycloak.credentials.secret:}")
    private String clientSecret;

    // Variables configurables pour l'admin
    @Value("${keycloak.admin.username:admin}")
    private String adminUsername;

    @Value("${keycloak.admin.password:admin}")
    private String adminPassword;

    private String adminToken;
    private long tokenExpiry;

    private final RestTemplate restTemplate = new RestTemplate();

    // ============================================
    // GESTION DU TOKEN ADMIN
    // ============================================

    private String getAdminToken() {
        if (adminToken != null && System.currentTimeMillis() < tokenExpiry) {
            return adminToken;
        }

        String tokenUrl = keycloakUrl + "/realms/master/protocol/openid-connect/token";
        
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_FORM_URLENCODED);
        
        String body = String.format("client_id=admin-cli&grant_type=password&username=%s&password=%s", 
            adminUsername, adminPassword);
        
        HttpEntity<String> request = new HttpEntity<>(body, headers);
        
        try {
            logger.debug("Tentative d'obtention du token admin depuis: {}", tokenUrl);
            logger.debug("Utilisation des identifiants: {} / ***", adminUsername);
            
            ResponseEntity<Map> response = restTemplate.exchange(tokenUrl, HttpMethod.POST, request, Map.class);
            
            if (response.getStatusCode() == HttpStatus.OK && response.getBody() != null) {
                Map<String, Object> tokenData = response.getBody();
                adminToken = (String) tokenData.get("access_token");
                int expiresIn = (int) tokenData.get("expires_in");
                tokenExpiry = System.currentTimeMillis() + (expiresIn - 10) * 1000L;
                logger.info("✅ Token admin obtenu, expire dans {}s", expiresIn);
                return adminToken;
            }
        } catch (Exception e) {
            logger.error("❌ Erreur lors de l'obtention du token admin: {}", e.getMessage());
        }
        
        throw new RuntimeException("Impossible d'obtenir le token admin Keycloak");
    }

    private HttpHeaders getAdminHeaders() {
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.setBearerAuth(getAdminToken());
        return headers;
    }

    // ============================================
    // CRUD UTILISATEURS
    // ============================================

    public List<Map<String, Object>> getAllUsers(String search, int first, int max) {
        try {
            String url = keycloakUrl + "/admin/realms/" + realm + "/users";
            
            if (search != null && !search.isEmpty()) {
                url += "?search=" + search;
            } else {
                url += "?first=" + first + "&max=" + max;
            }
            
            logger.debug("Récupération des utilisateurs depuis: {}", url);
            
            HttpEntity<Void> request = new HttpEntity<>(getAdminHeaders());
            ResponseEntity<List> response = restTemplate.exchange(url, HttpMethod.GET, request, List.class);
            
            if (response.getStatusCode() == HttpStatus.OK && response.getBody() != null) {
                List<Map<String, Object>> users = new ArrayList<>();
                for (Object user : response.getBody()) {
                    users.add(simplifyUserData((Map<String, Object>) user));
                }
                logger.info("✅ {} utilisateurs récupérés", users.size());
                return users;
            }
            
            logger.warn("Aucun utilisateur trouvé");
            return new ArrayList<>();
        } catch (Exception e) {
            logger.error("❌ Erreur lors de la récupération des utilisateurs: {}", e.getMessage());
            return new ArrayList<>();
        }
    }

    public Map<String, Object> getUserById(String userId) {
        try {
            String url = keycloakUrl + "/admin/realms/" + realm + "/users/" + userId;
            
            HttpEntity<Void> request = new HttpEntity<>(getAdminHeaders());
            ResponseEntity<Map> response = restTemplate.exchange(url, HttpMethod.GET, request, Map.class);
            
            if (response.getStatusCode() == HttpStatus.OK && response.getBody() != null) {
                return simplifyUserData(response.getBody());
            }
            return null;
        } catch (Exception e) {
            logger.error("❌ Erreur lors de la récupération de l'utilisateur {}: {}", userId, e.getMessage());
            return null;
        }
    }

    public Map<String, Object> getUserByUsername(String username) {
        try {
            String url = keycloakUrl + "/admin/realms/" + realm + "/users?username=" + username;
            
            HttpEntity<Void> request = new HttpEntity<>(getAdminHeaders());
            ResponseEntity<List> response = restTemplate.exchange(url, HttpMethod.GET, request, List.class);
            
            if (response.getStatusCode() == HttpStatus.OK && response.getBody() != null && !response.getBody().isEmpty()) {
                return simplifyUserData((Map<String, Object>) response.getBody().get(0));
            }
            return null;
        } catch (Exception e) {
            logger.error("❌ Erreur lors de la récupération de l'utilisateur par username {}: {}", username, e.getMessage());
            return null;
        }
    }

    public Map<String, Object> getUserByEmail(String email) {
        try {
            String url = keycloakUrl + "/admin/realms/" + realm + "/users?email=" + email;
            
            HttpEntity<Void> request = new HttpEntity<>(getAdminHeaders());
            ResponseEntity<List> response = restTemplate.exchange(url, HttpMethod.GET, request, List.class);
            
            if (response.getStatusCode() == HttpStatus.OK && response.getBody() != null && !response.getBody().isEmpty()) {
                return simplifyUserData((Map<String, Object>) response.getBody().get(0));
            }
            return null;
        } catch (Exception e) {
            logger.error("❌ Erreur lors de la récupération de l'utilisateur par email {}: {}", email, e.getMessage());
            return null;
        }
    }

    public Map<String, Object> createUser(Map<String, Object> userData) {
        try {
            String url = keycloakUrl + "/admin/realms/" + realm + "/users";
            
            Map<String, Object> user = new HashMap<>();
            user.put("username", userData.get("username"));
            user.put("email", userData.get("email"));
            user.put("firstName", userData.getOrDefault("firstName", ""));
            user.put("lastName", userData.getOrDefault("lastName", ""));
            user.put("enabled", true);
            
            // ✅ Ajouter le NNI si présent (utilise "NNI" en majuscules comme dans Keycloak)
            if (userData.containsKey("nni") && userData.get("nni") != null && !userData.get("nni").toString().isEmpty()) {
                Map<String, List<String>> attributes = new HashMap<>();
                attributes.put("NNI", List.of(userData.get("nni").toString()));
                user.put("attributes", attributes);
                logger.info("📝 Création utilisateur avec NNI: {}", userData.get("nni"));
            }
            
            // Ajouter les credentials si fournis
            if (userData.containsKey("password")) {
                List<Map<String, Object>> credentials = new ArrayList<>();
                Map<String, Object> credential = new HashMap<>();
                credential.put("type", "password");
                credential.put("value", userData.get("password"));
                credential.put("temporary", userData.getOrDefault("temporary", false));
                credentials.add(credential);
                user.put("credentials", credentials);
            }
            
            HttpEntity<Map> request = new HttpEntity<>(user, getAdminHeaders());
            ResponseEntity<Map> response = restTemplate.exchange(url, HttpMethod.POST, request, Map.class);
            
            if (response.getStatusCode() == HttpStatus.CREATED) {
                String location = response.getHeaders().getFirst("Location");
                if (location != null) {
                    String userId = location.substring(location.lastIndexOf('/') + 1);
                    logger.info("✅ Utilisateur créé avec ID: {}", userId);
                    return getUserById(userId);
                }
            }
            return null;
        } catch (Exception e) {
            logger.error("❌ Erreur lors de la création de l'utilisateur: {}", e.getMessage());
            return null;
        }
    }

    public Map<String, Object> updateUser(String userId, Map<String, Object> userData) {
        try {
            String url = keycloakUrl + "/admin/realms/" + realm + "/users/" + userId;
            
            Map<String, Object> user = new HashMap<>();
            if (userData.containsKey("firstName")) user.put("firstName", userData.get("firstName"));
            if (userData.containsKey("lastName")) user.put("lastName", userData.get("lastName"));
            if (userData.containsKey("email")) user.put("email", userData.get("email"));
            if (userData.containsKey("enabled")) user.put("enabled", userData.get("enabled"));
            
            // ✅ Mettre à jour le NNI si présent (utilise "NNI" en majuscules)
            if (userData.containsKey("nni")) {
                Map<String, List<String>> attributes = new HashMap<>();
                String nniValue = userData.get("nni") != null ? userData.get("nni").toString() : "";
                if (!nniValue.isEmpty()) {
                    attributes.put("NNI", List.of(nniValue));
                    user.put("attributes", attributes);
                    logger.info("📝 Mise à jour NNI pour utilisateur {}: {}", userId, nniValue);
                }
            }
            
            HttpEntity<Map> request = new HttpEntity<>(user, getAdminHeaders());
            ResponseEntity<Void> response = restTemplate.exchange(url, HttpMethod.PUT, request, Void.class);
            
            if (response.getStatusCode() == HttpStatus.NO_CONTENT) {
                logger.info("✅ Utilisateur {} mis à jour", userId);
                return getUserById(userId);
            }
            return null;
        } catch (Exception e) {
            logger.error("❌ Erreur lors de la mise à jour de l'utilisateur {}: {}", userId, e.getMessage());
            return null;
        }
    }

    public boolean deleteUser(String userId) {
        try {
            String url = keycloakUrl + "/admin/realms/" + realm + "/users/" + userId;
            
            HttpEntity<Void> request = new HttpEntity<>(getAdminHeaders());
            ResponseEntity<Void> response = restTemplate.exchange(url, HttpMethod.DELETE, request, Void.class);
            
            boolean success = response.getStatusCode() == HttpStatus.NO_CONTENT;
            if (success) {
                logger.info("✅ Utilisateur {} supprimé", userId);
            }
            return success;
        } catch (Exception e) {
            logger.error("❌ Erreur lors de la suppression de l'utilisateur {}: {}", userId, e.getMessage());
            return false;
        }
    }

    // ============================================
    // GESTION DU NNI (Numéro National d'Identification)
    // ============================================
    
    /**
     * Récupérer le NNI d'un utilisateur
     */
    public String getUserNni(String userId) {
        Map<String, Object> user = getUserById(userId);
        if (user != null && user.containsKey("nni")) {
            return (String) user.get("nni");
        }
        return null;
    }
    
    /**
     * Récupérer le NNI à partir du token JWT
     */
    public String getNniFromToken(Map<String, Object> tokenAttributes) {
        if (tokenAttributes != null && tokenAttributes.containsKey("NNI")) {
            Object nni = tokenAttributes.get("NNI");
            if (nni instanceof String) {
                return (String) nni;
            } else if (nni instanceof List) {
                List<?> nniList = (List<?>) nni;
                if (!nniList.isEmpty()) {
                    return nniList.get(0).toString();
                }
            }
        }
        return null;
    }
    
    /**
     * Mettre à jour le NNI d'un utilisateur
     */
    public boolean updateUserNni(String userId, String nni) {
        try {
            String url = keycloakUrl + "/admin/realms/" + realm + "/users/" + userId;
            
            Map<String, List<String>> attributes = new HashMap<>();
            if (nni != null && !nni.isEmpty()) {
                attributes.put("NNI", List.of(nni));
            } else {
                attributes.put("NNI", List.of(""));
            }
            
            Map<String, Object> user = new HashMap<>();
            user.put("attributes", attributes);
            
            HttpEntity<Map> request = new HttpEntity<>(user, getAdminHeaders());
            ResponseEntity<Void> response = restTemplate.exchange(url, HttpMethod.PUT, request, Void.class);
            
            boolean success = response.getStatusCode() == HttpStatus.NO_CONTENT;
            if (success) {
                logger.info("✅ NNI mis à jour pour l'utilisateur {}: {}", userId, nni);
            }
            return success;
        } catch (Exception e) {
            logger.error("❌ Erreur lors de la mise à jour du NNI pour {}: {}", userId, e.getMessage());
            return false;
        }
    }
    
    /**
     * Supprimer le NNI d'un utilisateur
     */
    public boolean removeUserNni(String userId) {
        return updateUserNni(userId, null);
    }
    
    /**
     * Rechercher un utilisateur par son NNI
     */
    public Map<String, Object> getUserByNni(String nni) {
        try {
            // Méthode 1: Utiliser la recherche par attribut
            String url = keycloakUrl + "/admin/realms/" + realm + "/users?q=NNI:" + nni;
            
            HttpEntity<Void> request = new HttpEntity<>(getAdminHeaders());
            ResponseEntity<List> response = restTemplate.exchange(url, HttpMethod.GET, request, List.class);
            
            if (response.getStatusCode() == HttpStatus.OK && response.getBody() != null && !response.getBody().isEmpty()) {
                return simplifyUserData((Map<String, Object>) response.getBody().get(0));
            }
            
            // Méthode 2: Recherche élargie si la première ne donne rien
            url = keycloakUrl + "/admin/realms/" + realm + "/users?search=" + nni;
            response = restTemplate.exchange(url, HttpMethod.GET, request, List.class);
            
            if (response.getStatusCode() == HttpStatus.OK && response.getBody() != null) {
                for (Object obj : response.getBody()) {
                    Map<String, Object> user = (Map<String, Object>) obj;
                    if (user.containsKey("attributes")) {
                        @SuppressWarnings("unchecked")
                        Map<String, Object> attributes = (Map<String, Object>) user.get("attributes");
                        if (attributes != null && attributes.containsKey("NNI")) {
                            Object userNni = attributes.get("NNI");
                            if (userNni instanceof List) {
                                List<?> nniList = (List<?>) userNni;
                                if (!nniList.isEmpty() && nni.equals(nniList.get(0).toString())) {
                                    return simplifyUserData(user);
                                }
                            } else if (userNni instanceof String && nni.equals(userNni)) {
                                return simplifyUserData(user);
                            }
                        }
                    }
                }
            }
            
            return null;
        } catch (Exception e) {
            logger.error("❌ Erreur lors de la recherche d'utilisateur par NNI {}: {}", nni, e.getMessage());
            return null;
        }
    }
    
    /**
     * Rechercher des utilisateurs par NNI (recherche partielle)
     */
    public List<Map<String, Object>> searchUsersByNni(String nniPattern) {
        try {
            // Récupérer tous les utilisateurs (limité à 1000 pour performance)
            String url = keycloakUrl + "/admin/realms/" + realm + "/users?first=0&max=1000";
            
            HttpEntity<Void> request = new HttpEntity<>(getAdminHeaders());
            ResponseEntity<List> response = restTemplate.exchange(url, HttpMethod.GET, request, List.class);
            
            if (response.getStatusCode() == HttpStatus.OK && response.getBody() != null) {
                List<Map<String, Object>> matchedUsers = new ArrayList<>();
                for (Object obj : response.getBody()) {
                    Map<String, Object> user = (Map<String, Object>) obj;
                    Map<String, Object> simplifiedUser = simplifyUserData(user);
                    String userNni = (String) simplifiedUser.get("nni");
                    if (userNni != null && userNni.contains(nniPattern)) {
                        matchedUsers.add(simplifiedUser);
                    }
                }
                logger.info("🔍 {} utilisateurs trouvés avec NNI contenant '{}'", matchedUsers.size(), nniPattern);
                return matchedUsers;
            }
            return new ArrayList<>();
        } catch (Exception e) {
            logger.error("❌ Erreur lors de la recherche d'utilisateurs par NNI {}: {}", nniPattern, e.getMessage());
            return new ArrayList<>();
        }
    }
    
    /**
     * Vérifier si un NNI existe déjà
     */
    public boolean existsByNni(String nni) {
        Map<String, Object> user = getUserByNni(nni);
        boolean exists = user != null;
        if (exists) {
            logger.debug("NNI {} existe déjà pour l'utilisateur {}", nni, user.get("username"));
        }
        return exists;
    }
    
    /**
     * Valider le format du NNI (exemple: 10 chiffres)
     */
    public boolean isValidNni(String nni) {
        if (nni == null || nni.isEmpty()) {
            return false;
        }
        // Format: 10 chiffres (exemple: 0889207343)
        return nni.matches("\\d{10}");
    }
    
    /**
     * Normaliser le NNI (supprimer les espaces, etc.)
     */
    public String normalizeNni(String nni) {
        if (nni == null) return null;
        return nni.trim().replaceAll("\\s+", "");
    }

    // ============================================
    // GESTION DES RÔLES
    // ============================================

    public List<String> getUserRoles(String userId) {
        try {
            String url = keycloakUrl + "/admin/realms/" + realm + "/users/" + userId + "/role-mappings/realm";
            
            HttpEntity<Void> request = new HttpEntity<>(getAdminHeaders());
            ResponseEntity<List> response = restTemplate.exchange(url, HttpMethod.GET, request, List.class);
            
            if (response.getStatusCode() == HttpStatus.OK && response.getBody() != null) {
                List<Map<String, Object>> roles = response.getBody();
                return roles.stream()
                    .map(role -> (String) role.get("name"))
                    .collect(Collectors.toList());
            }
            return new ArrayList<>();
        } catch (Exception e) {
            logger.error("❌ Erreur lors de la récupération des rôles pour {}: {}", userId, e.getMessage());
            return new ArrayList<>();
        }
    }

    public List<Map<String, Object>> getUsersByRole(String roleName) {
        try {
            String url = keycloakUrl + "/admin/realms/" + realm + "/roles/" + roleName + "/users";
            
            HttpEntity<Void> request = new HttpEntity<>(getAdminHeaders());
            ResponseEntity<List> response = restTemplate.exchange(url, HttpMethod.GET, request, List.class);
            
            if (response.getStatusCode() == HttpStatus.OK && response.getBody() != null) {
                List<Map<String, Object>> users = new ArrayList<>();
                for (Object user : response.getBody()) {
                    users.add(simplifyUserData((Map<String, Object>) user));
                }
                return users;
            }
            return new ArrayList<>();
        } catch (Exception e) {
            logger.error("❌ Erreur lors de la récupération des utilisateurs par rôle {}: {}", roleName, e.getMessage());
            return new ArrayList<>();
        }
    }

    public boolean addUserRole(String userId, String roleName) {
        try {
            String url = keycloakUrl + "/admin/realms/" + realm + "/users/" + userId + "/role-mappings/realm";
            
            // Récupérer le rôle
            String roleUrl = keycloakUrl + "/admin/realms/" + realm + "/roles/" + roleName;
            HttpEntity<Void> roleRequest = new HttpEntity<>(getAdminHeaders());
            ResponseEntity<Map> roleResponse = restTemplate.exchange(roleUrl, HttpMethod.GET, roleRequest, Map.class);
            
            if (roleResponse.getStatusCode() != HttpStatus.OK) {
                logger.warn("❌ Rôle non trouvé: {}", roleName);
                return false;
            }
            
            Map<String, Object> role = roleResponse.getBody();
            List<Map<String, Object>> roles = List.of(role);
            
            HttpEntity<List> request = new HttpEntity<>(roles, getAdminHeaders());
            ResponseEntity<Void> response = restTemplate.exchange(url, HttpMethod.POST, request, Void.class);
            
            boolean success = response.getStatusCode() == HttpStatus.NO_CONTENT;
            if (success) {
                logger.info("✅ Rôle {} ajouté à l'utilisateur {}", roleName, userId);
            }
            return success;
        } catch (Exception e) {
            logger.error("❌ Erreur lors de l'ajout du rôle {} à {}: {}", roleName, userId, e.getMessage());
            return false;
        }
    }

    public boolean removeUserRole(String userId, String roleName) {
        try {
            String url = keycloakUrl + "/admin/realms/" + realm + "/users/" + userId + "/role-mappings/realm";
            
            // Récupérer le rôle
            String roleUrl = keycloakUrl + "/admin/realms/" + realm + "/roles/" + roleName;
            HttpEntity<Void> roleRequest = new HttpEntity<>(getAdminHeaders());
            ResponseEntity<Map> roleResponse = restTemplate.exchange(roleUrl, HttpMethod.GET, roleRequest, Map.class);
            
            if (roleResponse.getStatusCode() != HttpStatus.OK) {
                return false;
            }
            
            Map<String, Object> role = roleResponse.getBody();
            List<Map<String, Object>> roles = List.of(role);
            
            HttpEntity<List> request = new HttpEntity<>(roles, getAdminHeaders());
            ResponseEntity<Void> response = restTemplate.exchange(url, HttpMethod.DELETE, request, Void.class);
            
            return response.getStatusCode() == HttpStatus.NO_CONTENT;
        } catch (Exception e) {
            logger.error("❌ Erreur lors du retrait du rôle {} à {}: {}", roleName, userId, e.getMessage());
            return false;
        }
    }

    // ============================================
    // GESTION DES MOTS DE PASSE
    // ============================================

    public boolean resetPassword(String userId, String newPassword, boolean temporary) {
        try {
            String url = keycloakUrl + "/admin/realms/" + realm + "/users/" + userId + "/reset-password";
            
            Map<String, Object> credential = new HashMap<>();
            credential.put("type", "password");
            credential.put("value", newPassword);
            credential.put("temporary", temporary);
            
            HttpEntity<Map> request = new HttpEntity<>(credential, getAdminHeaders());
            ResponseEntity<Void> response = restTemplate.exchange(url, HttpMethod.PUT, request, Void.class);
            
            return response.getStatusCode() == HttpStatus.NO_CONTENT;
        } catch (Exception e) {
            logger.error("❌ Erreur lors de la réinitialisation du mot de passe pour {}: {}", userId, e.getMessage());
            return false;
        }
    }

    public boolean changePassword(String userId, String currentPassword, String newPassword) {
        // Vérifier le mot de passe actuel en tentant une authentification
        try {
            Map<String, Object> user = getUserById(userId);
            if (user == null) {
                logger.error("❌ Utilisateur non trouvé: {}", userId);
                return false;
            }
            String username = (String) user.get("username");
            
            // Tenter un login avec le mot de passe actuel pour vérifier
            String tokenUrl = keycloakUrl + "/realms/" + realm + "/protocol/openid-connect/token";
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(org.springframework.http.MediaType.APPLICATION_FORM_URLENCODED);
            String body = "client_id=" + clientId + "&client_secret=" + clientSecret
                    + "&grant_type=password&username=" + username + "&password=" + currentPassword;
            HttpEntity<String> verifyRequest = new HttpEntity<>(body, headers);
            
            ResponseEntity<Map<String, Object>> verifyResponse = restTemplate.exchange(
                    tokenUrl, HttpMethod.POST, verifyRequest, 
                    new org.springframework.core.ParameterizedTypeReference<Map<String, Object>>() {});
            
            if (verifyResponse.getStatusCode() != HttpStatus.OK) {
                logger.warn("⚠️ Mot de passe actuel incorrect pour l'utilisateur: {}", userId);
                return false;
            }
        } catch (Exception e) {
            logger.warn("⚠️ Échec de la vérification du mot de passe actuel pour {}: {}", userId, e.getMessage());
            return false;
        }
        
        return resetPassword(userId, newPassword, false);
    }

    // ============================================
    // STATISTIQUES
    // ============================================

    public long getUserCount() {
        try {
            String url = keycloakUrl + "/admin/realms/" + realm + "/users/count";
            
            HttpEntity<Void> request = new HttpEntity<>(getAdminHeaders());
            ResponseEntity<Integer> response = restTemplate.exchange(url, HttpMethod.GET, request, Integer.class);
            
            if (response.getStatusCode() == HttpStatus.OK && response.getBody() != null) {
                return response.getBody().longValue();
            }
            return 0;
        } catch (Exception e) {
            logger.error("❌ Erreur lors de la récupération du nombre d'utilisateurs: {}", e.getMessage());
            return 0;
        }
    }

    public Map<String, Long> getRoleStatistics() {
        Map<String, Long> stats = new HashMap<>();
        
        try {
            List<String> roles = List.of("ADMIN", "PARENT", "CHILD");
            for (String role : roles) {
                List<Map<String, Object>> users = getUsersByRole(role);
                stats.put(role.toLowerCase(), (long) users.size());
            }
        } catch (Exception e) {
            logger.error("❌ Erreur lors de la récupération des statistiques par rôle: {}", e.getMessage());
            stats.put("admin", 1L);
            stats.put("parent", 1L);
            stats.put("child", 1L);
        }
        
        return stats;
    }
    
    /**
     * Statistiques des NNI
     */
    public Map<String, Object> getNniStatistics() {
        Map<String, Object> stats = new HashMap<>();
        try {
            List<Map<String, Object>> allUsers = getAllUsers(null, 0, 1000);
            long withNni = 0;
            long withoutNni = 0;
            long validNni = 0;
            long invalidNni = 0;
            Set<String> uniqueNnis = new HashSet<>();
            
            for (Map<String, Object> user : allUsers) {
                String nni = (String) user.get("nni");
                if (nni != null && !nni.isEmpty()) {
                    withNni++;
                    uniqueNnis.add(nni);
                    if (isValidNni(nni)) {
                        validNni++;
                    } else {
                        invalidNni++;
                    }
                } else {
                    withoutNni++;
                }
            }
            
            stats.put("totalUsers", allUsers.size());
            stats.put("usersWithNni", withNni);
            stats.put("usersWithoutNni", withoutNni);
            stats.put("validNnis", validNni);
            stats.put("invalidNnis", invalidNni);
            stats.put("uniqueNnis", uniqueNnis.size());
            stats.put("nniList", uniqueNnis);
            
            logger.info("📊 Statistiques NNI - Avec: {}, Sans: {}, Uniques: {}", withNni, withoutNni, uniqueNnis.size());
            
        } catch (Exception e) {
            logger.error("❌ Erreur lors de la récupération des statistiques NNI: {}", e.getMessage());
            stats.put("error", e.getMessage());
        }
        return stats;
    }

    // ============================================
    // MÉTHODES UTILITAIRES
    // ============================================

    private Map<String, Object> simplifyUserData(Map<String, Object> user) {
        Map<String, Object> simplified = new HashMap<>();
        
        simplified.put("id", user.get("id"));
        simplified.put("username", user.get("username"));
        simplified.put("email", user.get("email"));
        simplified.put("firstName", user.get("firstName"));
        simplified.put("lastName", user.get("lastName"));
        simplified.put("enabled", user.get("enabled"));
        simplified.put("createdTimestamp", user.get("createdTimestamp"));
        
        // ✅ Extraire le NNI des attributs (en majuscule "NNI")
        if (user.containsKey("attributes")) {
            @SuppressWarnings("unchecked")
            Map<String, Object> attributes = (Map<String, Object>) user.get("attributes");
            if (attributes != null) {
                // Chercher "NNI" (majuscules) ou "nni" (minuscules)
                Object nni = attributes.get("NNI");
                if (nni == null) {
                    nni = attributes.get("nni");
                }
                
                if (nni instanceof List) {
                    List<?> nniList = (List<?>) nni;
                    if (!nniList.isEmpty() && nniList.get(0) != null) {
                        simplified.put("nni", nniList.get(0).toString());
                    }
                } else if (nni instanceof String) {
                    simplified.put("nni", nni);
                }
            }
        }
        
        // Récupérer les rôles si présents
        if (user.containsKey("realmRoles")) {
            simplified.put("roles", user.get("realmRoles"));
        }
        
        return simplified;
    }
}