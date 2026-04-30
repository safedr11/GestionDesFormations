package com.isi.GestionDesFormations.controller;

import com.isi.GestionDesFormations.model.Utilisateur;
import com.isi.GestionDesFormations.service.UtilisateurService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/utilisateurs")
@CrossOrigin("*")
public class UtilisateurController {
    @Autowired
    private UtilisateurService service;

    @PostMapping
    public ResponseEntity<Utilisateur> add(@RequestBody Utilisateur entity) {
        return ResponseEntity.ok(service.addUtilisateur(entity));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Utilisateur> consult(@PathVariable Integer id) {
        Utilisateur res = service.consultUtilisateur(id);
        return res != null ? ResponseEntity.ok(res) : ResponseEntity.notFound().build();
    }

    @PutMapping
    public ResponseEntity<Utilisateur> update(@RequestBody Utilisateur entity) {
        return ResponseEntity.ok(service.updateUtilisateur(entity));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Integer id) {
        service.deleteUtilisateur(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping
    public ResponseEntity<List<Utilisateur>> getAll() {
        return ResponseEntity.ok(service.getAllUtilisateurs());
    }
}
