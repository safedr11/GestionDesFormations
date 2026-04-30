import os

entities = [
    ("Domaine", "Integer"), ("Employeur", "Integer"), ("Formateur", "Integer"),
    ("Formation", "Long"), ("Intervenant", "Integer"), ("Participant", "Integer"),
    ("Profil", "Integer"), ("Structure", "Integer"), ("Utilisateur", "Integer"),
    ("Role", "Integer"), ("Inscription", "Long")
]

base_dir = "src/main/java/com/isi/GestionDesFormations"
service_dir = os.path.join(base_dir, "service")
controller_dir = os.path.join(base_dir, "controller")

os.makedirs(service_dir, exist_ok=True)
os.makedirs(controller_dir, exist_ok=True)

for entity, id_type in entities:
    # Service Interface
    with open(os.path.join(service_dir, f"{entity}Service.java"), "w") as f:
        f.write(f"""package com.isi.GestionDesFormations.service;

import com.isi.GestionDesFormations.model.{entity};
import java.util.List;

public interface {entity}Service {{
    {entity} add{entity}({entity} entity);
    {entity} consult{entity}({id_type} id);
    {entity} update{entity}({entity} entity);
    void delete{entity}({id_type} id);
    List<{entity}> getAll{entity}s();
}}
""")
    
    # Service Implementation
    with open(os.path.join(service_dir, f"{entity}ServiceImpl.java"), "w") as f:
        f.write(f"""package com.isi.GestionDesFormations.service;

import com.isi.GestionDesFormations.model.{entity};
import com.isi.GestionDesFormations.repository.{entity}Repository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class {entity}ServiceImpl implements {entity}Service {{
    @Autowired
    private {entity}Repository repository;

    @Override
    public {entity} add{entity}({entity} entity) {{
        return repository.save(entity);
    }}

    @Override
    public {entity} consult{entity}({id_type} id) {{
        return repository.findById(id).orElse(null);
    }}

    @Override
    public {entity} update{entity}({entity} entity) {{
        return repository.save(entity);
    }}

    @Override
    public void delete{entity}({id_type} id) {{
        repository.deleteById(id);
    }}

    @Override
    public List<{entity}> getAll{entity}s() {{
        return repository.findAll();
    }}
}}
""")

    # Controller
    with open(os.path.join(controller_dir, f"{entity}Controller.java"), "w") as f:
        f.write(f"""package com.isi.GestionDesFormations.controller;

import com.isi.GestionDesFormations.model.{entity};
import com.isi.GestionDesFormations.service.{entity}Service;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/{entity.lower()}s")
@CrossOrigin("*")
public class {entity}Controller {{
    @Autowired
    private {entity}Service service;

    @PostMapping
    public ResponseEntity<{entity}> add(@RequestBody {entity} entity) {{
        return ResponseEntity.ok(service.add{entity}(entity));
    }}

    @GetMapping("/{{id}}")
    public ResponseEntity<{entity}> consult(@PathVariable {id_type} id) {{
        {entity} res = service.consult{entity}(id);
        return res != null ? ResponseEntity.ok(res) : ResponseEntity.notFound().build();
    }}

    @PutMapping
    public ResponseEntity<{entity}> update(@RequestBody {entity} entity) {{
        return ResponseEntity.ok(service.update{entity}(entity));
    }}

    @DeleteMapping("/{{id}}")
    public ResponseEntity<Void> delete(@PathVariable {id_type} id) {{
        service.delete{entity}(id);
        return ResponseEntity.ok().build();
    }}

    @GetMapping
    public ResponseEntity<List<{entity}>> getAll() {{
        return ResponseEntity.ok(service.getAll{entity}s());
    }}
}}
""")

print("Services and Controllers generated successfully.")
