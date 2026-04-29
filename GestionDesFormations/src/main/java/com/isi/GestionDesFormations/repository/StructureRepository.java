package com.isi.GestionDesFormations.repository;
import com.isi.GestionDesFormations.model.Structure;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;
@Repository
public interface StructureRepository extends JpaRepository<Structure, Integer> {
    Optional<Structure> findByLibelleIgnoreCase(String libelle);
}
