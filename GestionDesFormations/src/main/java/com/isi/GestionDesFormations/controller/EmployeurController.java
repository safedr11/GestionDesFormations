package com.isi.GestionDesFormations.controller;

import com.isi.GestionDesFormations.model.Employeur;
import com.isi.GestionDesFormations.service.EmployeurService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/employeurs")
@CrossOrigin("*")
public class EmployeurController {
    @Autowired
    private EmployeurService service;

    @PostMapping
    public ResponseEntity<Employeur> add(@RequestBody Employeur entity) {
        return ResponseEntity.ok(service.addEmployeur(entity));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Employeur> consult(@PathVariable Integer id) {
        Employeur res = service.consultEmployeur(id);
        return res != null ? ResponseEntity.ok(res) : ResponseEntity.notFound().build();
    }

    @PutMapping
    public ResponseEntity<Employeur> update(@RequestBody Employeur entity) {
        return ResponseEntity.ok(service.updateEmployeur(entity));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Integer id) {
        service.deleteEmployeur(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping
    public ResponseEntity<List<Employeur>> getAll() {
        return ResponseEntity.ok(service.getAllEmployeurs());
    }
}
