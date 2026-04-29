package com.isi.GestionDesFormations.controller;

import com.isi.GestionDesFormations.DTO.ParticipantDTO;
import com.isi.GestionDesFormations.model.Participant;
import com.isi.GestionDesFormations.model.Profil;
import com.isi.GestionDesFormations.model.Structure;
import com.isi.GestionDesFormations.repository.ProfilRepository;
import com.isi.GestionDesFormations.repository.StructureRepository;
import com.isi.GestionDesFormations.service.ParticipantService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/participants")
@CrossOrigin("*")
public class ParticipantController {
    private final ParticipantService service;
    private final StructureRepository structureRepository;
    private final ProfilRepository profilRepository;

    public ParticipantController(ParticipantService service, StructureRepository structureRepository, ProfilRepository profilRepository) {
        this.service = service;
        this.structureRepository = structureRepository;
        this.profilRepository = profilRepository;
    }

    @PostMapping
    public ResponseEntity<ParticipantDTO> add(@RequestBody ParticipantDTO dto) {
        return ResponseEntity.ok(toDto(service.addParticipant(fromDto(dto, new Participant()))));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ParticipantDTO> consult(@PathVariable Integer id) {
        Participant res = service.consultParticipant(id);
        return res != null ? ResponseEntity.ok(toDto(res)) : ResponseEntity.notFound().build();
    }

    @PutMapping
    public ResponseEntity<ParticipantDTO> update(@RequestBody ParticipantDTO dto) {
        Participant existing = service.consultParticipant(dto.getId());
        if (existing == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(toDto(service.updateParticipant(fromDto(dto, existing))));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Integer id) {
        service.deleteParticipant(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping
    public ResponseEntity<List<ParticipantDTO>> getAll() {
        return ResponseEntity.ok(service.getAllParticipants().stream().map(this::toDto).toList());
    }

    private Participant fromDto(ParticipantDTO dto, Participant target) {
        target.setNom(dto.getNom());
        target.setPrenom(dto.getPrenom());
        target.setEmail(dto.getEmail());
        target.setTel(parsePhone(dto.getTelephone()));
        target.setStructure(resolveStructure(dto.getStructure()));
        target.setProfil(resolveProfil(dto.getProfil()));
        return target;
    }

    private ParticipantDTO toDto(Participant p) {
        ParticipantDTO dto = new ParticipantDTO();
        dto.setId(p.getId());
        dto.setNom(p.getNom());
        dto.setPrenom(p.getPrenom());
        dto.setEmail(p.getEmail());
        dto.setTelephone(String.valueOf(p.getTel()));
        dto.setStructure(p.getStructure() != null ? p.getStructure().getLibelle() : "");
        dto.setProfil(p.getProfil() != null ? p.getProfil().getLibelle() : "");
        dto.setInitials(buildInitials(p.getNom(), p.getPrenom()));
        return dto;
    }

    private int parsePhone(String tel) {
        if (tel == null || tel.isBlank()) return 0;
        String digits = tel.replaceAll("[^0-9]", "");
        if (digits.isBlank()) return 0;
        return Integer.parseInt(digits);
    }

    private Structure resolveStructure(String libelle) {
        if (libelle == null || libelle.isBlank()) return null;
        return structureRepository.findByLibelleIgnoreCase(libelle.trim())
            .orElseGet(() -> structureRepository.save(new Structure(0, libelle.trim())));
    }

    private Profil resolveProfil(String libelle) {
        if (libelle == null || libelle.isBlank()) return null;
        return profilRepository.findByLibelleIgnoreCase(libelle.trim())
            .orElseGet(() -> profilRepository.save(new Profil(0, libelle.trim())));
    }

    private String buildInitials(String nom, String prenom) {
        String n = nom != null && !nom.isBlank() ? nom.substring(0, 1).toUpperCase() : "";
        String p = prenom != null && !prenom.isBlank() ? prenom.substring(0, 1).toUpperCase() : "";
        return n + p;
    }
}
