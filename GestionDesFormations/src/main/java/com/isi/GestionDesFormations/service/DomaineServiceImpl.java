package com.isi.GestionDesFormations.service;

import com.isi.GestionDesFormations.model.Domaine;
import com.isi.GestionDesFormations.repository.DomaineRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class DomaineServiceImpl implements DomaineService {
    @Autowired
    private DomaineRepository repository;

    @Override
    public Domaine addDomaine(Domaine entity) {
        return repository.save(entity);
    }

    @Override
    public Domaine consultDomaine(Integer id) {
        return repository.findById(id).orElse(null);
    }

    @Override
    public Domaine updateDomaine(Domaine entity) {
        return repository.save(entity);
    }

    @Override
    public void deleteDomaine(Integer id) {
        repository.deleteById(id);
    }

    @Override
    public List<Domaine> getAllDomaines() {
        return repository.findAll();
    }
}
