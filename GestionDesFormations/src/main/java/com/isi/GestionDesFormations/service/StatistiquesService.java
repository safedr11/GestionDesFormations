package com.isi.GestionDesFormations.service;

import com.isi.GestionDesFormations.repository.FormationRepository;
import com.isi.GestionDesFormations.repository.InscriptionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class StatistiquesService {

    @Autowired
    private FormationRepository formationRepository;

    @Autowired
    private InscriptionRepository inscriptionRepository;

    public Map<String, Long> calculerStatistiquesParDomaine() {
        Map<String, Long> stats = new HashMap<>();
        formationRepository.findAll().forEach(formation -> {
            String domaine = formation.getDomaine() != null ? formation.getDomaine().getLibelle() : "Inconnu";
            stats.put(domaine, stats.getOrDefault(domaine, 0L) + 1);
        });
        return stats;
    }

    public Map<String, Long> calculerStatistiquesParStructure() {
        Map<String, Long> stats = new HashMap<>();
        inscriptionRepository.findAll().forEach(inscription -> {
            String structure = (inscription.getParticipant() != null && inscription.getParticipant().getStructure() != null) 
                    ? inscription.getParticipant().getStructure().getLibelle() 
                    : "Inconnu";
            stats.put(structure, stats.getOrDefault(structure, 0L) + 1);
        });
        return stats;
    }

    public Map<String, Long> calculerStatistiquesGlobal() {
        Map<String, Long> stats = new HashMap<>();
        stats.put("totalFormations", (long) formationRepository.findAll().size());
        stats.put("totalInscriptions", (long) inscriptionRepository.findAll().size());
        return stats;
    }

    public Map<Integer, Long> calculerStatistiquesAnnuelles() {
        Map<Integer, Long> stats = new HashMap<>();
        formationRepository.findAll().forEach(formation -> {
            int annee = formation.getAnnee();
            stats.put(annee, stats.getOrDefault(annee, 0L) + 1);
        });
        return stats;
    }

    public Map<String, Long> calculerStatistiquesParEtat() {
        Map<String, Long> stats = new HashMap<>();
        formationRepository.findAll().forEach(formation -> {
            String etat = formation.getStatut() != null ? formation.getStatut().name() : "INCONNU";
            stats.put(etat, stats.getOrDefault(etat, 0L) + 1);
        });
        return stats;
    }

    public Map<String, Double> calculerBudgetParDomaine() {
        Map<String, Double> stats = new HashMap<>();
        formationRepository.findAll().forEach(formation -> {
            String domaine = formation.getDomaine() != null ? formation.getDomaine().getLibelle() : "Inconnu";
            stats.put(domaine, stats.getOrDefault(domaine, 0.0) + formation.getBudget());
        });
        return stats;
    }

    public Map<String, Long> calculerFormateursParType() {
        Map<String, Long> stats = new HashMap<>();
        formationRepository.findAll().forEach(formation -> {
            if (formation.getFormateur() != null) {
                String type = formation.getFormateur().getType() != null ? formation.getFormateur().getType().name() : "INCONNU";
                stats.put(type, stats.getOrDefault(type, 0L) + 1);
            }
        });
        return stats;
    }
}
