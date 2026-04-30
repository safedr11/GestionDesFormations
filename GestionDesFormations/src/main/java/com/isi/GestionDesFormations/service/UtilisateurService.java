package com.isi.GestionDesFormations.service;

import com.isi.GestionDesFormations.model.Utilisateur;
import java.util.List;

public interface UtilisateurService {
    Utilisateur addUtilisateur(Utilisateur entity);
    Utilisateur consultUtilisateur(Integer id);
    Utilisateur updateUtilisateur(Utilisateur entity);
    void deleteUtilisateur(Integer id);
    List<Utilisateur> getAllUtilisateurs();
}
