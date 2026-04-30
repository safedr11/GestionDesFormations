package com.isi.GestionDesFormations.service;

import com.isi.GestionDesFormations.model.Profil;
import java.util.List;

public interface ProfilService {
    Profil addProfil(Profil entity);
    Profil consultProfil(Integer id);
    Profil updateProfil(Profil entity);
    void deleteProfil(Integer id);
    List<Profil> getAllProfils();
}
