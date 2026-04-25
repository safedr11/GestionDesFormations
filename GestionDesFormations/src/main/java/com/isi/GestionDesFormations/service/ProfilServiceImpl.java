package com.isi.GestionDesFormations.service;

import com.isi.GestionDesFormations.model.Profil;
import com.isi.GestionDesFormations.repository.ProfilRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ProfilServiceImpl implements ProfilService {
    @Autowired
    private ProfilRepository repository;

    @Override
    public Profil addProfil(Profil entity) {
        return repository.save(entity);
    }

    @Override
    public Profil consultProfil(Integer id) {
        return repository.findById(id).orElse(null);
    }

    @Override
    public Profil updateProfil(Profil entity) {
        return repository.save(entity);
    }

    @Override
    public void deleteProfil(Integer id) {
        repository.deleteById(id);
    }

    @Override
    public List<Profil> getAllProfils() {
        return repository.findAll();
    }
}
