package com.isi.GestionDesFormations.repository;
import com.isi.GestionDesFormations.model.Profil;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;
@Repository
public interface ProfilRepository extends JpaRepository<Profil, Integer> {
    Optional<Profil> findByLibelleIgnoreCase(String libelle);
}
