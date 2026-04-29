package com.isi.GestionDesFormations.service;

import com.isi.GestionDesFormations.model.Formation;
import com.isi.GestionDesFormations.repository.FormationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class FormationServiceImpl implements FormationService {
    @Autowired
    private FormationRepository repository;

    @Override
    public Formation addFormation(Formation entity) {
        return repository.save(entity);
    }

    @Override
    public Formation consultFormation(Long id) {
        return repository.findById(id).orElse(null);
    }

    @Override
    public Formation updateFormation(Formation entity) {
        return repository.save(entity);
    }

    @Override
    public void deleteFormation(Long id) {
        repository.deleteById(id);
    }

    @Override
    public List<Formation> getAllFormations() {
        return repository.findAll();
    }

    @Override
    public DashboardStats getDashboardStats() {
        return null;
    }
}
