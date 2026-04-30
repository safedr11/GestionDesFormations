package com.isi.GestionDesFormations.controller;

import com.isi.GestionDesFormations.model.Inscription;
import com.isi.GestionDesFormations.service.InscriptionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/inscriptions")
@CrossOrigin("*")
public class InscriptionController {
    @Autowired
    private InscriptionService service;

    @PostMapping
    public ResponseEntity<Inscription> add(@RequestBody Inscription entity) {
        return ResponseEntity.ok(service.addInscription(entity));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Inscription> consult(@PathVariable Long id) {
        Inscription res = service.consultInscription(id);
        return res != null ? ResponseEntity.ok(res) : ResponseEntity.notFound().build();
    }

    @PutMapping
    public ResponseEntity<Inscription> update(@RequestBody Inscription entity) {
        return ResponseEntity.ok(service.updateInscription(entity));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.deleteInscription(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping
    public ResponseEntity<List<Inscription>> getAll() {
        return ResponseEntity.ok(service.getAllInscriptions());
    }
}
