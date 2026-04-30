package com.isi.GestionDesFormations.service;

import com.isi.GestionDesFormations.model.Formateur;
import java.util.List;

public interface FormateurService {
    Formateur addFormateur(Formateur entity);
    Formateur consultFormateur(Integer id);
    Formateur updateFormateur(Formateur entity);
    void deleteFormateur(Integer id);
    List<Formateur> getAllFormateurs();
}
