package com.isi.GestionDesFormations.controller;

import com.isi.GestionDesFormations.model.Structure;
import com.isi.GestionDesFormations.service.StructureService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/structures")
@CrossOrigin("*")
public class StructureController {
    @Autowired
    private StructureService service;

    @PostMapping
    public ResponseEntity<Structure> add(@RequestBody Structure entity) {
        return ResponseEntity.ok(service.addStructure(entity));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Structure> consult(@PathVariable Integer id) {
        Structure res = service.consultStructure(id);
        return res != null ? ResponseEntity.ok(res) : ResponseEntity.notFound().build();
    }

    @PutMapping
    public ResponseEntity<Structure> update(@RequestBody Structure entity) {
        return ResponseEntity.ok(service.updateStructure(entity));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Integer id) {
        service.deleteStructure(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping
    public ResponseEntity<List<Structure>> getAll() {
        return ResponseEntity.ok(service.getAllStructures());
    }
}
