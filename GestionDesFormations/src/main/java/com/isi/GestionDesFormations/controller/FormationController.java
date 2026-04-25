package com.isi.GestionDesFormations.controller;

import com.isi.GestionDesFormations.model.Formation;
import com.isi.GestionDesFormations.service.FormationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/formations")
@CrossOrigin("*")
public class FormationController {
    @Autowired
    private FormationService service;

    @PostMapping
    public ResponseEntity<Formation> add(@RequestBody Formation entity) {
        return ResponseEntity.ok(service.addFormation(entity));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Formation> consult(@PathVariable Long id) {
        Formation res = service.consultFormation(id);
        return res != null ? ResponseEntity.ok(res) : ResponseEntity.notFound().build();
    }

    @PutMapping
    public ResponseEntity<Formation> update(@RequestBody Formation entity) {
        return ResponseEntity.ok(service.updateFormation(entity));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.deleteFormation(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping
    public ResponseEntity<List<Formation>> getAll() {
        return ResponseEntity.ok(service.getAllFormations());
    }
}
