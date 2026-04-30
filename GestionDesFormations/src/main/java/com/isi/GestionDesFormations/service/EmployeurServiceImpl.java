package com.isi.GestionDesFormations.service;

import com.isi.GestionDesFormations.model.Employeur;
import com.isi.GestionDesFormations.repository.EmployeurRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class EmployeurServiceImpl implements EmployeurService {
    @Autowired
    private EmployeurRepository repository;

    @Override
    public Employeur addEmployeur(Employeur entity) {
        return repository.save(entity);
    }

    @Override
    public Employeur consultEmployeur(Integer id) {
        return repository.findById(id).orElse(null);
    }

    @Override
    public Employeur updateEmployeur(Employeur entity) {
        return repository.save(entity);
    }

    @Override
    public void deleteEmployeur(Integer id) {
        repository.deleteById(id);
    }

    @Override
    public List<Employeur> getAllEmployeurs() {
        return repository.findAll();
    }
}
