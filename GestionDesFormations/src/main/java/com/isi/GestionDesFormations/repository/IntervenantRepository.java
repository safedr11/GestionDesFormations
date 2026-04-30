package com.isi.GestionDesFormations.repository;
import com.isi.GestionDesFormations.model.Intervenant;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
@Repository
public interface IntervenantRepository extends JpaRepository<Intervenant, Integer> {}
