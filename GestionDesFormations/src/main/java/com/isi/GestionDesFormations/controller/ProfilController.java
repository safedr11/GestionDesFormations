package com.isi.GestionDesFormations.controller;

import com.isi.GestionDesFormations.model.Profil;
import com.isi.GestionDesFormations.service.ProfilService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/profils")
@CrossOrigin("*")
public class ProfilController {
    @Autowired
    private ProfilService service;

    @PostMapping
    public ResponseEntity<Profil> add(@RequestBody Profil entity) {
        return ResponseEntity.ok(service.addProfil(entity));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Profil> consult(@PathVariable Integer id) {
        Profil res = service.consultProfil(id);
        return res != null ? ResponseEntity.ok(res) : ResponseEntity.notFound().build();
    }

    @PutMapping
    public ResponseEntity<Profil> update(@RequestBody Profil entity) {
        return ResponseEntity.ok(service.updateProfil(entity));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Integer id) {
        service.deleteProfil(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping
    public ResponseEntity<List<Profil>> getAll() {
        return ResponseEntity.ok(service.getAllProfils());
    }
}
