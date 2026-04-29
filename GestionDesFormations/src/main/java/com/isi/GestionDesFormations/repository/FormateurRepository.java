package com.isi.GestionDesFormations.repository;
import com.isi.GestionDesFormations.model.Formateur;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;
@Repository
public interface FormateurRepository extends JpaRepository<Formateur, Integer> {
    Optional<Formateur> findByNomIgnoreCaseAndPrenomIgnoreCase(String nom, String prenom);
}
