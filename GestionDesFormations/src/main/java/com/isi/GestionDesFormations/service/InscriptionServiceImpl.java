package com.isi.GestionDesFormations.service;

import com.isi.GestionDesFormations.model.Inscription;
import com.isi.GestionDesFormations.repository.InscriptionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class InscriptionServiceImpl implements InscriptionService {
    @Autowired
    private InscriptionRepository repository;

    @Override
    public Inscription addInscription(Inscription entity) {
        return repository.save(entity);
    }

    @Override
    public Inscription consultInscription(Long id) {
        return repository.findById(id).orElse(null);
    }

    @Override
    public Inscription updateInscription(Inscription entity) {
        return repository.save(entity);
    }

    @Override
    public void deleteInscription(Long id) {
        repository.deleteById(id);
    }

    @Override
    public List<Inscription> getAllInscriptions() {
        return repository.findAll();
    }
}
