package com.isi.GestionDesFormations.controller;

import com.isi.GestionDesFormations.model.Domaine;
import com.isi.GestionDesFormations.service.DomaineService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/domaines")
@CrossOrigin("*")
public class DomaineController {
    @Autowired
    private DomaineService service;

    @PostMapping
    public ResponseEntity<Domaine> add(@RequestBody Domaine entity) {
        return ResponseEntity.ok(service.addDomaine(entity));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Domaine> consult(@PathVariable Integer id) {
        Domaine res = service.consultDomaine(id);
        return res != null ? ResponseEntity.ok(res) : ResponseEntity.notFound().build();
    }

    @PutMapping
    public ResponseEntity<Domaine> update(@RequestBody Domaine entity) {
        return ResponseEntity.ok(service.updateDomaine(entity));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Integer id) {
        service.deleteDomaine(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping
    public ResponseEntity<List<Domaine>> getAll() {
        return ResponseEntity.ok(service.getAllDomaines());
    }
}
