package com.isi.GestionDesFormations.service;

import com.isi.GestionDesFormations.model.Employeur;
import java.util.List;

public interface EmployeurService {
    Employeur addEmployeur(Employeur entity);
    Employeur consultEmployeur(Integer id);
    Employeur updateEmployeur(Employeur entity);
    void deleteEmployeur(Integer id);
    List<Employeur> getAllEmployeurs();
}
