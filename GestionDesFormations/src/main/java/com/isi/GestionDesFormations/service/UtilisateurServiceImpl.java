package com.isi.GestionDesFormations.service;

import com.isi.GestionDesFormations.model.Utilisateur;
import com.isi.GestionDesFormations.repository.UtilisateurRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class UtilisateurServiceImpl implements UtilisateurService {
    @Autowired
    private UtilisateurRepository repository;

    @Override
    public Utilisateur addUtilisateur(Utilisateur entity) {
        return repository.save(entity);
    }

    @Override
    public Utilisateur consultUtilisateur(Integer id) {
        return repository.findById(id).orElse(null);
    }

    @Override
    public Utilisateur updateUtilisateur(Utilisateur entity) {
        return repository.save(entity);
    }

    @Override
    public void deleteUtilisateur(Integer id) {
        repository.deleteById(id);
    }

    @Override
    public List<Utilisateur> getAllUtilisateurs() {
        return repository.findAll();
    }
}
