package com.isi.GestionDesFormations.controller;

import com.isi.GestionDesFormations.model.Participant;
import com.isi.GestionDesFormations.service.ParticipantService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/participants")
@CrossOrigin("*")
public class ParticipantController {
    @Autowired
    private ParticipantService service;

    @PostMapping
    public ResponseEntity<Participant> add(@RequestBody Participant entity) {
        return ResponseEntity.ok(service.addParticipant(entity));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Participant> consult(@PathVariable Integer id) {
        Participant res = service.consultParticipant(id);
        return res != null ? ResponseEntity.ok(res) : ResponseEntity.notFound().build();
    }

    @PutMapping
    public ResponseEntity<Participant> update(@RequestBody Participant entity) {
        return ResponseEntity.ok(service.updateParticipant(entity));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Integer id) {
        service.deleteParticipant(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping
    public ResponseEntity<List<Participant>> getAll() {
        return ResponseEntity.ok(service.getAllParticipants());
    }
}
