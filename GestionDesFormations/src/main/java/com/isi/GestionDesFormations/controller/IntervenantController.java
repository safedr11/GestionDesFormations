package com.isi.GestionDesFormations.controller;

import com.isi.GestionDesFormations.model.Intervenant;
import com.isi.GestionDesFormations.service.IntervenantService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/intervenants")
@CrossOrigin("*")
public class IntervenantController {
    @Autowired
    private IntervenantService service;

    @PostMapping
    public ResponseEntity<Intervenant> add(@RequestBody Intervenant entity) {
        return ResponseEntity.ok(service.addIntervenant(entity));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Intervenant> consult(@PathVariable Integer id) {
        Intervenant res = service.consultIntervenant(id);
        return res != null ? ResponseEntity.ok(res) : ResponseEntity.notFound().build();
    }

    @PutMapping
    public ResponseEntity<Intervenant> update(@RequestBody Intervenant entity) {
        return ResponseEntity.ok(service.updateIntervenant(entity));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Integer id) {
        service.deleteIntervenant(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping
    public ResponseEntity<List<Intervenant>> getAll() {
        return ResponseEntity.ok(service.getAllIntervenants());
    }
}
