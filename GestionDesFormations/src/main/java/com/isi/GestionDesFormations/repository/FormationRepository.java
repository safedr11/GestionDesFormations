package com.isi.GestionDesFormations.repository;

import com.isi.GestionDesFormations.model.Formation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import org.springframework.web.bind.annotation.RequestParam;

@Repository
public interface FormationRepository extends JpaRepository<Formation,Long> {
}
