package com.isi.GestionDesFormations.service;

import com.isi.GestionDesFormations.model.Intervenant;
import java.util.List;

public interface IntervenantService {
    Intervenant addIntervenant(Intervenant entity);
    Intervenant consultIntervenant(Integer id);
    Intervenant updateIntervenant(Intervenant entity);
    void deleteIntervenant(Integer id);
    List<Intervenant> getAllIntervenants();
}
