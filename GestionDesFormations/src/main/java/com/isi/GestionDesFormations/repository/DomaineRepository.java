package com.isi.GestionDesFormations.repository;
import com.isi.GestionDesFormations.model.Domaine;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;
@Repository
public interface DomaineRepository extends JpaRepository<Domaine, Integer> {
    Optional<Domaine> findByLibelleIgnoreCase(String libelle);
}
