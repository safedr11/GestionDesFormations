package com.isi.GestionDesFormations;

import com.isi.GestionDesFormations.model.Domaine;
import com.isi.GestionDesFormations.repository.DomaineRepository;
import com.isi.GestionDesFormations.service.StatistiquesService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import java.util.Map;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
class GestionDesFormationsApplicationTests {

    @Autowired
    private StatistiquesService statistiquesService;

    @Autowired
    private DomaineRepository domaineRepository;

    @Test
    void contextLoads() {
        assertNotNull(statistiquesService);
    }

    @Test
    void testStatistiquesGlobal() {
        Map<String, Long> stats = statistiquesService.calculerStatistiquesGlobal();
        assertNotNull(stats);
        assertTrue(stats.containsKey("totalFormations"));
        assertTrue(stats.containsKey("totalInscriptions"));
        
        // DataInitializer adds 2 formations and 2 inscriptions
        assertEquals(2L, stats.get("totalFormations"));
        assertEquals(2L, stats.get("totalInscriptions"));
    }

    @Test
    void testDomaineDataSaved() {
        Iterable<Domaine> domaines = domaineRepository.findAll();
        int count = 0;
        for (Domaine d : domaines) {
            count++;
        }
        assertTrue(count >= 2);
    }
}
