package com.isi.GestionDesFormations.controller;

import com.isi.GestionDesFormations.model.Role;
import com.isi.GestionDesFormations.service.RoleService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/roles")
@CrossOrigin("*")
public class RoleController {
    @Autowired
    private RoleService service;

    @PostMapping
    public ResponseEntity<Role> add(@RequestBody Role entity) {
        return ResponseEntity.ok(service.addRole(entity));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Role> consult(@PathVariable Integer id) {
        Role res = service.consultRole(id);
        return res != null ? ResponseEntity.ok(res) : ResponseEntity.notFound().build();
    }

    @PutMapping
    public ResponseEntity<Role> update(@RequestBody Role entity) {
        return ResponseEntity.ok(service.updateRole(entity));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Integer id) {
        service.deleteRole(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping
    public ResponseEntity<List<Role>> getAll() {
        return ResponseEntity.ok(service.getAllRoles());
    }
}
