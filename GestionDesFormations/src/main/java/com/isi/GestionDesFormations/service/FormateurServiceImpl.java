package com.isi.GestionDesFormations.service;

import com.isi.GestionDesFormations.model.Formateur;
import com.isi.GestionDesFormations.repository.FormateurRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class FormateurServiceImpl implements FormateurService {
    @Autowired
    private FormateurRepository repository;

    @Override
    public Formateur addFormateur(Formateur entity) {
        return repository.save(entity);
    }

    @Override
    public Formateur consultFormateur(Integer id) {
        return repository.findById(id).orElse(null);
    }

    @Override
    public Formateur updateFormateur(Formateur entity) {
        return repository.save(entity);
    }

    @Override
    public void deleteFormateur(Integer id) {
        repository.deleteById(id);
    }

    @Override
    public List<Formateur> getAllFormateurs() {
        return repository.findAll();
    }
}
