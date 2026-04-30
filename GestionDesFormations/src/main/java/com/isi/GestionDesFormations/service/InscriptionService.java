package com.isi.GestionDesFormations.service;

import com.isi.GestionDesFormations.model.Inscription;
import java.util.List;

public interface InscriptionService {
    Inscription addInscription(Inscription entity);
    Inscription consultInscription(Long id);
    Inscription updateInscription(Inscription entity);
    void deleteInscription(Long id);
    List<Inscription> getAllInscriptions();
}
