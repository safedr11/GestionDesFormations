package com.isi.GestionDesFormations.controller;

import com.isi.GestionDesFormations.service.StatistiquesService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/statistiques")
@CrossOrigin("*")
public class StatistiquesController {

    @Autowired
    private StatistiquesService statistiquesService;

    @GetMapping("/domaine")
    public ResponseEntity<Map<String, Long>> getStatsParDomaine() {
        return ResponseEntity.ok(statistiquesService.calculerStatistiquesParDomaine());
    }

    @GetMapping("/structure")
    public ResponseEntity<Map<String, Long>> getStatsParStructure() {
        return ResponseEntity.ok(statistiquesService.calculerStatistiquesParStructure());
    }

    @GetMapping("/global")
    public ResponseEntity<Map<String, Long>> getStatsGlobal() {
        return ResponseEntity.ok(statistiquesService.calculerStatistiquesGlobal());
    }

    @GetMapping("/annuelles")
    public ResponseEntity<Map<Integer, Long>> getStatsAnnuelles() {
        return ResponseEntity.ok(statistiquesService.calculerStatistiquesAnnuelles());
    }

    @GetMapping("/etat")
    public ResponseEntity<Map<String, Long>> getStatsParEtat() {
        return ResponseEntity.ok(statistiquesService.calculerStatistiquesParEtat());
    }

    @GetMapping("/budget-domaine")
    public ResponseEntity<Map<String, Double>> getBudgetParDomaine() {
        return ResponseEntity.ok(statistiquesService.calculerBudgetParDomaine());
    }

    @GetMapping("/formateurs-type")
    public ResponseEntity<Map<String, Long>> getFormateursParType() {
        return ResponseEntity.ok(statistiquesService.calculerFormateursParType());
    }
}
