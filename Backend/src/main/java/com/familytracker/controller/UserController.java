package com.familytracker.controller;

import com.familytracker.dto.UserInfoDTO;
import com.familytracker.service.KeycloakUserService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.util.*;
import java.util.regex.Pattern;

@RestController
@RequestMapping("/api/users")
@Tag(name = "Users", description = "API pour la gestion des utilisateurs via Keycloak")
@SecurityRequirement(name = "bearerAuth")
public class UserController {

    private static final Logger logger = LoggerFactory.getLogger(UserController.class);

    @Autowired
    private KeycloakUserService keycloakUserService;
    
    // Pattern pour validation du NNI (exemple: 10 chiffres pour le NNI marocain)
    private static final Pattern NNI_PATTERN = Pattern.compile("^[0-9]{10}$");
    
    // Pattern pour recherche partielle (chiffres uniquement)
    private static final Pattern NNI_SEARCH_PATTERN = Pattern.compile("^[0-9]{1,10}$");

    // ============================================
    // ENDPOINTS ACCESSIBLES À TOUS LES UTILISATEURS AUTHENTIFIÉS
    // ============================================

    /**
     * GET /users/me - Récupérer l'utilisateur actuellement connecté
     */
    @GetMapping("/me")
    @Operation(summary = "Récupérer les informations de l'utilisateur connecté")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<UserInfoDTO> getCurrentUser(@AuthenticationPrincipal Jwt jwt) {
        UserInfoDTO userInfo = UserInfoDTO.fromJwt(jwt);
        return ResponseEntity.ok(userInfo);
    }

    /**
     * GET /users/me/token-info - Informations détaillées sur le token
     */
    @GetMapping("/me/token-info")
    @Operation(summary = "Récupérer les informations détaillées du token JWT")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<Map<String, Object>> getTokenInfo(@AuthenticationPrincipal Jwt jwt) {
        Map<String, Object> tokenInfo = new HashMap<>();
        
        tokenInfo.put("subject", jwt.getSubject());
        tokenInfo.put("issuer", jwt.getIssuer());
        tokenInfo.put("issuedAt", jwt.getIssuedAt());
        tokenInfo.put("expiresAt", jwt.getExpiresAt());
        
        // Extraire les claims importants
        Map<String, Object> claims = new HashMap<>(jwt.getClaims());
        tokenInfo.put("nni", claims.getOrDefault("NNI", claims.getOrDefault("nni", null)));
        tokenInfo.put("username", claims.get("preferred_username"));
        tokenInfo.put("email", claims.get("email"));
        tokenInfo.put("claims", claims);
        
        return ResponseEntity.ok(tokenInfo);
    }

    /**
     * PUT /users/me/change-password - Changer son propre mot de passe
     */
    @PutMapping("/me/change-password")
    @Operation(summary = "Changer son propre mot de passe")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<Map<String, String>> changeOwnPassword(
            @AuthenticationPrincipal Jwt jwt,
            @RequestParam String currentPassword,
            @RequestParam String newPassword) {
        
        Map<String, String> response = new HashMap<>();
        
        // Validation du nouveau mot de passe
        if (newPassword == null || newPassword.length() < 6) {
            response.put("error", "Le nouveau mot de passe doit contenir au moins 6 caractères");
            return ResponseEntity.badRequest().body(response);
        }
        
        String userId = jwt.getSubject();
        boolean changed = keycloakUserService.changePassword(userId, currentPassword, newPassword);
        
        if (changed) {
            response.put("message", "Mot de passe changé avec succès");
            return ResponseEntity.ok(response);
        }
        
        response.put("error", "Échec du changement de mot de passe. Vérifiez votre mot de passe actuel.");
        return ResponseEntity.badRequest().body(response);
    }

    // ============================================
    // ENDPOINTS POUR LA GESTION DU NNI
    // ============================================

    /**
     * GET /users/me/nni - Récupérer le NNI de l'utilisateur connecté
     */
    @GetMapping("/me/nni")
    @Operation(summary = "Récupérer le NNI de l'utilisateur connecté")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<Map<String, Object>> getCurrentUserNni(@AuthenticationPrincipal Jwt jwt) {
        Map<String, Object> response = new HashMap<>();
        
        // Extraire le NNI des claims du token (chercher en majuscules d'abord)
        String nni = jwt.getClaimAsString("NNI");
        if (nni == null) {
            nni = jwt.getClaimAsString("nni");
        }
        
        if (nni != null && !nni.isEmpty()) {
            response.put("nni", nni);
            response.put("hasNni", true);
            response.put("message", "NNI récupéré avec succès");
            return ResponseEntity.ok(response);
        }
        
        // Si pas dans le token, essayer de le récupérer depuis Keycloak
        String userId = jwt.getSubject();
        nni = keycloakUserService.getUserNni(userId);
        
        if (nni != null && !nni.isEmpty()) {
            response.put("nni", nni);
            response.put("hasNni", true);
            response.put("fromKeycloak", true);
            response.put("message", "NNI récupéré depuis Keycloak");
        } else {
            response.put("nni", null);
            response.put("hasNni", false);
            response.put("message", "Aucun NNI associé à cet utilisateur");
        }
        
        return ResponseEntity.ok(response);
    }

    /**
     * PUT /users/me/nni - Mettre à jour le NNI de l'utilisateur connecté
     */
    @PutMapping("/me/nni")
    @Operation(summary = "Mettre à jour le NNI de l'utilisateur connecté")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<Map<String, String>> updateCurrentUserNni(
            @AuthenticationPrincipal Jwt jwt,
            @RequestBody Map<String, String> request) {
        
        String nni = request.get("nni");
        Map<String, String> response = new HashMap<>();
        
        // Validation du format NNI
        if (nni == null || nni.isEmpty()) {
            response.put("error", "Le NNI ne peut pas être vide");
            return ResponseEntity.badRequest().body(response);
        }
        
        // Normaliser le NNI
        nni = keycloakUserService.normalizeNni(nni);
        
        if (!keycloakUserService.isValidNni(nni)) {
            response.put("error", "Format de NNI invalide. Le NNI doit contenir exactement 10 chiffres.");
            response.put("example", "Exemple: 0889207343");
            return ResponseEntity.badRequest().body(response);
        }
        
        // Vérifier si le NNI est déjà utilisé par un autre utilisateur
        if (keycloakUserService.existsByNni(nni)) {
            Map<String, Object> existingUser = keycloakUserService.getUserByNni(nni);
            String existingUserId = (String) existingUser.get("id");
            
            if (!existingUserId.equals(jwt.getSubject())) {
                response.put("error", "Ce NNI est déjà associé à un autre utilisateur");
                return ResponseEntity.badRequest().body(response);
            }
        }
        
        String userId = jwt.getSubject();
        boolean updated = keycloakUserService.updateUserNni(userId, nni);
        
        if (updated) {
            response.put("message", "NNI mis à jour avec succès");
            response.put("nni", nni);
            return ResponseEntity.ok(response);
        }
        
        response.put("error", "Échec de la mise à jour du NNI");
        return ResponseEntity.badRequest().body(response);
    }
    
    /**
     * DELETE /users/me/nni - Supprimer le NNI de l'utilisateur connecté
     */
    @DeleteMapping("/me/nni")
    @Operation(summary = "Supprimer le NNI de l'utilisateur connecté")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<Map<String, String>> deleteCurrentUserNni(@AuthenticationPrincipal Jwt jwt) {
        Map<String, String> response = new HashMap<>();
        
        String userId = jwt.getSubject();
        boolean deleted = keycloakUserService.removeUserNni(userId);
        
        if (deleted) {
            response.put("message", "NNI supprimé avec succès");
            return ResponseEntity.ok(response);
        }
        
        response.put("error", "Échec de la suppression du NNI");
        return ResponseEntity.badRequest().body(response);
    }

    // ============================================
    // ENDPOINTS ADMIN UNIQUEMENT (rôle ADMIN)
    // ============================================

    /**
     * GET /users - Récupérer tous les utilisateurs (Admin seulement)
     */
    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Récupérer tous les utilisateurs (Admin uniquement)")
    public ResponseEntity<List<Map<String, Object>>> getAllUsers(
            @RequestParam(required = false) String search,
            @RequestParam(defaultValue = "0") int first,
            @RequestParam(defaultValue = "20") int max,
            @RequestParam(required = false) String nni) {
        
        try {
            // Si recherche par NNI spécifique
            if (nni != null && !nni.isEmpty()) {
                Map<String, Object> user = keycloakUserService.getUserByNni(nni);
                List<Map<String, Object>> users = new ArrayList<>();
                if (user != null) {
                    users.add(user);
                }
                return ResponseEntity.ok(users);
            }
            
            // Recherche standard
            List<Map<String, Object>> users = keycloakUserService.getAllUsers(search, first, max);
            
            if (users == null) {
                users = new ArrayList<>();
            }
            
            logger.info("{} utilisateurs récupérés", users.size());
            return ResponseEntity.ok(users);
        } catch (Exception e) {
            logger.error("Erreur lors de la récupération des utilisateurs: {}", e.getMessage(), e);
            return ResponseEntity.ok(new ArrayList<>());
        }
    }

    /**
     * GET /users/by-nni/{nni} - Récupérer un utilisateur par son NNI (Admin seulement)
     */
    @GetMapping("/by-nni/{nni}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Récupérer un utilisateur par son NNI")
    public ResponseEntity<Map<String, Object>> getUserByNni(@PathVariable String nni) {
        try {
            if (nni == null || nni.isEmpty()) {
                return ResponseEntity.badRequest().build();
            }
            
            String normalizedNni = keycloakUserService.normalizeNni(nni);
            Map<String, Object> user = keycloakUserService.getUserByNni(normalizedNni);
            
            if (user != null && !user.isEmpty()) {
                return ResponseEntity.ok(user);
            }
            
            logger.warn("Aucun utilisateur trouvé avec le NNI: {}", normalizedNni);
            return ResponseEntity.notFound().build();
        } catch (Exception e) {
            logger.error("Erreur lors de la recherche d'utilisateur par NNI {}: {}", nni, e.getMessage());
            return ResponseEntity.notFound().build();
        }
    }
    
    /**
     * GET /users/search-by-nni - Rechercher des utilisateurs par NNI (recherche partielle)
     */
    @GetMapping("/search-by-nni")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Rechercher des utilisateurs par NNI (recherche partielle)")
    public ResponseEntity<List<Map<String, Object>>> searchUsersByNni(@RequestParam String pattern) {
        try {
            if (pattern == null || pattern.isEmpty()) {
                return ResponseEntity.ok(new ArrayList<>());
            }
            
            // Vérifier que le pattern ne contient que des chiffres
            if (!pattern.matches("\\d*")) {
                return ResponseEntity.badRequest().build();
            }
            
            List<Map<String, Object>> users = keycloakUserService.searchUsersByNni(pattern);
            
            if (users == null) {
                users = new ArrayList<>();
            }
            
            logger.info("🔍 {} utilisateurs trouvés avec NNI contenant '{}'", users.size(), pattern);
            return ResponseEntity.ok(users);
        } catch (Exception e) {
            logger.error("Erreur lors de la recherche d'utilisateurs par NNI {}: {}", pattern, e.getMessage());
            return ResponseEntity.ok(new ArrayList<>());
        }
    }

    /**
     * GET /users/{userId} - Récupérer un utilisateur par ID (Admin seulement)
     */
    @GetMapping("/{userId}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Récupérer un utilisateur par son ID")
    public ResponseEntity<Map<String, Object>> getUserById(@PathVariable String userId) {
        try {
            Map<String, Object> user = keycloakUserService.getUserById(userId);
            if (user != null && !user.isEmpty()) {
                return ResponseEntity.ok(user);
            }
            logger.warn("Utilisateur non trouvé: {}", userId);
            return ResponseEntity.notFound().build();
        } catch (Exception e) {
            logger.error("Erreur lors de la récupération de l'utilisateur {}: {}", userId, e.getMessage());
            return ResponseEntity.notFound().build();
        }
    }

    /**
     * GET /users/{userId}/nni - Récupérer le NNI d'un utilisateur (Admin seulement)
     */
    @GetMapping("/{userId}/nni")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Récupérer le NNI d'un utilisateur")
    public ResponseEntity<Map<String, Object>> getUserNni(@PathVariable String userId) {
        try {
            Map<String, Object> user = keycloakUserService.getUserById(userId);
            
            if (user == null || user.isEmpty()) {
                return ResponseEntity.notFound().build();
            }
            
            Map<String, Object> response = new HashMap<>();
            response.put("userId", userId);
            response.put("username", user.get("username"));
            response.put("nni", user.get("nni"));
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            logger.error("Erreur lors de la récupération du NNI pour {}: {}", userId, e.getMessage());
            return ResponseEntity.notFound().build();
        }
    }

    /**
     * PUT /users/{userId}/nni - Mettre à jour le NNI d'un utilisateur (Admin seulement)
     */
    @PutMapping("/{userId}/nni")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Mettre à jour le NNI d'un utilisateur")
    public ResponseEntity<Map<String, String>> updateUserNni(
            @PathVariable String userId,
            @RequestBody Map<String, String> request) {
        
        String nni = request.get("nni");
        Map<String, String> response = new HashMap<>();
        
        // Validation du format NNI
        if (nni == null || nni.isEmpty()) {
            response.put("error", "Le NNI ne peut pas être vide");
            return ResponseEntity.badRequest().body(response);
        }
        
        // Normaliser le NNI
        nni = keycloakUserService.normalizeNni(nni);
        
        if (!keycloakUserService.isValidNni(nni)) {
            response.put("error", "Format de NNI invalide. Le NNI doit contenir exactement 10 chiffres.");
            response.put("example", "Exemple: 0889207343");
            return ResponseEntity.badRequest().body(response);
        }
        
        // Vérifier si le NNI est déjà utilisé par un autre utilisateur
        if (keycloakUserService.existsByNni(nni)) {
            Map<String, Object> existingUser = keycloakUserService.getUserByNni(nni);
            String existingUserId = (String) existingUser.get("id");
            
            if (!existingUserId.equals(userId)) {
                response.put("error", "Ce NNI est déjà associé à un autre utilisateur");
                return ResponseEntity.badRequest().body(response);
            }
        }
        
        boolean updated = keycloakUserService.updateUserNni(userId, nni);
        
        if (updated) {
            response.put("message", "NNI mis à jour avec succès");
            response.put("nni", nni);
            return ResponseEntity.ok(response);
        }
        
        response.put("error", "Échec de la mise à jour du NNI");
        return ResponseEntity.badRequest().body(response);
    }
    
    /**
     * DELETE /users/{userId}/nni - Supprimer le NNI d'un utilisateur (Admin seulement)
     */
    @DeleteMapping("/{userId}/nni")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Supprimer le NNI d'un utilisateur")
    public ResponseEntity<Map<String, String>> deleteUserNni(@PathVariable String userId) {
        Map<String, String> response = new HashMap<>();
        
        boolean deleted = keycloakUserService.removeUserNni(userId);
        
        if (deleted) {
            response.put("message", "NNI supprimé avec succès");
            return ResponseEntity.ok(response);
        }
        
        response.put("error", "Échec de la suppression du NNI");
        return ResponseEntity.badRequest().body(response);
    }

    /**
     * GET /users/username/{username} - Récupérer un utilisateur par username
     */
    @GetMapping("/username/{username}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Récupérer un utilisateur par son nom d'utilisateur")
    public ResponseEntity<Map<String, Object>> getUserByUsername(@PathVariable String username) {
        try {
            Map<String, Object> user = keycloakUserService.getUserByUsername(username);
            if (user != null && !user.isEmpty()) {
                return ResponseEntity.ok(user);
            }
            logger.warn("Utilisateur non trouvé: {}", username);
            return ResponseEntity.notFound().build();
        } catch (Exception e) {
            logger.error("Erreur lors de la récupération de l'utilisateur {}: {}", username, e.getMessage());
            return ResponseEntity.notFound().build();
        }
    }

    /**
     * GET /users/email/{email} - Récupérer un utilisateur par email
     */
    @GetMapping("/email/{email}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Récupérer un utilisateur par son email")
    public ResponseEntity<Map<String, Object>> getUserByEmail(@PathVariable String email) {
        try {
            Map<String, Object> user = keycloakUserService.getUserByEmail(email);
            if (user != null && !user.isEmpty()) {
                return ResponseEntity.ok(user);
            }
            logger.warn("Utilisateur non trouvé avec email: {}", email);
            return ResponseEntity.notFound().build();
        } catch (Exception e) {
            logger.error("Erreur lors de la récupération de l'utilisateur par email {}: {}", email, e.getMessage());
            return ResponseEntity.notFound().build();
        }
    }

    /**
     * GET /users/role/{role} - Récupérer les utilisateurs par rôle
     */
    @GetMapping("/role/{role}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Récupérer les utilisateurs par rôle")
    public ResponseEntity<List<Map<String, Object>>> getUsersByRole(@PathVariable String role) {
        try {
            List<Map<String, Object>> users = keycloakUserService.getUsersByRole(role);
            if (users == null) {
                users = new ArrayList<>();
            }
            return ResponseEntity.ok(users);
        } catch (Exception e) {
            logger.error("Erreur lors de la récupération des utilisateurs par rôle {}: {}", role, e.getMessage());
            return ResponseEntity.ok(new ArrayList<>());
        }
    }

    /**
     * POST /users - Créer un nouvel utilisateur (Public pour inscription ou Admin)
     */
    @PostMapping
    @Operation(summary = "Créer un nouvel utilisateur")
    public ResponseEntity<Map<String, Object>> createUser(@RequestBody Map<String, Object> userData) {
        logger.info("🚀 REQUÊTE DE CRÉATION D'UTILISATEUR REÇUE : {}", userData.get("username"));
        try {
            logger.debug("Création d'un nouvel utilisateur: {}", userData.get("username"));
            
            // Valider le NNI si fourni
            if (userData.containsKey("nni") && userData.get("nni") != null) {
                String nni = keycloakUserService.normalizeNni(userData.get("nni").toString());
                if (!nni.isEmpty() && !keycloakUserService.isValidNni(nni)) {
                    Map<String, Object> error = new HashMap<>();
                    error.put("error", "Format de NNI invalide. Le NNI doit contenir exactement 10 chiffres.");
                    return ResponseEntity.badRequest().body(error);
                }
                userData.put("nni", nni);
            }
            
            Map<String, Object> createdUser = keycloakUserService.createUser(userData);
            if (createdUser != null && !createdUser.isEmpty()) {
                // ✅ Assigner le rôle PARENT par défaut lors de l'inscription
                String userId = (String) createdUser.get("id");
                keycloakUserService.addUserRole(userId, "PARENT");
                
                // Récupérer l'utilisateur à jour avec son rôle
                Map<String, Object> finalUser = keycloakUserService.getUserById(userId);
                return new ResponseEntity<>(finalUser, HttpStatus.CREATED);
            }
            
            Map<String, Object> error = new HashMap<>();
            error.put("error", "La création de l'utilisateur a échoué");
            return ResponseEntity.badRequest().body(error);
        } catch (Exception e) {
            logger.error("Erreur lors de la création de l'utilisateur: {}", e.getMessage(), e);
            Map<String, Object> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }

    /**
     * PUT /users/{userId} - Mettre à jour un utilisateur (Admin seulement)
     */
    @PutMapping("/{userId}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Mettre à jour un utilisateur")
    public ResponseEntity<Map<String, Object>> updateUser(
            @PathVariable String userId,
            @RequestBody Map<String, Object> userData) {
        try {
            logger.debug("Mise à jour de l'utilisateur: {}", userId);
            
            // Valider le NNI si fourni
            if (userData.containsKey("nni") && userData.get("nni") != null) {
                String nni = keycloakUserService.normalizeNni(userData.get("nni").toString());
                if (!nni.isEmpty() && !keycloakUserService.isValidNni(nni)) {
                    Map<String, Object> error = new HashMap<>();
                    error.put("error", "Format de NNI invalide. Le NNI doit contenir exactement 10 chiffres.");
                    return ResponseEntity.badRequest().body(error);
                }
                userData.put("nni", nni);
            }
            
            Map<String, Object> updatedUser = keycloakUserService.updateUser(userId, userData);
            if (updatedUser != null && !updatedUser.isEmpty()) {
                return ResponseEntity.ok(updatedUser);
            }
            return ResponseEntity.notFound().build();
        } catch (Exception e) {
            logger.error("Erreur lors de la mise à jour de l'utilisateur {}: {}", userId, e.getMessage());
            Map<String, Object> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }

    /**
     * DELETE /users/{userId} - Supprimer un utilisateur (Admin seulement)
     */
    @DeleteMapping("/{userId}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Supprimer un utilisateur")
    public ResponseEntity<Void> deleteUser(@PathVariable String userId) {
        try {
            boolean deleted = keycloakUserService.deleteUser(userId);
            if (deleted) {
                return ResponseEntity.noContent().build();
            }
            return ResponseEntity.notFound().build();
        } catch (Exception e) {
            logger.error("Erreur lors de la suppression de l'utilisateur {}: {}", userId, e.getMessage());
            return ResponseEntity.notFound().build();
        }
    }

    // ============================================
    // ENDPOINTS DE GESTION DES RÔLES (Admin seulement)
    // ============================================

    /**
     * GET /users/{userId}/roles - Récupérer les rôles d'un utilisateur
     */
    @GetMapping("/{userId}/roles")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Récupérer les rôles d'un utilisateur")
    public ResponseEntity<List<String>> getUserRoles(@PathVariable String userId) {
        try {
            List<String> roles = keycloakUserService.getUserRoles(userId);
            if (roles == null) {
                roles = new ArrayList<>();
            }
            return ResponseEntity.ok(roles);
        } catch (Exception e) {
            logger.error("Erreur lors de la récupération des rôles pour {}: {}", userId, e.getMessage());
            return ResponseEntity.ok(new ArrayList<>());
        }
    }

    /**
     * POST /users/{userId}/roles/{role} - Ajouter un rôle à un utilisateur
     */
    @PostMapping("/{userId}/roles/{role}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Ajouter un rôle à un utilisateur")
    public ResponseEntity<Map<String, String>> addUserRole(
            @PathVariable String userId,
            @PathVariable String role) {
        
        Map<String, String> response = new HashMap<>();
        
        boolean added = keycloakUserService.addUserRole(userId, role.toUpperCase());
        
        if (added) {
            response.put("message", "Rôle " + role + " ajouté avec succès");
            return ResponseEntity.ok(response);
        }
        
        response.put("error", "Échec de l'ajout du rôle");
        return ResponseEntity.badRequest().body(response);
    }

    /**
     * DELETE /users/{userId}/roles/{role} - Retirer un rôle d'un utilisateur
     */
    @DeleteMapping("/{userId}/roles/{role}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Retirer un rôle d'un utilisateur")
    public ResponseEntity<Map<String, String>> removeUserRole(
            @PathVariable String userId,
            @PathVariable String role) {
        
        Map<String, String> response = new HashMap<>();
        
        boolean removed = keycloakUserService.removeUserRole(userId, role.toUpperCase());
        
        if (removed) {
            response.put("message", "Rôle " + role + " retiré avec succès");
            return ResponseEntity.ok(response);
        }
        
        response.put("error", "Échec du retrait du rôle");
        return ResponseEntity.badRequest().body(response);
    }

    // ============================================
    // ENDPOINTS DE GESTION DES MOTS DE PASSE (Admin seulement)
    // ============================================

    /**
     * PUT /users/{userId}/reset-password - Réinitialiser le mot de passe
     */
    @PutMapping("/{userId}/reset-password")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Réinitialiser le mot de passe d'un utilisateur")
    public ResponseEntity<Map<String, String>> resetPassword(
            @PathVariable String userId,
            @RequestParam String newPassword,
            @RequestParam(defaultValue = "true") boolean temporary) {
        
        Map<String, String> response = new HashMap<>();
        
        // Validation du mot de passe
        if (newPassword == null || newPassword.length() < 6) {
            response.put("error", "Le mot de passe doit contenir au moins 6 caractères");
            return ResponseEntity.badRequest().body(response);
        }
        
        boolean reset = keycloakUserService.resetPassword(userId, newPassword, temporary);
        
        if (reset) {
            response.put("message", temporary ? "Mot de passe temporaire défini avec succès" : "Mot de passe réinitialisé avec succès");
            response.put("temporary", String.valueOf(temporary));
            return ResponseEntity.ok(response);
        }
        
        response.put("error", "Échec de la réinitialisation du mot de passe");
        return ResponseEntity.badRequest().body(response);
    }

    // ============================================
    // STATISTIQUES (Admin seulement)
    // ============================================

    /**
     * GET /users/stats/count - Nombre total d'utilisateurs
     */
    @GetMapping("/stats/count")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Nombre total d'utilisateurs")
    public ResponseEntity<Map<String, Long>> getUserCount() {
        try {
            Map<String, Long> stats = new HashMap<>();
            long count = keycloakUserService.getUserCount();
            stats.put("total", count);
            return ResponseEntity.ok(stats);
        } catch (Exception e) {
            logger.error("Erreur lors de la récupération du nombre d'utilisateurs: {}", e.getMessage());
            Map<String, Long> stats = new HashMap<>();
            stats.put("total", 0L);
            return ResponseEntity.ok(stats);
        }
    }

    /**
     * GET /users/stats/roles - Statistiques par rôle
     */
    @GetMapping("/stats/roles")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Statistiques des utilisateurs par rôle")
    public ResponseEntity<Map<String, Long>> getRoleStats() {
        try {
            Map<String, Long> stats = keycloakUserService.getRoleStatistics();
            if (stats == null) {
                stats = new HashMap<>();
            }
            return ResponseEntity.ok(stats);
        } catch (Exception e) {
            logger.error("Erreur lors de la récupération des statistiques par rôle: {}", e.getMessage());
            return ResponseEntity.ok(new HashMap<>());
        }
    }
    
    /**
     * GET /users/stats/nni - Statistiques des NNI (Admin seulement)
     */
    @GetMapping("/stats/nni")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Statistiques des NNI des utilisateurs")
    public ResponseEntity<Map<String, Object>> getNniStatistics() {
        try {
            Map<String, Object> stats = keycloakUserService.getNniStatistics();
            if (stats == null) {
                stats = new HashMap<>();
                stats.put("usersWithNni", 0);
                stats.put("usersWithoutNni", 0);
                stats.put("validNnis", 0);
                stats.put("invalidNnis", 0);
                stats.put("uniqueNnis", 0);
            }
            return ResponseEntity.ok(stats);
        } catch (Exception e) {
            logger.error("Erreur lors de la récupération des statistiques NNI: {}", e.getMessage());
            Map<String, Object> errorStats = new HashMap<>();
            errorStats.put("error", e.getMessage());
            return ResponseEntity.ok(errorStats);
        }
    }
    
    /**
     * GET /users/stats/nni/validity - Vérification de validité d'un NNI
     */
    @GetMapping("/stats/nni/validate")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Vérifier la validité d'un NNI")
    public ResponseEntity<Map<String, Object>> validateNni(@RequestParam String nni) {
        Map<String, Object> response = new HashMap<>();
        
        String normalizedNni = keycloakUserService.normalizeNni(nni);
        boolean isValid = keycloakUserService.isValidNni(normalizedNni);
        boolean exists = keycloakUserService.existsByNni(normalizedNni);
        
        response.put("nni", normalizedNni);
        response.put("isValid", isValid);
        response.put("exists", exists);
        
        if (isValid && exists) {
            Map<String, Object> user = keycloakUserService.getUserByNni(normalizedNni);
            if (user != null) {
                response.put("associatedUser", user.get("username"));
                response.put("userId", user.get("id"));
            }
        }
        
        return ResponseEntity.ok(response);
    }
}