package com.isi.GestionDesFormations.controller;

import com.isi.GestionDesFormations.model.Formateur;
import com.isi.GestionDesFormations.service.FormateurService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/formateurs")
@CrossOrigin("*")
public class FormateurController {
    @Autowired
    private FormateurService service;

    @PostMapping
    public ResponseEntity<Formateur> add(@RequestBody Formateur entity) {
        return ResponseEntity.ok(service.addFormateur(entity));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Formateur> consult(@PathVariable Integer id) {
        Formateur res = service.consultFormateur(id);
        return res != null ? ResponseEntity.ok(res) : ResponseEntity.notFound().build();
    }

    @PutMapping
    public ResponseEntity<Formateur> update(@RequestBody Formateur entity) {
        return ResponseEntity.ok(service.updateFormateur(entity));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Integer id) {
        service.deleteFormateur(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping
    public ResponseEntity<List<Formateur>> getAll() {
        return ResponseEntity.ok(service.getAllFormateurs());
    }
}
