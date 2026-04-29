package com.isi.GestionDesFormations.controller;

import com.isi.GestionDesFormations.DTO.FormationDTO;
import com.isi.GestionDesFormations.model.Domaine;
import com.isi.GestionDesFormations.model.Etat;
import com.isi.GestionDesFormations.model.Formateur;
import com.isi.GestionDesFormations.model.Formation;
import com.isi.GestionDesFormations.repository.DomaineRepository;
import com.isi.GestionDesFormations.repository.FormateurRepository;
import com.isi.GestionDesFormations.service.FormationService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Locale;

@RestController
@RequestMapping("/api/formations")
@CrossOrigin("*")
public class FormationController {
    private final FormationService service;
    private final DomaineRepository domaineRepository;
    private final FormateurRepository formateurRepository;

    public FormationController(FormationService service, DomaineRepository domaineRepository, FormateurRepository formateurRepository) {
        this.service = service;
        this.domaineRepository = domaineRepository;
        this.formateurRepository = formateurRepository;
    }

    @PostMapping
    public ResponseEntity<FormationDTO> add(@RequestBody FormationDTO dto) {
        return ResponseEntity.ok(toDto(service.addFormation(fromDto(dto, new Formation()))));
    }

    @GetMapping("/{id}")
    public ResponseEntity<FormationDTO> consult(@PathVariable Long id) {
        Formation res = service.consultFormation(id);
        return res != null ? ResponseEntity.ok(toDto(res)) : ResponseEntity.notFound().build();
    }

    @PutMapping
    public ResponseEntity<FormationDTO> update(@RequestBody FormationDTO dto) {
        Formation existing = service.consultFormation(dto.getId());
        if (existing == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(toDto(service.updateFormation(fromDto(dto, existing))));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.deleteFormation(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping
    public ResponseEntity<List<FormationDTO>> getAll() {
        return ResponseEntity.ok(service.getAllFormations().stream().map(this::toDto).toList());
    }

    private Formation fromDto(FormationDTO dto, Formation target) {
        target.setTitre(dto.getTitre());
        target.setAnnee(dto.getAnnee());
        target.setDuree(parseInt(dto.getDuree()));
        target.setBudget(dto.getBudget());
        target.setStatut(parseEtat(dto.getStatut()));
        target.setDomaine(resolveDomaine(dto.getDomaine()));
        target.setFormateur(resolveFormateur(dto.getFormateur()));
        return target;
    }

    private FormationDTO toDto(Formation f) {
        FormationDTO dto = new FormationDTO();
        dto.setId(f.getId());
        dto.setTitre(f.getTitre());
        dto.setDomaine(f.getDomaine() != null ? f.getDomaine().getLibelle() : "");
        dto.setFormateur(f.getFormateur() != null ? (f.getFormateur().getNom() + " " + f.getFormateur().getPrenom()).trim() : "");
        dto.setDuree(f.getDuree() + " jours");
        dto.setBudget(f.getBudget());
        dto.setInscrits(0);
        dto.setCapaciteMax(15);
        dto.setAnnee(f.getAnnee());
        dto.setStatut(f.getStatut() != null ? f.getStatut().name() : "");
        return dto;
    }

    private Domaine resolveDomaine(String libelle) {
        if (libelle == null || libelle.isBlank()) return null;
        return domaineRepository.findByLibelleIgnoreCase(libelle.trim())
            .orElseGet(() -> domaineRepository.save(new Domaine(0, libelle.trim())));
    }

    private Formateur resolveFormateur(String fullName) {
        if (fullName == null || fullName.isBlank()) return null;
        String normalized = fullName.trim().replaceAll("\\s+", " ");
        String[] parts = normalized.split(" ", 2);
        String nom = parts[0];
        String prenom = parts.length > 1 ? parts[1] : "";
        return formateurRepository.findByNomIgnoreCaseAndPrenomIgnoreCase(nom, prenom)
            .orElseGet(() -> {
                Formateur f = new Formateur();
                f.setNom(nom);
                f.setPrenom(prenom);
                f.setEmail((nom + "." + prenom).toLowerCase(Locale.ROOT).replace(" ", "") + "@example.com");
                f.setTel(0);
                return formateurRepository.save(f);
            });
    }

    private int parseInt(String value) {
        if (value == null || value.isBlank()) return 0;
        String digits = value.replaceAll("[^0-9]", "");
        if (digits.isBlank()) return 0;
        return Integer.parseInt(digits);
    }

    private Etat parseEtat(String statut) {
        if (statut == null || statut.isBlank()) return Etat.PLANIFIEE;
        String normalized = statut.trim().toUpperCase(Locale.ROOT)
            .replace("É", "E")
            .replace("È", "E")
            .replace("Ê", "E")
            .replace(" ", "_");
        return switch (normalized) {
            case "ACTIF", "EN_COURS" -> Etat.EN_COURS;
            case "COMPLET", "TERMINEE", "TERMINE" -> Etat.TERMINEE;
            case "ANNULEE" -> Etat.ANNULEE;
            default -> Etat.PLANIFIEE;
        };
    }
}
