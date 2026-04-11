package com.isi.GestionDesFormations.repository;
import com.isi.GestionDesFormations.model.Utilisateur;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UtilisateurRepository extends JpaRepository<Utilisateur,Long>{
}
