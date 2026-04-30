package com.isi.GestionDesFormations.service;

import com.isi.GestionDesFormations.model.Domaine;
import java.util.List;

public interface DomaineService {
    Domaine addDomaine(Domaine entity);
    Domaine consultDomaine(Integer id);
    Domaine updateDomaine(Domaine entity);
    void deleteDomaine(Integer id);
    List<Domaine> getAllDomaines();
}
