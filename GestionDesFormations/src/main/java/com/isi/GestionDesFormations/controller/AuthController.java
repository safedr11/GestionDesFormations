package com.isi.GestionDesFormations.controller;

import com.isi.GestionDesFormations.model.Role;
import com.isi.GestionDesFormations.model.Utilisateur;
import com.isi.GestionDesFormations.repository.RoleRepository;
import com.isi.GestionDesFormations.repository.UtilisateurRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin("*")
public class AuthController {

    @Autowired
    private UtilisateurRepository utilisateurRepository;

    @Autowired
    private RoleRepository roleRepository;

    @GetMapping("/me")
    public ResponseEntity<?> getCurrentUser() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || !auth.isAuthenticated()) {
            return ResponseEntity.status(401).body(Map.of("error", "Non authentifié"));
        }
        String login = auth.getName();
        Optional<Utilisateur> user = utilisateurRepository.findByLogin(login);
        if (user.isEmpty()) {
            return ResponseEntity.status(404).body(Map.of("error", "Utilisateur non trouvé"));
        }
        Utilisateur u = user.get();
        return ResponseEntity.ok(Map.of(
            "login", u.getLogin(),
            "role", u.getRole().getNom()
        ));
    }
}
