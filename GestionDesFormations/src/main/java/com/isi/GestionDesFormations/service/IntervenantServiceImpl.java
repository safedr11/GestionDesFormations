package com.isi.GestionDesFormations.service;

import com.isi.GestionDesFormations.model.Intervenant;
import com.isi.GestionDesFormations.repository.IntervenantRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class IntervenantServiceImpl implements IntervenantService {
    @Autowired
    private IntervenantRepository repository;

    @Override
    public Intervenant addIntervenant(Intervenant entity) {
        return repository.save(entity);
    }

    @Override
    public Intervenant consultIntervenant(Integer id) {
        return repository.findById(id).orElse(null);
    }

    @Override
    public Intervenant updateIntervenant(Intervenant entity) {
        return repository.save(entity);
    }

    @Override
    public void deleteIntervenant(Integer id) {
        repository.deleteById(id);
    }

    @Override
    public List<Intervenant> getAllIntervenants() {
        return repository.findAll();
    }
}
