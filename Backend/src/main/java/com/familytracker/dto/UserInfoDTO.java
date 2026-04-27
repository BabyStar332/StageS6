package com.familytracker.dto;

import org.springframework.security.oauth2.jwt.Jwt;
import java.util.List;
import java.util.Map;

public class UserInfoDTO {
    private String id;
    private String username;
    private String email;
    private String firstName;
    private String lastName;
    private List<String> roles;
    private Map<String, Object> attributes;
    private String nni;  // ✅ NOUVEAU: Numéro National d'Identification
    
    public static UserInfoDTO fromJwt(Jwt jwt) {
        UserInfoDTO dto = new UserInfoDTO();
        dto.setId(jwt.getSubject());
        dto.setUsername(jwt.getClaimAsString("preferred_username"));
        dto.setEmail(jwt.getClaimAsString("email"));
        dto.setFirstName(jwt.getClaimAsString("given_name"));
        dto.setLastName(jwt.getClaimAsString("family_name"));
        
        // Extraire les rôles du claim realm_access
        Map<String, Object> realmAccess = jwt.getClaimAsMap("realm_access");
        if (realmAccess != null && realmAccess.get("roles") != null) {
            dto.setRoles((List<String>) realmAccess.get("roles"));
        }
        
        dto.setAttributes(jwt.getClaims());
        
        // Extraire le NNI s'il existe dans les claims (vérifie les deux casses)
        String nni = jwt.getClaimAsString("NNI");
        if (nni == null) {
            nni = jwt.getClaimAsString("nni");
        }
        if (nni != null) {
            dto.setNni(nni);
        }
        
        return dto;
    }
    
    // Constructeurs
    public UserInfoDTO() {}
    
    public UserInfoDTO(String id, String username, String email, List<String> roles) {
        this.id = id;
        this.username = username;
        this.email = email;
        this.roles = roles;
    }
    
    // Getters et Setters
    public String getId() { 
        return id; 
    }
    
    public void setId(String id) { 
        this.id = id; 
    }
    
    public String getUsername() { 
        return username; 
    }
    
    public void setUsername(String username) { 
        this.username = username; 
    }
    
    public String getEmail() { 
        return email; 
    }
    
    public void setEmail(String email) { 
        this.email = email; 
    }
    
    public String getFirstName() { 
        return firstName; 
    }
    
    public void setFirstName(String firstName) { 
        this.firstName = firstName; 
    }
    
    public String getLastName() { 
        return lastName; 
    }
    
    public void setLastName(String lastName) { 
        this.lastName = lastName; 
    }
    
    public List<String> getRoles() { 
        return roles; 
    }
    
    public void setRoles(List<String> roles) { 
        this.roles = roles; 
    }
    
    public Map<String, Object> getAttributes() { 
        return attributes; 
    }
    
    public void setAttributes(Map<String, Object> attributes) { 
        this.attributes = attributes; 
    }
    
    // ✅ Getter et Setter pour NNI
    public String getNni() { 
        return nni; 
    }
    
    public void setNni(String nni) { 
        this.nni = nni; 
    }
    
    // Méthodes utilitaires
    public boolean hasNni() {
        return nni != null && !nni.isEmpty();
    }
    
    public String getMaskedNni() {
        if (nni == null || nni.length() < 8) {
            return nni;
        }
        // Masquer le NNI sauf les 4 premiers et les 2 derniers chiffres
        return nni.substring(0, 4) + "****" + nni.substring(nni.length() - 2);
    }
    
    public boolean hasRole(String role) {
        return roles != null && roles.contains(role);
    }
    
    public boolean isAdmin() {
        return hasRole("ADMIN");
    }
    
    public boolean isParent() {
        return hasRole("PARENT");
    }
    
    public boolean isChild() {
        return hasRole("CHILD");
    }
    
    @Override
    public String toString() {
        return "UserInfoDTO{" +
                "id='" + id + '\'' +
                ", username='" + username + '\'' +
                ", email='" + email + '\'' +
                ", firstName='" + firstName + '\'' +
                ", lastName='" + lastName + '\'' +
                ", roles=" + roles +
                ", nni='" + (nni != null ? "***" : "null") + '\'' +
                '}';
    }
}