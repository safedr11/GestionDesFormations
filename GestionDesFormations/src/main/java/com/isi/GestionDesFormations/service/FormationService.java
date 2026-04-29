package com.isi.GestionDesFormations.service;

import com.isi.GestionDesFormations.model.Formation;
import com.isi.GestionDesFormations.service.DashboardStats; // Import du DTO que nous allons créer
import java.util.List;

public interface FormationService {
    Formation addFormation(Formation entity);
    Formation consultFormation(Long id);
    Formation updateFormation(Formation entity);
    void deleteFormation(Long id);
    List<Formation> getAllFormations();
    com.isi.GestionDesFormations.service.DashboardStats getDashboardStats();
}
